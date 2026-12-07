import {
  useEffect,
  useRef,
  useState
} from "react"

import { useGame } from "../../../context/GameContext"
import {
  advanceBoard,
  applyMove,
  createMatch,
  createOpponentView,
  determineBoardTwoStartingPlayer,
  getMatchOutcome
} from "../gameEngine"
import { chooseOpponentMove } from "../opponent"
import {
  COMBINATION_LABELS
} from "../scoring"
import type {
  Award,
  MatchOutcome,
  MatchState,
  WagerAmount
} from "../types"
import {
  WAGER_AMOUNTS,
  WAGER_LABELS,
  beginWager,
  canAffordWager,
  createWagerLedger,
  netGoldForOutcome,
  settleWager,
  type WagerLedger
} from "../wagering"
import ArchitectBoard from "./ArchitectBoard"
import ArchitectHand from "./ArchitectHand"
import ArchitectOpponentPortrait from "./ArchitectOpponentPortrait"
import ArchitectResults from "./ArchitectResults"
import ArchitectRules from "./ArchitectRules"

type Phase = "wager" | "playing" | "results"

type Settlement = {
  outcome: MatchOutcome
  wager: number
  payout: number
  net: number
}

type Props = {
  opponentName?: string
  onReturnToConversation: () => void
  onExit: () => void
}

const REMARKS = [
  "A promising foundation.",
  "Never build what another man can finish.",
  "Ah, you saw that coming.",
  "Even the finest architect must contend with fortune.",
  "Well played, traveler. Well played indeed.",
  "Another game? The evening is still young."
]

function pickRemark(
  outcome: MatchOutcome
): string {
  if (outcome === "victory") {
    return "Even the finest architect must contend with fortune."
  }

  if (outcome === "draw") {
    return "Another game? The evening is still young."
  }

  if (outcome === "defeat") {
    return "Never build what another man can finish."
  }

  return REMARKS[
    Math.floor(Math.random() * REMARKS.length)
  ]
}

function awardLabel(award: Award): string {
  const points =
    award.points > 0
      ? `+${award.points}`
      : "+0"

  return `${COMBINATION_LABELS[award.combination]} ${points}`
}

