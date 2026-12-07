import test from "node:test"
import assert from "node:assert/strict"

import {
  RANKS,
  SUITS,
  cardId,
  createDeck,
  shuffleDeck
} from "../../game/minigames/architect/deck"
import {
  advanceBoard,
  applyMove,
  createBoard,
  createMatch,
  createOpponentView,
  determineBoardTwoStartingPlayer,
  getMatchOutcome,
  oppositePlayer
} from "../../game/minigames/architect/gameEngine"
import {
  chooseOpponentMove
} from "../../game/minigames/architect/opponent"
import {
  SCORING_LINES,
  evaluateCombination,
  evaluateCompletedLines,
  evaluateLine
} from "../../game/minigames/architect/scoring"
import {
  WAGER_AMOUNTS,
  beginWager,
  canAffordWager,
  createWagerLedger,
  netGoldForOutcome,
  payoutForOutcome,
  settleWager
} from "../../game/minigames/architect/wagering"
import type {
  Board,
  BoardState,
  Card,
  MatchState,
  PlayerId,
  Rank,
  Suit
} from "../../game/minigames/architect/types"

function makeCard(
  suit: Suit,
  rank: Rank
): Card {
  return {
    id: cardId(suit, rank),
    suit,
    rank
  }
}

function seededRandom(seed: number): () => number {
  let value = seed >>> 0

  return () => {
    value += 0x6d2b79f5
    let result = value
    result = Math.imul(
      result ^ (result >>> 15),
      result | 1
    )
    result ^= result + Math.imul(
      result ^ (result >>> 7),
      result | 61
    )
    return (
      ((result ^ (result >>> 14)) >>> 0) /
      4294967296
    )
  }
}

function firstLegalMove(
  match: MatchState
): {
  cardId: string
  position: number
  actor: PlayerId
} {
  const actor = match.board.currentPlayer

  const card =
    match.board.hands[actor][0]

  const position = match.board.board.findIndex(
    slot => slot === null
  )

  assert.ok(card)
  assert.ok(position >= 0)

  return {
    actor,
    cardId: card.id,
    position
  }
}

function playOutBoard(
  match: MatchState
): MatchState {
  let current = match

  while (
    current.status === "playing" &&
    current.board.status === "playing"
  ) {
    const move = firstLegalMove(current)
    const outcome = applyMove(current, move)

    assert.equal(outcome.ok, true)

    if (outcome.ok) {
      current = outcome.state
    }
  }

  return current
}

function filledBoardState(
  boardNumber: 1 | 2,
  startingPlayer: PlayerId,
  actor: PlayerId
): MatchState {
  const placed = (
    suit: Suit,
    rank: Rank,
    owner: PlayerId
  ) => ({
    card: makeCard(suit, rank),
    owner
  })

  const board: Board = Array.from(
    { length: 9 },
    () => null
  )

  board[0] = placed("moons", 8, "player")
  board[1] = placed("crowns", 8, "opponent")
  board[2] = placed("wheat", 8, "player")
  board[3] = placed("windmills", 8, "opponent")
  board[5] = placed("windmills", 9, "player")
  board[6] = placed("wheat", 9, "opponent")
  board[7] = placed("crowns", 9, "player")
  board[8] = placed("moons", 9, "opponent")

  const centerCard = makeCard("windmills", 10)

  const boardState: BoardState = {
    boardNumber,
    startingPlayer,
    currentPlayer: actor,
    deck: [makeCard("moons", 2)],
    hands: {
      player:
        actor === "player"
          ? [centerCard]
          : [makeCard("moons", 3)],
      opponent:
        actor === "opponent"
          ? [centerCard]
          : [makeCard("moons", 4)]
    },
    board,
    completedLineIds: [
      "row-0",
      "row-2",
      "column-0",
      "column-2"
    ],
    scores: {
      player: 12,
      opponent: 9
    },
    placements: 8,
    status: "playing",
    lastAwards: [],
    lastMoveKey: "",
    events: []
  }

  return {
    board: boardState,
    completedBoards: [],
    cumulativeScores: {
      player: 12,
      opponent: 9
    },
    status: "playing"
  }
}

