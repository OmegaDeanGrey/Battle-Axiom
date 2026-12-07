import type {
  Card,
  RandomSource,
  Rank,
  Suit
} from "./types"

export const SUITS: readonly Suit[] = [
  "windmills",
  "wheat",
  "crowns",
  "moons"
]

export const RANKS: readonly Rank[] = [
  2,
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  12,
  13,
  14
]

export const SUIT_LABELS: Record<Suit, string> = {
  windmills: "Windmills",
  wheat: "Wheat",
  crowns: "Crowns",
  moons: "Moons"
}

export const RANK_LABELS: Record<Rank, string> = {
  2: "2",
  3: "3",
  4: "4",
  5: "5",
  6: "6",
  7: "7",
  8: "8",
  9: "9",
  10: "10",
  11: "Jack",
  12: "Queen",
  13: "King",
  14: "Ace"
}

export const RANK_SHORT_LABELS: Record<Rank, string> = {
  2: "2",
  3: "3",
  4: "4",
  5: "5",
  6: "6",
  7: "7",
  8: "8",
  9: "9",
  10: "10",
  11: "J",
  12: "Q",
  13: "K",
  14: "A"
}

export function cardId(
  suit: Suit,
  rank: Rank
): string {
  return `${suit}-${rank}`
}

export function createDeck(): Card[] {
  const deck: Card[] = []

  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({
        id: cardId(suit, rank),
        suit,
        rank
      })
    }
  }

  return deck
}

export function shuffleDeck(
  deck: readonly Card[],
  random: RandomSource = Math.random
): Card[] {
  const shuffled = [...deck]

  for (
    let index = shuffled.length - 1;
    index > 0;
    index -= 1
  ) {
    const target = Math.min(
      index,
      Math.floor(random() * (index + 1))
    )

    const temporary = shuffled[index]
    shuffled[index] = shuffled[target]
    shuffled[target] = temporary
  }

  return shuffled
}

export function drawCards(
  deck: Card[],
  count: number
): {
  cards: Card[]
  remaining: Card[]
} {
  const remaining = [...deck]
  const cards: Card[] = []

  for (
    let drawn = 0;
    drawn < count && remaining.length > 0;
    drawn += 1
  ) {
    const card = remaining.pop()

    if (card) {
      cards.push(card)
    }
  }

  return { cards, remaining }
}

export function describeCard(card: Card): string {
  return `${RANK_LABELS[card.rank]} of ${SUIT_LABELS[card.suit]}`
}