export default function ArchitectGame({
  opponentName = "The Architect",
  onReturnToConversation,
  onExit
}: Props) {
  const { gold, setGold } = useGame()

  const goldRef = useRef(gold)
  const ledgerRef = useRef<WagerLedger>(
    createWagerLedger()
  )
  const processedMoveKey = useRef("")
  const highlightTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null)
  const toastTimer = useRef<
    ReturnType<typeof setTimeout> | null
  >(null)
  const mountedRef = useRef(true)
  const finalizedRef = useRef(false)

  const [phase, setPhase] =
    useState<Phase>("wager")
  const [match, setMatch] =
    useState<MatchState | null>(null)
  const [ledger, setLedger] =
    useState<WagerLedger>(createWagerLedger)
  const [selectedWager, setSelectedWager] =
    useState<WagerAmount>(10)
  const [selectedCardId, setSelectedCardId] =
    useState<string | null>(null)
  const [showRules, setShowRules] = useState(false)
  const [showLeaveConfirm, setShowLeaveConfirm] =
    useState(false)
  const [highlightLineIds, setHighlightLineIds] =
    useState<string[]>([])
  const [showBoardSummary, setShowBoardSummary] =
    useState(false)
  const [settlement, setSettlement] =
    useState<Settlement | null>(null)
  const [remark, setRemark] = useState("")
  const [toast, setToast] = useState<string | null>(
    null
  )

  useEffect(() => {
    goldRef.current = gold
  }, [gold])

  useEffect(() => {
    mountedRef.current = true

    return () => {
      mountedRef.current = false

      if (highlightTimer.current) {
        clearTimeout(highlightTimer.current)
      }

      if (toastTimer.current) {
        clearTimeout(toastTimer.current)
      }
    }
  }, [])

  useEffect(() => {
    if (
      phase !== "playing" ||
      !match ||
      match.status !== "playing" ||
      match.board.status !== "playing" ||
      match.board.currentPlayer !== "opponent"
    ) {
      return
    }

    const captured = match

    const timer = setTimeout(() => {
      if (!mountedRef.current) return

      const view = createOpponentView(captured)
      const choice = chooseOpponentMove(
        view,
        captured.board.hands.opponent
      )

      if (!choice) return

      const outcome = applyMove(captured, {
        actor: "opponent",
        cardId: choice.cardId,
        position: choice.position
      })

      if (outcome.ok) {
        setMatch(outcome.state)
      }
    }, 720 + Math.random() * 520)

    return () => clearTimeout(timer)
  }, [match, phase])

  useEffect(() => {
    if (!match) return

    const key = match.board.lastMoveKey

    if (!key || key === processedMoveKey.current) {
      return
    }

    processedMoveKey.current = key

    if (match.board.lastAwards.length === 0) {
      return
    }

    const lineIds = match.board.lastAwards.map(
      award => award.lineId
    )

    const showTimer = setTimeout(() => {
      if (mountedRef.current) {
        setHighlightLineIds(lineIds)
      }
    }, 0)

    if (highlightTimer.current) {
      clearTimeout(highlightTimer.current)
    }

    highlightTimer.current = setTimeout(() => {
      if (mountedRef.current) {
        setHighlightLineIds([])
      }
    }, 1900)

    return () => clearTimeout(showTimer)
  }, [match])

  useEffect(() => {
    if (!match) return

    if (match.status === "boardComplete") {
      const timer = setTimeout(() => {
        if (mountedRef.current) {
          setShowBoardSummary(true)
        }
      }, 1150)

      return () => clearTimeout(timer)
    }

    if (match.status === "matchComplete") {
      const timer = setTimeout(() => {
        if (!mountedRef.current) return
        if (finalizedRef.current) return

        finalizedRef.current = true

        const outcome = getMatchOutcome(match)

        if (!outcome) return

        const wager = ledgerRef.current.wager
        const settled = settleWager(
          ledgerRef.current,
          outcome
        )

        if (!settled.alreadySettled) {
          ledgerRef.current = settled.ledger
          setLedger(settled.ledger)
        }

        if (settled.payout > 0) {
          const nextGold = Math.max(
            0,
            goldRef.current + settled.payout
          )
          goldRef.current = nextGold
          setGold(nextGold)
        }

        setSettlement({
          outcome,
          wager,
          payout: settled.payout,
          net:
            wager === 0
              ? 0
              : netGoldForOutcome(outcome, wager)
        })
        setRemark(pickRemark(outcome))
        setPhase("results")
      }, 1350)

      return () => clearTimeout(timer)
    }
  }, [match, setGold])

  const activeWager =
    ledger.status === "active"
      ? ledger.wager
      : 0

  const playerHand = match?.board.hands.player ?? []

  const selectedCard =
    playerHand.find(
      card => card.id === selectedCardId
    ) ?? null

  const isPlayerTurn =
    phase === "playing" &&
    match !== null &&
    match.status === "playing" &&
    match.board.status === "playing" &&
    match.board.currentPlayer === "player"

  const thinking =
    phase === "playing" &&
    match !== null &&
    match.status === "playing" &&
    match.board.status === "playing" &&
    match.board.currentPlayer === "opponent"

  const revealHands =
    match?.status === "boardComplete" ||
    match?.status === "matchComplete"

  const canPlace =
    isPlayerTurn && !thinking && selectedCard !== null

  const lastAwards =
    match?.board.lastAwards ?? []

  function showToast(message: string) {
    setToast(message)

    if (toastTimer.current) {
      clearTimeout(toastTimer.current)
    }

    toastTimer.current = setTimeout(() => {
      if (mountedRef.current) {
        setToast(null)
      }
    }, 2400)
  }

  function startMatch(wager: WagerAmount) {
    const begun = beginWager(
      ledgerRef.current,
      goldRef.current,
      wager
    )

    if (!begun.ok) {
      showToast(
        begun.reason === "insufficient-gold"
          ? "You do not have enough gold for that stake."
          : "That wager cannot be placed right now."
      )
      return
    }

    ledgerRef.current = begun.ledger
    setLedger(begun.ledger)
    goldRef.current = begun.gold
    setGold(begun.gold)

    finalizedRef.current = false
    processedMoveKey.current = ""
    setSelectedWager(wager)
    setSelectedCardId(null)
    setHighlightLineIds([])
    setShowBoardSummary(false)
    setSettlement(null)
    setShowLeaveConfirm(false)
    setShowRules(false)

    const next = createMatch()
    processedMoveKey.current =
      next.board.lastMoveKey
    setMatch(next)
    setPhase("playing")
    setRemark(
      REMARKS[
        Math.floor(
          Math.random() * REMARKS.length
        )
      ]
    )
  }

  function selectCard(cardId: string) {
    if (!isPlayerTurn || thinking) return

    setSelectedCardId(previous =>
      previous === cardId ? null : cardId
    )
  }

  function placeCard(position: number) {
    if (!match || !isPlayerTurn || !selectedCardId) {
      return
    }

    const outcome = applyMove(match, {
      actor: "player",
      cardId: selectedCardId,
      position
    })

    if (!outcome.ok) {
      showToast(
        outcome.reason === "position-occupied"
          ? "That position is already claimed."
          : "That move cannot be made."
      )
      return
    }

    setMatch(outcome.state)
    setSelectedCardId(null)
  }

  function continueToSecondBoard() {
    if (!match) return

    const next = advanceBoard(match)

    if (next === match) return

    processedMoveKey.current =
      next.board.lastMoveKey
    setMatch(next)
    setShowBoardSummary(false)
    setSelectedCardId(null)
    setHighlightLineIds([])
  }

  function leaveTable() {
    if (phase === "playing") {
      setShowLeaveConfirm(true)
      return
    }

    onExit()
  }

  function confirmForfeit() {
    setShowLeaveConfirm(false)

    if (ledgerRef.current.status === "active") {
      const settled = settleWager(
        ledgerRef.current,
        "forfeit"
      )

      if (!settled.alreadySettled) {
        ledgerRef.current = settled.ledger
        setLedger(settled.ledger)
      }
    }

    onExit()
  }

  function rematch() {
    setMatch(null)
    setPhase("wager")
    setSettlement(null)
    setSelectedCardId(null)
    setHighlightLineIds([])
    setShowBoardSummary(false)
    setShowRules(false)
    setShowLeaveConfirm(false)
    finalizedRef.current = false
    processedMoveKey.current = ""
  }

  function returnToConversation() {
    onReturnToConversation()
  }

  const turnLabel = thinking
    ? "The Architect is considering his move"
    : isPlayerTurn
      ? "Your move"
      : match?.status === "playing"
        ? "The Architect's turn"
        : "Board settled"

  const opponentScore =
    match?.cumulativeScores.opponent ?? 0
  const playerScore =
    match?.cumulativeScores.player ?? 0
  const boardPlayerScore =
    match?.board.scores.player ?? 0
  const boardOpponentScore =
    match?.board.scores.opponent ?? 0

  const boardTwoStarter =
    determineBoardTwoStartingPlayer({
      player: playerScore,
      opponent: opponentScore
    })

  const boardTwoStartMessage =
    boardTwoStarter === "player"
      ? playerScore < opponentScore
        ? "You are behind. You will make the first move."
        : "The scores are tied. You will make the first move."
      : "The old man is behind. He will make the first move."

  return (
    <div className="architect-overlay">
      <div
        className={[
          "architect-shell",
          `architect-shell--${phase}`
        ].join(" ")}
      >
        {phase === "wager" && (
          <div className="architect-wager">
            <span className="architect-wager__eyebrow">
              A game for two · Twell tavern
            </span>
            <div className="architect-wager__portrait">
              <ArchitectOpponentPortrait />
            </div>
            <h2>{opponentName}</h2>
            <p className="architect-wager__intro">
              The old man spreads a worn deck
              across the green felt. Windmills and
              wheat catch the candlelight.
            </p>
            <p className="architect-wager__quote">
              “Choose your stake, traveler. The
              board rewards the patient and the
              bold alike.”
            </p>

            <div
              className="architect-wager__gold"
              aria-live="polite"
              aria-label={`Available Gold: ${gold} G`}
            >
              <span
                className="architect-wager__coin"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 40 40"
                  focusable="false"
                >
                  <defs>
                    <radialGradient
                      id="architect-wager-coin-face"
                      cx="38%"
                      cy="30%"
                      r="75%"
                    >
                      <stop
                        offset="0%"
                        stopColor="#fff2b0"
                      />
                      <stop
                        offset="42%"
                        stopColor="#e8c463"
                      />
                      <stop
                        offset="100%"
                        stopColor="#9a7328"
                      />
                    </radialGradient>
                  </defs>
                  <circle
                    cx="20"
                    cy="20"
                    r="18"
                    fill="url(#architect-wager-coin-face)"
                    stroke="#5c421d"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="20"
                    cy="20"
                    r="14"
                    fill="none"
                    stroke="#7a5a20"
                    strokeWidth="1"
                    opacity="0.7"
                  />
                  <path
                    d="M20 9 L22.4 16 L29.5 16 L23.8 20.2 L26 27 L20 22.8 L14 27 L16.2 20.2 L10.5 16 L17.6 16 Z"
                    fill="#7a5a20"
                    opacity="0.75"
                  />
                </svg>
              </span>
              <span className="architect-wager__gold-copy">
                <span className="architect-wager__gold-label">
                  Available Gold:
                </span>
                <strong
                  key={gold}
                  className="architect-wager__gold-value"
                >
                  {gold}
                  <small>G</small>
                </strong>
              </span>
            </div>

            <div
              className="architect-wager__options"
              role="radiogroup"
              aria-label="Choose a wager"
            >
              {WAGER_AMOUNTS.map(amount => {
                const affordable = canAffordWager(
                  gold,
                  amount
                )
                const selected =
                  selectedWager === amount

                return (
                  <button
                    key={amount}
                    type="button"
                    className={[
                      "architect-wager__option",
                      selected ? "is-selected" : ""
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onClick={() =>
                      setSelectedWager(amount)
                    }
                    disabled={!affordable}
                    role="radio"
                    aria-checked={selected}
                    title={
                      affordable
                        ? `${WAGER_LABELS[amount]} wager`
                        : "Not enough gold"
                    }
                  >
                    <span className="architect-wager__option-label">
                      {WAGER_LABELS[amount]}
                    </span>
                    <strong>{amount}g</strong>
                    <small>
                      {affordable
                        ? `Pot ${amount * 2}g`
                        : "Cannot afford"}
                    </small>
                  </button>
                )
              })}
            </div>

            <div className="architect-wager__pot">
              <span>Your stake</span>
              <strong>{selectedWager}g</strong>
              <span>The Architect matches it</span>
              <strong>{selectedWager * 2}g pot</strong>
            </div>

            <div className="architect-wager__actions">
              <button
                type="button"
                className="architect-button architect-button--primary"
                onClick={() => startMatch(selectedWager)}
                disabled={
                  !canAffordWager(
                    gold,
                    selectedWager
                  ) ||
                  ledger.status === "active"
                }
              >
                Deal the first hand
              </button>
              <button
                type="button"
                className="architect-button architect-button--secondary"
                onClick={() => setShowRules(true)}
              >
                Learn the rules
              </button>
              <button
                type="button"
                className="architect-button architect-button--ghost"
                onClick={returnToConversation}
              >
                Back to the old man
              </button>
            </div>
          </div>
        )}

        {phase === "playing" && match && (
          <div className="architect-game">
            <header className="architect-opponent">
              <ArchitectOpponentPortrait className="architect-opponent__portrait" />
              <div className="architect-opponent__identity">
                <span className="architect-opponent__eyebrow">
                  The old traveler · {opponentName}
                </span>
                <strong className="architect-opponent__name">
                  {opponentName}
                </strong>
                <span
                  className={[
                    "architect-opponent__status",
                    thinking ? "is-thinking" : ""
                  ].join(" ")}
                  aria-live="polite"
                >
                  {thinking ? (
                    <>
                      <span className="architect-thinking">
                        <i />
                        <i />
                        <i />
                      </span>
                      considering his move
                    </>
                  ) : match.status === "playing" ? (
                    "watching the board"
                  ) : (
                    "studying the finished lines"
                  )}
                </span>
              </div>

              <div className="architect-opponent__score">
                <span>Score</span>
                <strong key={opponentScore}>
                  {opponentScore}
                </strong>
                <small>match total</small>
              </div>

              <ArchitectHand
                cards={match.board.hands.opponent}
                owner="opponent"
                reveal={revealHands}
                compact
                label="The Architect's hand"
              />
            </header>

            <main className="architect-game__middle">
              <section className="architect-felt">
                <div className="architect-felt__header">
                  <span>
                    Board {match.board.boardNumber} of 2
                  </span>
                  <span
                    className={
                      isPlayerTurn
                        ? "is-your-turn"
                        : ""
                    }
                  >
                    {turnLabel}
                  </span>
                </div>

                <ArchitectBoard
                  match={match}
                  selectedCard={selectedCard}
                  canPlace={canPlace}
                  onPlace={placeCard}
                  highlightedLineIds={
                    highlightLineIds
                  }
                />

                <div
                  className="architect-feedback"
                  aria-live="polite"
                >
                  <span className="architect-feedback__label">
                    Last move
                  </span>
                  {lastAwards.length > 0 ? (
                    <div className="architect-feedback__awards">
                      {lastAwards.map(award => (
                        <span
                          key={award.lineId}
                          className={[
                            "architect-feedback__award",
                            award.points >= 12
                              ? "is-rare"
                              : award.points >= 8
                                ? "is-strong"
                                : ""
                          ]
                            .filter(Boolean)
                            .join(" ")}
                        >
                          {awardLabel(award)}
                          <small>
                            {award.label}
                          </small>
                        </span>
                      ))}
                    </div>
                  ) : (
                    <span className="architect-feedback__quiet">
                      Select a card, then choose an open
                      position.
                    </span>
                  )}
                </div>
              </section>

              <aside className="architect-side">
                <div className="architect-side__scores">
                  <div className="architect-side__score-row">
                    <span>You</span>
                    <strong key={playerScore}>
                      {playerScore}
                    </strong>
                  </div>
                  <div className="architect-side__score-row">
                    <span>{opponentName}</span>
                    <strong key={opponentScore}>
                      {opponentScore}
                    </strong>
                  </div>
                  <small>
                    This board · you{" "}
                    {boardPlayerScore} · him{" "}
                    {boardOpponentScore}
                  </small>
                </div>

                <div className="architect-side__ledger">
                  <div>
                    <span>Wager</span>
                    <strong>{activeWager}g</strong>
                  </div>
                  <div>
                    <span>Pot</span>
                    <strong>{activeWager * 2}g</strong>
                  </div>
                  <div>
                    <span>Deck</span>
                    <strong>
                      {match.board.deck.length}
                    </strong>
                  </div>
                </div>

                <div className="architect-side__actions">
                  <button
                    type="button"
                    className="architect-button architect-button--small"
                    onClick={() => setShowRules(true)}
                  >
                    Rules
                  </button>
                  <button
                    type="button"
                    className="architect-button architect-button--small architect-button--danger"
                    onClick={leaveTable}
                  >
                    Leave game
                  </button>
                </div>

                <div className="architect-log">
                  <h3>Table history</h3>
                  <ol>
                    {match.board.events
                      .slice(-8)
                      .map(event => (
                        <li
                          key={event.id}
                          data-actor={
                            event.actor ?? "table"
                          }
                        >
                          {event.message}
                        </li>
                      ))}
                  </ol>
                </div>
              </aside>
            </main>

            <footer className="architect-player">
              <div className="architect-player__identity">
                <span>Your hand</span>
                <strong>Score {playerScore}</strong>
              </div>
              <ArchitectHand
                cards={playerHand}
                owner="player"
                selectedCardId={selectedCardId}
                onSelect={selectCard}
                disabled={!isPlayerTurn || thinking}
                label="Your hand"
              />
              <div className="architect-player__meta">
                <div className="architect-player__gold">
                  <span>Gold</span>
                  <strong>{gold}g</strong>
                </div>
                <div
                  className={[
                    "architect-player__turn",
                    isPlayerTurn
                      ? "is-your-turn"
                      : "is-waiting"
                  ].join(" ")}
                  aria-live="polite"
                >
                  {thinking ? (
                    <>
                      <span className="architect-thinking">
                        <i />
                        <i />
                        <i />
                      </span>
                      The Architect is thinking
                    </>
                  ) : isPlayerTurn ? (
                    selectedCard ? (
                      "Choose an open position"
                    ) : (
                      "Select a card from your hand"
                    )
                  ) : (
                    "Awaiting the Architect"
                  )}
                </div>
              </div>
            </footer>

            {showBoardSummary && (
              <div
                className="architect-board-summary"
                role="dialog"
                aria-modal="true"
                aria-labelledby="architect-board-summary-title"
              >
                <div className="architect-board-summary__panel">
                  <span className="architect-board-summary__eyebrow">
                    First board complete
                  </span>
                  <h2 id="architect-board-summary-title">
                    The lines are drawn
                  </h2>
                  <p className="architect-board-summary__first-move">
                    {boardTwoStartMessage}
                  </p>

                  <div className="architect-board-summary__scores">
                    <div>
                      <span>Your board</span>
                      <strong>
                        {boardPlayerScore}
                      </strong>
                    </div>
                    <div>
                      <span>His board</span>
                      <strong>
                        {boardOpponentScore}
                      </strong>
                    </div>
                    <div>
                      <span>Running total</span>
                      <strong>
                        {playerScore} — {opponentScore}
                      </strong>
                    </div>
                  </div>

                  <div className="architect-board-summary__hands">
                    <div>
                      <span>Your unplayed cards</span>
                      <ArchitectHand
                        cards={playerHand}
                        owner="player"
                        reveal
                        compact
                        label="Your remaining cards"
                      />
                    </div>
                    <div>
                      <span>His unplayed cards</span>
                      <ArchitectHand
                        cards={
                          match.board.hands.opponent
                        }
                        owner="opponent"
                        reveal
                        compact
                        label="The Architect's remaining cards"
                      />
                    </div>
                  </div>

                  <button
                    type="button"
                    className="architect-button architect-button--primary"
                    onClick={continueToSecondBoard}
                  >
                    Set the second board
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {phase === "results" &&
          match &&
          settlement && (
            <ArchitectResults
              outcome={settlement.outcome}
              boards={match.completedBoards}
              cumulativeScores={
                match.cumulativeScores
              }
              wager={settlement.wager}
              payout={settlement.payout}
              net={settlement.net}
              remark={remark}
              onRematch={rematch}
              onConversation={returnToConversation}
              onTavern={onExit}
            />
          )}

        {showRules && (
          <ArchitectRules
            onClose={() => setShowRules(false)}
            onPlay={
              phase === "wager"
                ? () => {
                    setShowRules(false)
                    startMatch(selectedWager)
                  }
                : undefined
            }
          />
        )}

        {showLeaveConfirm && (
          <div
            className="architect-confirm-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="architect-confirm-title"
          >
            <div className="architect-confirm">
              <span className="architect-confirm__eyebrow">
                The hand is not finished
              </span>
              <h2 id="architect-confirm-title">
                Leave the table?
              </h2>
              <p>
                Abandoning an active game forfeits
                your {activeWager}g stake. The
                Architect keeps the pot.
              </p>
              <div className="architect-confirm__actions">
                <button
                  type="button"
                  className="architect-button architect-button--ghost"
                  onClick={() =>
                    setShowLeaveConfirm(false)
                  }
                >
                  Keep playing
                </button>
                <button
                  type="button"
                  className="architect-button architect-button--danger"
                  onClick={confirmForfeit}
                >
                  Forfeit and leave
                </button>
              </div>
            </div>
          </div>
        )}

        {toast && (
          <div
            className="architect-toast"
            role="status"
            aria-live="polite"
          >
            {toast}
          </div>
        )}
      </div>
    </div>
  )
}
