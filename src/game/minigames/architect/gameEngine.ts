import {
  createDeck,
  describeCard,
  drawCards,
  shuffleDeck
} from "./deck"
import {
  COMBINATION_LABELS,
  evaluateCompletedLines
} from "./scoring"
import type {
  Award,
  BoardState,
  Card,
  GameEvent,
  MatchOutcome,
  MatchState,
  MoveError,
  MoveOutcome,
  MoveRequest,
  OpponentView,
  PlayerId,
  RandomSource,
  ScoreMap
} from "./types"

const HAND_SIZE = 3
const BOARD_SIZE = 9

export function oppositePlayer(
  player: PlayerId
): PlayerId {
  return player === "player" ? "opponent" : "player"
}

export function playerName(
  player: PlayerId
): string {
  return player === "player"
    ? "You"
    : "The Architect"
}

function emptyScoreMap(): ScoreMap {
  return {
    player: 0,
    opponent: 0
  }
}

function boardStartEvent(
  boardNumber: 1 | 2,
  startingPlayer: PlayerId
): GameEvent {
  return {
    id: `board-${boardNumber}-start`,
    actor: startingPlayer,
    points: 0,
    message:
      boardNumber === 1
        ? `The first board is set. ${playerName(startingPlayer)} will place first.`
        : `The second board is set. ${playerName(startingPlayer)} will place first.`
  }
}

export function createBoard(
  boardNumber: 1 | 2,
  startingPlayer: PlayerId,
  random: RandomSource = Math.random
): BoardState {
  const shuffled = shuffleDeck(
    createDeck(),
    random
  )

  const playerDeal = drawCards(
    shuffled,
    HAND_SIZE
  )

  const opponentDeal = drawCards(
    playerDeal.remaining,
    HAND_SIZE
  )

  return {
    boardNumber,
    startingPlayer,
    currentPlayer: startingPlayer,
    deck: opponentDeal.remaining,
    hands: {
      player: playerDeal.cards,
      opponent: opponentDeal.cards
    },
    board: Array.from(
      { length: BOARD_SIZE },
      () => null
    ),
    completedLineIds: [],
    scores: emptyScoreMap(),
    placements: 0,
    status: "playing",
    lastAwards: [],
    lastMoveKey: "",
    events: [
      boardStartEvent(
        boardNumber,
        startingPlayer
      )
    ]
  }
}

export function determineBoardTwoStartingPlayer(
  cumulativeScores: ScoreMap
): PlayerId {
  return cumulativeScores.player >
    cumulativeScores.opponent
    ? "opponent"
    : "player"
}

export function createMatch(
  random: RandomSource = Math.random
): MatchState {
  return {
    board: createBoard(
      1,
      "player",
      random
    ),
    completedBoards: [],
    cumulativeScores: emptyScoreMap(),
    status: "playing"
  }
}

export function advanceBoard(
  match: MatchState,
  random: RandomSource = Math.random
): MatchState {
  if (
    match.status !== "boardComplete" ||
    match.board.boardNumber !== 1
  ) {
    return match
  }

  const startingPlayer =
    determineBoardTwoStartingPlayer(
      match.cumulativeScores
    )

  return {
    ...match,
    board: createBoard(
      2,
      startingPlayer,
      random
    ),
    status: "playing"
  }
}

export function validateMove(
  match: MatchState,
  request: MoveRequest
): { ok: true } | { ok: false; reason: MoveError } {
  if (match.status !== "playing") {
    return {
      ok: false,
      reason: "match-not-playing"
    }
  }

  if (match.board.status !== "playing") {
    return {
      ok: false,
      reason: "board-not-playing"
    }
  }

  if (
    match.board.currentPlayer !==
    request.actor
  ) {
    return {
      ok: false,
      reason: "not-your-turn"
    }
  }

  if (
    !Number.isInteger(request.position) ||
    request.position < 0 ||
    request.position >= BOARD_SIZE
  ) {
    return {
      ok: false,
      reason: "invalid-position"
    }
  }

  if (match.board.board[request.position]) {
    return {
      ok: false,
      reason: "position-occupied"
    }
  }

  const hand =
    match.board.hands[request.actor]

  if (
    !hand.some(
      card => card.id === request.cardId
    )
  ) {
    return {
      ok: false,
      reason: "card-not-in-hand"
    }
  }

  return { ok: true }
}

function drawReplacement(
  deck: readonly Card[],
  hand: readonly Card[]
): {
  deck: Card[]
  hand: Card[]
} {
  const remaining = [...deck]
  const card = remaining.pop()

  if (!card) {
    return {
      deck: remaining,
      hand: [...hand]
    }
  }

  return {
    deck: remaining,
    hand: [...hand, card]
  }
}

function awardEvents(
  awards: readonly Award[],
  board: BoardState
): GameEvent[] {
  return awards.map((award, index) => {
    const actorName = playerName(award.awardedTo)
    const finishVerb =
      award.awardedTo === "player"
        ? "finish"
        : "finishes"
    const completeVerb =
      award.awardedTo === "player"
        ? "complete"
        : "completes"

    const message =
      award.combination === "none"
        ? `${actorName} ${finishVerb} the ${award.label.toLowerCase()} with no combination.`
        : `${actorName} ${completeVerb} ${COMBINATION_LABELS[award.combination]} on the ${award.label.toLowerCase()} for +${award.points}.`

    return {
      id: `board-${board.boardNumber}-turn-${board.placements}-${award.lineId}-${index}`,
      actor: award.awardedTo,
      points: award.points,
      combination: award.combination,
      lineId: award.lineId,
      message
    }
  })
}

