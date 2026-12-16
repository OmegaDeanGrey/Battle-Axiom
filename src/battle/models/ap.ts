export const DEFAULT_MAX_AP = 20

export function normalizeAp(
  ap: number,
  maxAp: number
): { ap: number; maxAp: number } {
  const safeMax = Math.max(
    0,
    Math.floor(
      Number.isFinite(maxAp)
        ? maxAp
        : DEFAULT_MAX_AP
    )
  )

  const safeAp = Math.max(
    0,
    Math.min(
      safeMax,
      Math.floor(
        Number.isFinite(ap)
          ? ap
          : safeMax
      )
    )
  )

  return { ap: safeAp, maxAp: safeMax }
}

export function clampAp(
  ap: number,
  maxAp: number
): number {
  return normalizeAp(ap, maxAp).ap
}

export function spendAp(
  ap: number,
  maxAp: number,
  cost: number
): number {
  const normalized =
    normalizeAp(ap, maxAp)
  const safeCost = Math.max(
    0,
    Math.floor(cost)
  )

  return clampAp(
    normalized.ap - safeCost,
    normalized.maxAp
  )
}

export function restoreAp(
  ap: number,
  maxAp: number,
  amount: number
): number {
  const normalized =
    normalizeAp(ap, maxAp)
  const safeAmount = Math.max(
    0,
    Math.floor(
      Number.isFinite(amount) ? amount : 0
    )
  )

  return clampAp(
    normalized.ap + safeAmount,
    normalized.maxAp
  )
}

export function fullyRestoreAp(
  maxAp: number
): number {
  return normalizeAp(maxAp, maxAp).ap
}
