import type { Unit } from "../models/unit"

export type EffectiveStats = {
  attack: number
  defense: number
  speed: number
}

function statFloor(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.max(0, Math.floor(value))
}

export function getEffectiveStats(
  unit: Unit
): EffectiveStats {
  let attackPercent = 0
  let defensePercent = 0
  let speedPercent = 0

  for (const status of unit.statuses ?? []) {
    const m = status.modifiers
    if (!m) continue
    attackPercent += m.attackPercent ?? 0
    defensePercent += m.defensePercent ?? 0
    speedPercent += m.speedPercent ?? 0
  }

  return {
    attack: statFloor(unit.attack * (1 + attackPercent)),
    defense: statFloor(unit.defense * (1 + defensePercent)),
    speed: statFloor(unit.speed * (1 + speedPercent))
  }
}