export function applyMove(
  match: MatchState,
  request: MoveRequest
): MoveOutcome {
  const validation = validateMove(
    match,
    request
  )

  if (!validation.ok) {
    return {
      ok: false,
      reason: validation.reason
    }
  }

  const board = match.board
  const actor = request.actor

  const playedCard = board.hands[actor].find(
    card => card.id === request.cardId
  )

  if (!playedCard) {
    return {
      ok: false,
      reason: "card-not-in-hand"
    }
  }

  const remainingHand = board.hands[
    actor
  ].filter(card => card.id !== request.cardId)

  const nextSlots = [...board.board]

  nextSlots[request.position] = {
    card: playedCard,
    owner: actor
  }

  const placements = board.placements + 1

  const completedLines =
    evaluateCompletedLines(
      nextSlots,
      board.completedLineIds
    )

  const completedLineIds = [
    ...board.completedLineIds,
    ...completedLines.map(line => line.lineId)
  ]

  const awards: Award[] = completedLines.map(
    line => ({
      ...line,
      awardedTo: actor
    })
  )

  const awardTotal = awards.reduce(
    (total, award) => total + award.points,
    0
  )

  const boardScores: ScoreMap = {
    player: board.scores.player,
    opponent: board.scores.opponent
  }

  boardScores[actor] += awardTotal

  const cumulativeScores: ScoreMap = {
    player: match.cumulativeScores.player,
    opponent: match.cumulativeScores.opponent
  }

  cumulativeScores[actor] += awardTotal

  const boardComplete = placements >= BOARD_SIZE

  const events: GameEvent[] = [
    ...board.events,
    {
      id: `board-${board.boardNumber}-turn-${placements}-placement`,
      actor,
      points: 0,
      position: request.position,
      message: `${playerName(actor)} ${
        actor === "player"
          ? "place"
          : "places"
      } ${describeCard(playedCard)}.`
    }
  ]

  let updatedBoard: BoardState = {
    ...board,
    board: nextSlots,
    completedLineIds,
    scores: boardScores,
    placements,
    status: boardComplete
      ? "complete"
      : "playing",
    lastAwards: awards,
    lastMoveKey: `board-${board.boardNumber}-turn-${placements}-${actor}`,
    events
  }

  if (!boardComplete) {
    const replacement = drawReplacement(
      board.deck,
      remainingHand
    )

    const hands: Record<PlayerId, Card[]> = {
      player: board.hands.player,
      opponent: board.hands.opponent
    }

    hands[actor] = replacement.hand

    updatedBoard = {
      ...updatedBoard,
      deck: replacement.deck,
      hands,
      currentPlayer: oppositePlayer(actor)
    }
  } else {
    const hands: Record<PlayerId, Card[]> = {
      player: board.hands.player,
      opponent: board.hands.opponent
    }

    hands[actor] = remainingHand

    updatedBoard = {
      ...updatedBoard,
      hands
    }
  }

  updatedBoard = {
    ...updatedBoard,
    events: [
      ...updatedBoard.events,
      ...awardEvents(awards, updatedBoard)
    ]
  }

  const completedBoards = boardComplete
    ? [
        ...match.completedBoards,
        {
          boardNumber: board.boardNumber,
          startingPlayer: board.startingPlayer,
          scores: boardScores
        }
      ]
    : match.completedBoards

  const status: MatchState["status"] =
    boardComplete
      ? board.boardNumber === 2
        ? "matchComplete"
        : "boardComplete"
      : "playing"

  return {
    ok: true,
    state: {
      ...match,
      board: updatedBoard,
      completedBoards,
      cumulativeScores,
      status
    }
  }
}

export function getMatchOutcome(
  match: MatchState
): MatchOutcome | null {
  if (match.status !== "matchComplete") {
    return null
  }

  const player = match.cumulativeScores.player
  const opponent = match.cumulativeScores.opponent

  if (player > opponent) return "victory"
  if (player < opponent) return "defeat"
  return "draw"
}

export function createOpponentView(
  match: MatchState
): OpponentView {
  return {
    board: [...match.board.board],
    completedLineIds: [
      ...match.board.completedLineIds
    ],
    scores: {
      player: match.board.scores.player,
      opponent: match.board.scores.opponent
    },
    cumulativeScores: {
      player:
        match.cumulativeScores.player,
      opponent:
        match.cumulativeScores.opponent
    },
    boardNumber: match.board.boardNumber,
    placements: match.board.placements,
    startingPlayer:
      match.board.startingPlayer,
    currentPlayer:
      match.board.currentPlayer,
    remainingPositions:
      BOARD_SIZE - match.board.placements
  }
}

export function getDeckCount(
  match: MatchState
): number {
  return match.board.deck.length
}

export function getRemainingTurns(
  match: MatchState
): number {
  return BOARD_SIZE - match.board.placements
}

export function getBoardScore(
  match: MatchState,
  player: PlayerId
): number {
  return match.board.scores[player]
}

export function getCumulativeScore(
  match: MatchState,
  player: PlayerId
): number {
  return match.cumulativeScores[player]
}
