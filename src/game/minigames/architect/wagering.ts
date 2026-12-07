import type {
  MatchOutcome,
  WagerAmount
} from "./types"

export const WAGER_AMOUNTS: readonly WagerAmount[] = [
  10,
  25,
  50
]

export const WAGER_LABELS: Record<
  WagerAmount,
  string
> = {
  10: "Casual",
  25: "Competitive",
  50: "High Stakes"
}

export type WagerLedger = {
  status: "idle" | "active" | "settled"
  wager: WagerAmount | 0
  stakeDeducted: boolean
  payout: number
  outcome: MatchOutcome | null
}

export function createWagerLedger(): WagerLedger {
  return {
    status: "idle",
    wager: 0,
    stakeDeducted: false,
    payout: 0,
    outcome: null
  }
}

export function isValidWager(
  value: number
): value is WagerAmount {
  return WAGER_AMOUNTS.includes(
    value as WagerAmount
  )
}

export function canAffordWager(
  gold: number,
  wager: number
): boolean {
  return (
    gold >= wager &&
    gold > 0 &&
    isValidWager(wager)
  )
}

export function beginWager(
  ledger: WagerLedger,
  gold: number,
  wager: WagerAmount
): {
  ok: true
  ledger: WagerLedger
  gold: number
} | {
  ok: false
  reason:
    | "invalid-wager"
    | "insufficient-gold"
    | "wager-active"
} {
  if (!isValidWager(wager)) {
    return {
      ok: false,
      reason: "invalid-wager"
    }
  }

  if (ledger.status === "active") {
    return {
      ok: false,
      reason: "wager-active"
    }
  }

  if (!canAffordWager(gold, wager)) {
    return {
      ok: false,
      reason: "insufficient-gold"
    }
  }

  return {
    ok: true,
    gold: gold - wager,
    ledger: {
      status: "active",
      wager,
      stakeDeducted: true,
      payout: 0,
      outcome: null
    }
  }
}

export function payoutForOutcome(
  outcome: MatchOutcome,
  wager: WagerAmount
): number {
  switch (outcome) {
    case "victory":
      return wager * 2

    case "draw":
      return wager

    case "defeat":
    case "forfeit":
      return 0
  }
}

export function netGoldForOutcome(
  outcome: MatchOutcome,
  wager: WagerAmount
): number {
  switch (outcome) {
    case "victory":
      return wager

    case "draw":
      return 0

    case "defeat":
    case "forfeit":
      return -wager
  }
}

export function settleWager(
  ledger: WagerLedger,
  outcome: MatchOutcome
): {
  ledger: WagerLedger
  payout: number
  alreadySettled: boolean
} {
  if (
    ledger.status !== "active" ||
    ledger.wager === 0
  ) {
    return {
      ledger,
      payout: 0,
      alreadySettled: true
    }
  }

  const payout = payoutForOutcome(
    outcome,
    ledger.wager
  )

  return {
    ledger: {
      ...ledger,
      status: "settled",
      payout,
      outcome
    },
    payout,
    alreadySettled: false
  }
}
