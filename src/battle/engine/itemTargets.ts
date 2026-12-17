import type { Unit } from "../models/unit"
import {
  isBattleConsumable,
  ItemRegistry
} from "../../game/data/ItemRegistry"
import {
  hasReviveEffect,
  isValidRevivePercent
} from "../effects/reviveUnit"

export function getValidItemTargetIds(
  units: Unit[],
  actor: Unit,
  itemId: string
): string[] {
  if (
    actor.hp <= 0 ||
    actor.team !== "player" ||
    !isBattleConsumable(itemId)
  ) {
    return []
  }

  const definition =
    ItemRegistry[itemId].combat

  if (!definition) return []

  const hasRevive =
    hasReviveEffect(definition.effects)

  const eligible = units.filter(unit => {
    if (definition.targetMode === "self") {
      return unit.id === actor.id
    }

    if (definition.targetMode === "none") {
      return unit.id === actor.id
    }

    if (unit.team !== actor.team) {
      return false
    }

    if (hasRevive) {
      if (unit.hp > 0) return false
    } else if (
      unit.hp <= 0 &&
      !definition.allowDefeated
    ) {
      return false
    }

    if (
      definition.requiresStatusId &&
      !unit.statuses.some(
        status =>
          status.id ===
          definition.requiresStatusId
      )
    ) {
      return false
    }

    return definition.effects.some(
      effect => {
        if (effect.type === "heal") {
          return (
            unit.hp > 0 &&
            unit.hp < unit.maxHp
          )
        }

        if (effect.type === "restoreAp") {
          return (
            unit.hp > 0 &&
            (unit.ap ?? 0) <
              (unit.maxAp ?? 0)
          )
        }

        if (
          effect.type === "removeStatus"
        ) {
          return unit.statuses.some(
            status =>
              status.id ===
              effect.statusId
          )
        }

        if (effect.type === "revive") {
          return (
            unit.hp <= 0 &&
            unit.maxHp > 0 &&
            isValidRevivePercent(
              effect.hpPercent
            )
          )
        }

        return unit.hp > 0
      }
    )
  })

  return eligible.map(unit => unit.id)
}
