import type {
  BoardResult,
  MatchOutcome,
  ScoreMap
} from "../types"
import { CardBackSeal } from "./SuitArtwork"

type Props = {
  outcome: MatchOutcome
  boards: readonly BoardResult[]
  cumulativeScores: ScoreMap
  wager: number
  payout: number
  net: number
  remark: string
  onRematch: () => void
  onConversation: () => void
  onTavern: () => void
}

const OUTCOME_COPY: Record<
  MatchOutcome,
  {
    title: string
    subtitle: string
    seal: string
  }
> = {
  victory: {
    title: "The Final Line Is Yours",
    subtitle:
      "The old man inclines his head. The board, at last, belongs to you.",
    seal: "✦"
  },
  defeat: {
    title: "The Architect Prevails",
    subtitle:
      "He gathers the cards without hurry. There will be another evening.",
    seal: "▲"
  },
  draw: {
    title: "The Plans Are Balanced",
    subtitle:
      "Neither line breaks. The two of you regard the board in silence.",
    seal: "◇"
  },
  forfeit: {
    title: "You Leave the Table",
    subtitle:
      "The cards are gathered, the stake is lost, and the night goes on.",
    seal: "×"
  }
}

function boardScore(
  boards: readonly BoardResult[],
  boardNumber: 1 | 2,
  player: "player" | "opponent"
): number | null {
  const result = boards.find(
    board => board.boardNumber === boardNumber
  )

  return result ? result.scores[player] : null
}

function formatGold(value: number): string {
  if (value > 0) return `+${value}g`
  if (value < 0) return `${value}g`
  return "0g"
}

export default function ArchitectResults({
  outcome,
  boards,
  cumulativeScores,
  wager,
  payout,
  net,
  remark,
  onRematch,
  onConversation,
  onTavern
}: Props) {
  const copy = OUTCOME_COPY[outcome]

  const playerBoardOne = boardScore(
    boards,
    1,
    "player"
  )
  const opponentBoardOne = boardScore(
    boards,
    1,
    "opponent"
  )
  const playerBoardTwo = boardScore(
    boards,
    2,
    "player"
  )
  const opponentBoardTwo = boardScore(
    boards,
    2,
    "opponent"
  )

  return (
    <div
      className={[
        "architect-results",
        `architect-results--${outcome}`
      ].join(" ")}
      role="dialog"
      aria-modal="true"
      aria-labelledby="architect-results-title"
    >
      <div className="architect-results__rays" />
      <div className="architect-results__panel">
        <div className="architect-results__seal">
          <CardBackSeal />
          <span>{copy.seal}</span>
        </div>

        <span className="architect-results__eyebrow">
          The Architect · Final Ledger
        </span>
        <h2 id="architect-results-title">
          {copy.title}
        </h2>
        <p className="architect-results__subtitle">
          {copy.subtitle}
        </p>

        <blockquote className="architect-results__remark">
          “{remark}”
          <cite>— the old man</cite>
        </blockquote>

        <div className="architect-results__scoreboard">
          <div className="architect-results__score-head">
            <span>Player</span>
            <span>Board I</span>
            <span>Board II</span>
            <span>Total</span>
          </div>
          <div className="architect-results__score-row architect-results__score-row--player">
            <span>You</span>
            <span>
              {playerBoardOne ?? "—"}
            </span>
            <span>
              {playerBoardTwo ?? "—"}
            </span>
            <strong>
              {cumulativeScores.player}
            </strong>
          </div>
          <div className="architect-results__score-row architect-results__score-row--opponent">
            <span>The Architect</span>
            <span>
              {opponentBoardOne ?? "—"}
            </span>
            <span>
              {opponentBoardTwo ?? "—"}
            </span>
            <strong>
              {cumulativeScores.opponent}
            </strong>
          </div>
        </div>

        <div className="architect-results__purse">
          <div>
            <span>Stake</span>
            <strong>{wager}g</strong>
          </div>
          <div>
            <span>Pot</span>
            <strong>{wager * 2}g</strong>
          </div>
          <div>
            <span>Returned</span>
            <strong>{payout}g</strong>
          </div>
          <div
            className={
              net > 0
                ? "is-gain"
                : net < 0
                  ? "is-loss"
                  : ""
            }
          >
            <span>
              {net > 0
                ? "Gold gained"
                : net < 0
                  ? "Gold lost"
                  : "Gold change"}
            </span>
            <strong>{formatGold(net)}</strong>
          </div>
        </div>

        <div className="architect-results__actions">
          <button
            type="button"
            className="architect-button architect-button--primary"
            onClick={onRematch}
          >
            Another game
          </button>
          <button
            type="button"
            className="architect-button architect-button--secondary"
            onClick={onConversation}
          >
            Speak with the Architect
          </button>
          <button
            type="button"
            className="architect-button architect-button--ghost"
            onClick={onTavern}
          >
            Return to the tavern
          </button>
        </div>
      </div>
    </div>
  )
}
