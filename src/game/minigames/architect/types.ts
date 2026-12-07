export type Suit =
  | "windmills"
  | "wheat"
  | "crowns"
  | "moons"

export type Rank =
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14

export type PlayerId =
  | "player"
  | "opponent"

export type Card = {
  id: string
  suit: Suit
  rank: Rank
}

export type PlacedCard = {
  card: Card
  owner: PlayerId
}

export type BoardSlot = PlacedCard | null

export type Board = BoardSlot[]

export type Combination =
  | "none"
  | "pair"
  | "flush"
  | "straight"
  | "threeOfAKind"
  | "straightFlush"
  | "royalFlush"

export type ScoringLine = {
  id: string
  kind: "row" | "column" | "diagonal"
  label: string
  positions: readonly [number, number, number]
}

export type ScoreMap = Record<PlayerId, number>

export type CompletedLine = {
  lineId: string
  label: string
  positions: readonly [number, number, number]
  combination: Combination
  points: number
  cards: readonly Card[]
}

export type Award = CompletedLine & {
  awardedTo: PlayerId
}

export type GameEvent = {
  id: string
  message: string
  actor: PlayerId | null
  points: number
  position?: number
  combination?: Combination
  lineId?: string
}

export type BoardStatus =
  | "playing"
  | "complete"

export type MatchStatus =
  | "playing"
  | "boardComplete"
  | "matchComplete"

export type BoardState = {
  boardNumber: 1 | 2
  startingPlayer: PlayerId
  currentPlayer: PlayerId
  deck: Card[]
  hands: Record<PlayerId, Card[]>
  board: Board
  completedLineIds: string[]
  scores: ScoreMap
  placements: number
  status: BoardStatus
  lastAwards: Award[]
  lastMoveKey: string
  events: GameEvent[]
}

export type BoardResult = {
  boardNumber: 1 | 2
  startingPlayer: PlayerId
  scores: ScoreMap
}

export type MatchState = {
  board: BoardState
  completedBoards: BoardResult[]
  cumulativeScores: ScoreMap
  status: MatchStatus
}

export type OpponentView = {
  board: Board
  completedLineIds: readonly string[]
  scores: ScoreMap
  cumulativeScores: ScoreMap
  boardNumber: 1 | 2
  placements: number
  startingPlayer: PlayerId
  currentPlayer: PlayerId
  remainingPositions: number
}

export type MoveRequest = {
  actor: PlayerId
  cardId: string
  position: number
}

export type MoveError =
  | "match-not-playing"
  | "board-not-playing"
  | "not-your-turn"
  | "invalid-position"
  | "position-occupied"
  | "card-not-in-hand"

export type MoveOutcome =
  | { ok: true; state: MatchState }
  | { ok: false; reason: MoveError }

export type MatchOutcome =
  | "victory"
  | "defeat"
  | "draw"
  | "forfeit"

export type WagerAmount = 10 | 25 | 50

export type RandomSource = () => number