function completedFirstBoard(
  playerScore: number,
  opponentScore: number
): MatchState {
  const match = createMatch(seededRandom(23))

  const scores = {
    player: playerScore,
    opponent: opponentScore
  }

  return {
    ...match,
    board: {
      ...match.board,
      scores,
      placements: 9,
      status: "complete"
    },
    completedBoards: [
      {
        boardNumber: 1,
        startingPlayer: "player",
        scores
      }
    ],
    cumulativeScores: scores,
    status: "boardComplete"
  }
}

test("deck contains exactly 52 unique cards across four suits", () => {
  const deck = createDeck()

  assert.equal(deck.length, 52)
  assert.equal(new Set(deck.map(card => card.id)).size, 52)
  assert.equal(SUITS.length, 4)
  assert.equal(RANKS.length, 13)

  for (const suit of SUITS) {
    assert.equal(
      deck.filter(card => card.suit === suit).length,
      13
    )
  }
})

test("shuffle preserves the complete deck without duplicates", () => {
  const deck = createDeck()
  const shuffled = shuffleDeck(
    deck,
    seededRandom(42)
  )

  assert.equal(shuffled.length, 52)
  assert.deepEqual(
    new Set(shuffled.map(card => card.id)),
    new Set(deck.map(card => card.id))
  )
})

test("initial dealing produces valid private hands", () => {
  const board = createBoard(
    1,
    "player",
    seededRandom(7)
  )

  assert.equal(board.hands.player.length, 3)
  assert.equal(board.hands.opponent.length, 3)
  assert.equal(board.deck.length, 46)
  assert.equal(board.currentPlayer, "player")
  assert.equal(board.placements, 0)
  assert.equal(
    board.board.filter(slot => slot === null).length,
    9
  )

  const dealt = [
    ...board.hands.player,
    ...board.hands.opponent
  ]

  assert.equal(new Set(dealt.map(card => card.id)).size, 6)

  const allKnown = new Set([
    ...dealt.map(card => card.id),
    ...board.deck.map(card => card.id)
  ])

  assert.equal(allKnown.size, 52)
})

test("players cannot act outside their turn or on occupied positions", () => {
  const match = createMatch(seededRandom(11))
  const first = firstLegalMove(match)
  const wrongActor: PlayerId = oppositePlayer(first.actor)

  const outOfTurn = applyMove(match, {
    actor: wrongActor,
    cardId:
      match.board.hands[wrongActor][0].id,
    position: first.position
  })

  assert.deepEqual(outOfTurn, {
    ok: false,
    reason: "not-your-turn"
  })

  const card = match.board.hands[first.actor][0]
  const placed = applyMove(match, {
    actor: first.actor,
    cardId: card.id,
    position: first.position
  })

  assert.equal(placed.ok, true)

  if (!placed.ok) return

  const occupied = applyMove(placed.state, {
    actor: placed.state.board.currentPlayer,
    cardId:
      placed.state.board.hands[
        placed.state.board.currentPlayer
      ][0].id,
    position: first.position
  })

  assert.deepEqual(occupied, {
    ok: false,
    reason: "position-occupied"
  })
})

test("only cards in the active hand may be placed", () => {
  const match = createMatch(seededRandom(13))
  const actor = match.board.currentPlayer

  const outcome = applyMove(match, {
    actor,
    cardId: "moons-14-not-in-hand",
    position: 0
  })

  assert.deepEqual(outcome, {
    ok: false,
    reason: "card-not-in-hand"
  })
})

