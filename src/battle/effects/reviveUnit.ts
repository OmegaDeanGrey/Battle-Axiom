import type { AbilityEffect } from "../models/ability"
import { setUnitHp } from "../models/hp"
import type { Unit } from "../models/unit"

type ReviveEffect = Extract<
  AbilityEffect,
  { type: "revive" }
>

export function isReviveEffect(
  effect: AbilityEffect
): effect is ReviveEffect {
  return effect.type === "revive"
}

export function hasReviveEffect(
  effects: readonly AbilityEffect[]
): boolean {
  return effects.some(isReviveEffect)
}

export function isValidRevivePercent(
  hpPercent: number
): boolean {
  return (
    Number.isFinite(hpPercent) &&
    hpPercent > 0 &&
    hpPercent <= 1
  )
}

export function getReviveAmount(
  unit: Unit,
  hpPercent: number
): number {
  if (
    unit.hp > 0 ||
    unit.maxHp <= 0 ||
    !isValidRevivePercent(hpPercent)
  ) {
    return 0
  }

  return Math.min(
    unit.maxHp,
    Math.max(
      1,
      Math.floor(unit.maxHp * hpPercent)
    )
  )
}

export function reviveUnit(
  unit: Unit,
  hpPercent: number
): number {
  const amount = getReviveAmount(
    unit,
    hpPercent
  )

  if (amount > 0) {
    setUnitHp(unit, amount)
  }

  return amount
}
