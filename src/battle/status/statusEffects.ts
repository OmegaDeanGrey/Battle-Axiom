import type { StatusEffect } from "../models/statusEffect"
import { Poison } from "./poison"

export { Poison }

export function makeStatus(
  status: StatusEffect,
  options: { skipNextTurnDecrement?: boolean } = {}
): StatusEffect {
  return {
    ...status,
    modifiers: status.modifiers
      ? { ...status.modifiers }
      : undefined,
    onTurnStart: status.onTurnStart
      ? { ...status.onTurnStart }
      : undefined,
    skipNextTurnDecrement:
      options.skipNextTurnDecrement ??
      status.skipNextTurnDecrement
  }
}

export const StrengthenedShield: StatusEffect = {
  id: "strengthened_shield",
  name: "Strengthened Shield",
  duration: 3,
  modifiers: { defensePercent: 0.3 }
}

export const RaisedAttack: StatusEffect = {
  id: "raised_attack",
  name: "Raised Attack",
  duration: 3,
  modifiers: { attackPercent: 0.25 }
}

export const Celerity: StatusEffect = {
  id: "celerity",
  name: "Celerity",
  duration: 3,
  modifiers: { speedPercent: 0.25 }
}

export const Cursed: StatusEffect = {
  id: "cursed",
  name: "Cursed",
  duration: 3,
  modifiers: { defensePercent: -0.25 }
}

export const Blindness: StatusEffect = {
  id: "blindness",
  name: "Blindness",
  duration: 3,
  modifiers: { attackPercent: -0.25 }
}

export const TEMPORARY_BATTLE_STATUS_IDS = new Set([
  StrengthenedShield.id,
  RaisedAttack.id,
  Celerity.id,
  Cursed.id,
  Blindness.id
])