test("all seven scoring outcomes are recognized", () => {
  assert.equal(
    evaluateCombination([
      makeCard("moons", 4),
      makeCard("wheat", 4),
      makeCard("crowns", 9)
    ]),
    "pair"
  )

  assert.equal(
    evaluateCombination([
      makeCard("wheat", 3),
      makeCard("wheat", 7),
      makeCard("wheat", 12)
    ]),
    "flush"
  )

  assert.equal(
    evaluateCombination([
      makeCard("moons", 5),
      makeCard("wheat", 6),
      makeCard("crowns", 7)
    ]),
    "straight"
  )

  assert.equal(
    evaluateCombination([
      makeCard("moons", 9),
      makeCard("wheat", 9),
      makeCard("crowns", 9)
    ]),
    "threeOfAKind"
  )

  assert.equal(
    evaluateCombination([
      makeCard("crowns", 9),
      makeCard("crowns", 10),
      makeCard("crowns", 11)
    ]),
    "straightFlush"
  )

  assert.equal(
    evaluateCombination([
      makeCard("windmills", 12),
      makeCard("windmills", 13),
      makeCard("windmills", 14)
    ]),
    "royalFlush"
  )

  assert.equal(
    evaluateCombination([
      makeCard("windmills", 2),
      makeCard("wheat", 7),
      makeCard("crowns", 13)
    ]),
    "none"
  )
})

test("scoring combinations work regardless of card order", () => {
  const straight = [
    makeCard("moons", 5),
    makeCard("wheat", 6),
    makeCard("crowns", 7)
  ]

  assert.equal(
    evaluateCombination(straight),
    "straight"
  )

  assert.equal(
    evaluateCombination([
      straight[2],
      straight[0],
      straight[1]
    ]),
    "straight"
  )

  assert.equal(
    evaluateCombination([
      straight[1],
      straight[2],
      straight[0]
    ]),
    "straight"
  )
})

test("ace-low and ace-high straights work while wrapping is rejected", () => {
  assert.equal(
    evaluateCombination([
      makeCard("windmills", 14),
      makeCard("wheat", 2),
      makeCard("crowns", 3)
    ]),
    "straight"
  )

  assert.equal(
    evaluateCombination([
      makeCard("windmills", 12),
      makeCard("wheat", 13),
      makeCard("crowns", 14)
    ]),
    "straight"
  )

  assert.equal(
    evaluateCombination([
      makeCard("windmills", 13),
      makeCard("wheat", 14),
      makeCard("crowns", 2)
    ]),
    "none"
  )
})

test("only the highest combination scores for a line", () => {
  assert.deepEqual(
    evaluateLine([
      makeCard("crowns", 12),
      makeCard("crowns", 13),
      makeCard("crowns", 14)
    ]),
    {
      combination: "royalFlush",
      points: 18
    }
  )

  assert.deepEqual(
    evaluateLine([
      makeCard("wheat", 9),
      makeCard("wheat", 10),
      makeCard("wheat", 11)
    ]),
    {
      combination: "straightFlush",
      points: 12
    }
  )
})

test("each scoring line is evaluated exactly once, including zero values", () => {
  const board: Board = [
    {
      card: makeCard("windmills", 2),
      owner: "player"
    },
    {
      card: makeCard("wheat", 7),
      owner: "opponent"
    },
    {
      card: makeCard("crowns", 13),
      owner: "player"
    },
    null,
    null,
    null,
    null,
    null,
    null
  ]

  const first = evaluateCompletedLines(
    board,
    []
  )

  assert.equal(first.length, 1)
  assert.equal(first[0].lineId, "row-0")
  assert.equal(first[0].combination, "none")
  assert.equal(first[0].points, 0)

  const second = evaluateCompletedLines(
    board,
    ["row-0"]
  )

  assert.equal(second.length, 0)
})

test("a single placement can complete multiple lines and award every point to the placer", () => {
  const match = filledBoardState(
    1,
    "player",
    "player"
  )

  const outcome = applyMove(match, {
    actor: "player",
    cardId: "windmills-10",
    position: 4
  })

  assert.equal(outcome.ok, true)

  if (!outcome.ok) return

  assert.equal(
    outcome.state.board.lastAwards.length,
    4
  )

  const total = outcome.state.board.lastAwards
    .reduce(
      (sum, award) => sum + award.points,
      0
    )

  assert.equal(total, 30)
  assert.equal(
    outcome.state.board.scores.player,
    42
  )
  assert.equal(
    outcome.state.cumulativeScores.player,
    42
  )

  for (const award of outcome.state.board.lastAwards) {
    assert.equal(award.awardedTo, "player")
  }
})

