import { createDeck } from "./deck"
import {
  SCORING_LINES,
  evaluateCompletedLines,
  evaluateLine
} from "./scoring"
import type {
  Board,
  Card,
  CompletedLine,
  OpponentView,
  RandomSource
} from "./types"

type CandidateMove = {
  cardId: string
  position: number
}

const LINE_INFLUENCE = (() => {
  const influence = Array.from(
    { length: 9 },
    () => 0
  )

  for (const line of SCORING_LINES) {
    for (const position of line.positions) {
      influence[position] += 1
    }
  }

  return influence
})()

function openSlot(
  board: Board,
  line: (typeof SCORING_LINES)[number]
): number | null {
  let empty: number | null = null

  for (const position of line.positions) {
    if (!board[position]) {
      if (empty !== null) {
        return null
      }

      empty = position
    }
  }

  return empty
}

function occupiedCards(
  board: Board,
  line: (typeof SCORING_LINES)[number]
): Card[] {
  const cards: Card[] = []

  for (const position of line.positions) {
    const slot = board[position]

    if (slot) {
      cards.push(slot.card)
    }
  }

  return cards
}

function theoreticalCards(
  board: Board,
  hand: readonly Card[]
): Card[] {
  const known = new Set<string>()

  for (const slot of board) {
    if (slot) {
      known.add(slot.card.id)
    }
  }

  for (const card of hand) {
    known.add(card.id)
  }

  return createDeck().filter(
    card => !known.has(card.id)
  )
}

function maximumLineScore(
  cards: readonly Card[],
  participants: readonly Card[]
): number {
  let best = 0

  for (const card of participants) {
    const points = evaluateLine([
      ...cards,
      card
    ]).points

    if (points > best) {
      best = points
    }
  }

  return best
}

function threatValue(
  board: Board,
  completedLineIds: readonly string[],
  hand: readonly Card[]
): number {
  const completed = new Set(completedLineIds)
  const participants = theoreticalCards(board, hand)
  let total = 0

  for (const line of SCORING_LINES) {
    if (completed.has(line.id)) continue

    const empty = openSlot(board, line)

    if (empty === null) continue

    const cards = occupiedCards(board, line)

    if (cards.length !== 2) continue

    total += maximumLineScore(
      cards,
      participants
    )
  }

  return total
}

function denialValue(
  board: Board,
  completedLineIds: readonly string[],
  position: number,
  hand: readonly Card[]
): number {
  const completed = new Set(completedLineIds)
  const participants = theoreticalCards(board, hand)
  let total = 0

  for (const line of SCORING_LINES) {
    if (completed.has(line.id)) continue
    if (!line.positions.includes(position)) {
      continue
    }

    const empty = openSlot(board, line)

    if (empty !== position) continue

    const cards = occupiedCards(board, line)

    if (cards.length !== 2) continue

    total += maximumLineScore(
      cards,
      participants
    )
  }

  return total
}

function futureValue(
  board: Board,
  completedLineIds: readonly string[],
  hand: readonly Card[]
): number {
  const completed = new Set(completedLineIds)
  let total = 0

  for (const line of SCORING_LINES) {
    if (completed.has(line.id)) continue

    const empty = openSlot(board, line)

    if (empty === null) continue

    const cards = occupiedCards(board, line)

    if (cards.length !== 2) continue

    let best = 0

    for (const card of hand) {
      const points = evaluateLine([
        ...cards,
        card
      ]).points

      if (points > best) {
        best = points
      }
    }

    total += best
  }

  return total
}

function scoreAwards(
  awards: readonly CompletedLine[]
): number {
  return awards.reduce(
    (total, award) => total + award.points,
    0
  )
}

function positionValue(position: number): number {
  const centerBonus = position === 4 ? 2 : 0
  return LINE_INFLUENCE[position] + centerBonus
}

export function chooseOpponentMove(
  view: OpponentView,
  hand: readonly Card[],
  random: RandomSource = Math.random
): CandidateMove | null {
  const emptyPositions = view.board
    .map((slot, position) =>
      slot ? -1 : position
    )
    .filter(position => position >= 0)

  if (
    emptyPositions.length === 0 ||
    hand.length === 0
  ) {
    return null
  }

  const playerLead =
    view.cumulativeScores.player -
    view.cumulativeScores.opponent

  const attackWeight =
    1 + Math.max(0, playerLead) / 40

  const defenseWeight =
    1 + Math.max(0, -playerLead) / 40

  const endingWeight =
    view.remainingPositions <= 2 ? 1.8 : 1

  let bestMove: CandidateMove | null = null
  let bestScore = Number.NEGATIVE_INFINITY

  for (const card of hand) {
    for (const position of emptyPositions) {
      const boardAfter: Board = [...view.board]

      boardAfter[position] = {
        card,
        owner: "opponent"
      }

      const newLines =
        evaluateCompletedLines(
          boardAfter,
          view.completedLineIds
        )

      const completedAfter = [
        ...view.completedLineIds,
        ...newLines.map(line => line.lineId)
      ]

      const immediate = scoreAwards(newLines)

      const remainingHand = hand.filter(
        heldCard => heldCard.id !== card.id
      )

      const ownFuture =
        remainingHand.length > 0 &&
        view.remainingPositions > 1
          ? futureValue(
              boardAfter,
              completedAfter,
              remainingHand
            )
          : 0

      const opponentThreat =
        view.remainingPositions > 1
          ? threatValue(
              boardAfter,
              completedAfter,
              hand
            )
          : 0

      const denial = denialValue(
        view.board,
        view.completedLineIds,
        position,
        hand
      )

      const strategic =
        positionValue(position) * 1.5

      const jitter = random() * 0.001

      const score =
        immediate * 100 * attackWeight * endingWeight +
        denial * 22 * defenseWeight +
        ownFuture * 8 -
        opponentThreat * 16 * defenseWeight +
        strategic +
        jitter

      if (score > bestScore) {
        bestScore = score
        bestMove = {
          cardId: card.id,
          position
        }
      }
    }
  }

  return bestMove
}
