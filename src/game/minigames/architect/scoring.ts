import type {
  Board,
  Card,
  Combination,
  CompletedLine,
  ScoringLine
} from "./types"

export const SCORING_LINES: readonly ScoringLine[] = [
  {
    id: "row-0",
    kind: "row",
    label: "Top row",
    positions: [0, 1, 2]
  },
  {
    id: "row-1",
    kind: "row",
    label: "Middle row",
    positions: [3, 4, 5]
  },
  {
    id: "row-2",
    kind: "row",
    label: "Bottom row",
    positions: [6, 7, 8]
  },
  {
    id: "column-0",
    kind: "column",
    label: "Left column",
    positions: [0, 3, 6]
  },
  {
    id: "column-1",
    kind: "column",
    label: "Middle column",
    positions: [1, 4, 7]
  },
  {
    id: "column-2",
    kind: "column",
    label: "Right column",
    positions: [2, 5, 8]
  },
  {
    id: "diagonal-0",
    kind: "diagonal",
    label: "Falling diagonal",
    positions: [0, 4, 8]
  },
  {
    id: "diagonal-1",
    kind: "diagonal",
    label: "Rising diagonal",
    positions: [2, 4, 6]
  }
]

export const COMBINATION_POINTS: Record<
  Combination,
  number
> = {
  none: 0,
  pair: 2,
  flush: 4,
  straight: 6,
  threeOfAKind: 8,
  straightFlush: 12,
  royalFlush: 18
}

export const COMBINATION_LABELS: Record<
  Combination,
  string
> = {
  none: "No combination",
  pair: "Pair",
  flush: "Flush",
  straight: "Straight",
  threeOfAKind: "Three of a Kind",
  straightFlush: "Straight Flush",
  royalFlush: "Royal Flush"
}

export function isRoyalFlush(cards: readonly Card[]): boolean {
  if (cards.length !== 3) return false
  if (!cards.every(card => card.suit === cards[0].suit)) {
    return false
  }

  const ranks = cards.map(card => card.rank).sort((a, b) => a - b)

  return (
    ranks[0] === 12 &&
    ranks[1] === 13 &&
    ranks[2] === 14
  )
}

export function isStraight(cards: readonly Card[]): boolean {
  if (cards.length !== 3) return false

  const ranks = [...new Set(cards.map(card => card.rank))]
    .sort((a, b) => a - b)

  if (ranks.length !== 3) return false

  const [low, middle, high] = ranks

  if (
    low === 2 &&
    middle === 3 &&
    high === 14
  ) {
    return true
  }

  return (
    middle === low + 1 &&
    high === middle + 1
  )
}

export function isFlush(cards: readonly Card[]): boolean {
  return (
    cards.length === 3 &&
    cards.every(card => card.suit === cards[0].suit)
  )
}

export function isPair(cards: readonly Card[]): boolean {
  if (cards.length !== 3) return false

  const ranks = cards.map(card => card.rank)

  return (
    ranks[0] === ranks[1] ||
    ranks[1] === ranks[2] ||
    ranks[0] === ranks[2]
  )
}

export function isThreeOfAKind(
  cards: readonly Card[]
): boolean {
  return (
    cards.length === 3 &&
    cards[0].rank === cards[1].rank &&
    cards[1].rank === cards[2].rank
  )
}

export function evaluateCombination(
  cards: readonly Card[]
): Combination {
  if (cards.length !== 3) return "none"

  const flush = isFlush(cards)
  const straight = isStraight(cards)
  const threeOfAKind = isThreeOfAKind(cards)

  if (flush && isRoyalFlush(cards)) {
    return "royalFlush"
  }

  if (flush && straight) {
    return "straightFlush"
  }

  if (threeOfAKind) {
    return "threeOfAKind"
  }

  if (straight) {
    return "straight"
  }

  if (flush) {
    return "flush"
  }

  if (isPair(cards)) {
    return "pair"
  }

  return "none"
}

export function scoreCombination(
  combination: Combination
): number {
  return COMBINATION_POINTS[combination]
}

export function evaluateLine(
  cards: readonly Card[]
): {
  combination: Combination
  points: number
} {
  const combination = evaluateCombination(cards)

  return {
    combination,
    points: scoreCombination(combination)
  }
}

export function lineCards(
  board: Board,
  line: ScoringLine
): Card[] | null {
  const cards: Card[] = []

  for (const position of line.positions) {
    const slot = board[position]

    if (!slot) return null

    cards.push(slot.card)
  }

  return cards
}

export function evaluateCompletedLines(
  board: Board,
  completedLineIds: readonly string[]
): CompletedLine[] {
  const completed = new Set(completedLineIds)
  const results: CompletedLine[] = []

  for (const line of SCORING_LINES) {
    if (completed.has(line.id)) continue

    const cards = lineCards(board, line)

    if (!cards) continue

    const { combination, points } = evaluateLine(cards)

    results.push({
      lineId: line.id,
      label: line.label,
      positions: line.positions,
      combination,
      points,
      cards
    })
  }

  return results
}