test("the board completes after nine legal placements", () => {
  const match = playOutBoard(
    createMatch(seededRandom(99))
  )

  assert.equal(match.board.placements, 9)
  assert.equal(match.board.status, "complete")
  assert.equal(match.status, "boardComplete")
  assert.equal(match.completedBoards.length, 1)
  assert.equal(
    match.board.board.filter(Boolean).length,
    9
  )
})

test("the human player always starts the first board", () => {
  const randomSources = [
    () => 0,
    () => 0.25,
    () => 0.75,
    () => 0.999
  ]

  for (const random of randomSources) {
    const match = createMatch(random)

    assert.equal(match.board.boardNumber, 1)
    assert.equal(
      match.board.startingPlayer,
      "player"
    )
    assert.equal(
      match.board.currentPlayer,
      "player"
    )
  }
})

test("the human player starts the second board when behind", () => {
  const first = completedFirstBoard(6, 12)
  const second = advanceBoard(
    first,
    seededRandom(17)
  )

  assert.equal(second.board.boardNumber, 2)
  assert.equal(
    second.board.startingPlayer,
    "player"
  )
  assert.equal(
    second.board.currentPlayer,
    "player"
  )
})

test("the old man starts the second board when behind", () => {
  const first = completedFirstBoard(12, 6)
  const second = advanceBoard(
    first,
    seededRandom(17)
  )

  assert.equal(second.board.boardNumber, 2)
  assert.equal(
    second.board.startingPlayer,
    "opponent"
  )
  assert.equal(
    second.board.currentPlayer,
    "opponent"
  )
})

test("the human player starts the second board when scores are tied", () => {
  const first = completedFirstBoard(9, 9)
  const second = advanceBoard(
    first,
    seededRandom(17)
  )

  assert.equal(second.board.boardNumber, 2)
  assert.equal(
    second.board.startingPlayer,
    "player"
  )
  assert.equal(
    second.board.currentPlayer,
    "player"
  )
})

test("scores accumulate into the second board", () => {
  const first = playOutBoard(
    createMatch(seededRandom(5))
  )

  const firstBoardScores = {
    ...first.board.scores
  }

  const firstCumulative = {
    ...first.cumulativeScores
  }

  const second = advanceBoard(
    first,
    seededRandom(17)
  )

  assert.equal(second.board.boardNumber, 2)
  assert.equal(
    second.board.startingPlayer,
    determineBoardTwoStartingPlayer(
      firstCumulative
    )
  )
  assert.deepEqual(
    second.cumulativeScores,
    firstCumulative
  )
  assert.deepEqual(second.board.scores, {
    player: 0,
    opponent: 0
  })
  assert.deepEqual(
    second.completedBoards[0].scores,
    firstBoardScores
  )

  const completed = playOutBoard(second)

  assert.equal(completed.status, "matchComplete")
  assert.equal(completed.completedBoards.length, 2)
  assert.deepEqual(
    completed.cumulativeScores,
    {
      player:
        completed.completedBoards[0].scores.player +
        completed.completedBoards[1].scores.player,
      opponent:
        completed.completedBoards[0].scores.opponent +
        completed.completedBoards[1].scores.opponent
    }
  )
  assert.ok(getMatchOutcome(completed))
})

test("rematches reset the first board to the human player", () => {
  const first = playOutBoard(
    createMatch(seededRandom(31))
  )
  const second = playOutBoard(
    advanceBoard(first, seededRandom(37))
  )
  const rematch = createMatch(
    seededRandom(43)
  )

  assert.equal(second.status, "matchComplete")
  assert.equal(rematch.status, "playing")
  assert.equal(rematch.board.boardNumber, 1)
  assert.equal(
    rematch.board.startingPlayer,
    "player"
  )
  assert.equal(
    rematch.board.currentPlayer,
    "player"
  )
  assert.deepEqual(rematch.cumulativeScores, {
    player: 0,
    opponent: 0
  })
})

test("the opponent selects only legal moves", () => {
  for (let seed = 1; seed <= 30; seed += 1) {
    const random = seededRandom(seed)
    let match = createMatch(random)

    let guard = 0

    while (
      match.status === "playing" &&
      match.board.currentPlayer !== "opponent" &&
      guard < 9
    ) {
      const move = firstLegalMove(match)
      const outcome = applyMove(match, move)
      assert.equal(outcome.ok, true)
      if (!outcome.ok) break
      match = outcome.state
      guard += 1
    }

    if (match.status !== "playing") continue

    const view = createOpponentView(match)
    const hand = match.board.hands.opponent
    const choice = chooseOpponentMove(
      view,
      hand,
      seededRandom(seed + 100)
    )

    assert.ok(choice)

    if (!choice) continue

    const outcome = applyMove(match, {
      actor: "opponent",
      cardId: choice.cardId,
      position: choice.position
    })

    assert.equal(outcome.ok, true)
  }
})

test("the opponent view excludes the player hand and deck order", () => {
  const match = createMatch(seededRandom(3))
  const view = createOpponentView(match)

  assert.equal("hands" in view, false)
  assert.equal("deck" in view, false)
  assert.equal("hand" in view, false)
})

test("wagers cannot exceed available gold and are deducted exactly once", () => {
  assert.equal(canAffordWager(9, 10), false)
  assert.equal(canAffordWager(10, 10), true)
  assert.equal(canAffordWager(49, 50), false)
  assert.equal(canAffordWager(50, 50), true)

  const ledger = createWagerLedger()

  const begun = beginWager(ledger, 100, 25)

  assert.equal(begun.ok, true)

  if (!begun.ok) return

  assert.equal(begun.gold, 75)
  assert.equal(begun.ledger.status, "active")
  assert.equal(begun.ledger.stakeDeducted, true)

  const duplicate = beginWager(
    begun.ledger,
    75,
    25
  )

  assert.deepEqual(duplicate, {
    ok: false,
    reason: "wager-active"
  })
})

test("victory, defeat, draw and forfeit settle correctly without duplicate payouts", () => {
  assert.deepEqual(
    WAGER_AMOUNTS.map(amount => [
      amount,
      payoutForOutcome("victory", amount),
      netGoldForOutcome("victory", amount)
    ]),
    [
      [10, 20, 10],
      [25, 50, 25],
      [50, 100, 50]
    ]
  )

  assert.equal(payoutForOutcome("draw", 25), 25)
  assert.equal(netGoldForOutcome("draw", 25), 0)
  assert.equal(payoutForOutcome("defeat", 25), 0)
  assert.equal(netGoldForOutcome("defeat", 25), -25)
  assert.equal(payoutForOutcome("forfeit", 50), 0)
  assert.equal(netGoldForOutcome("forfeit", 50), -50)

  const begun = beginWager(
    createWagerLedger(),
    100,
    25
  )

  assert.equal(begun.ok, true)

  if (!begun.ok) return

  const victory = settleWager(
    begun.ledger,
    "victory"
  )

  assert.equal(victory.payout, 50)
  assert.equal(victory.alreadySettled, false)
  assert.equal(victory.ledger.status, "settled")

  const duplicate = settleWager(
    victory.ledger,
    "victory"
  )

  assert.equal(duplicate.payout, 0)
  assert.equal(duplicate.alreadySettled, true)
})

test("eight scoring lines are defined exactly once", () => {
  assert.equal(SCORING_LINES.length, 8)
  assert.equal(
    new Set(
      SCORING_LINES.map(line => line.id)
    ).size,
    8
  )

  const positions = SCORING_LINES.map(
    line => [...line.positions].sort().join(",")
  )

  assert.equal(new Set(positions).size, 8)
})
