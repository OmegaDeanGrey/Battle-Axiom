import type { Unit } from "../../battle/models/unit"
import {
  applyHealing,
  clampUnitHp
} from "../../battle/models/hp"
import { restoreAp } from "../../battle/models/ap"
import {
  hasReviveEffect,
  isValidRevivePercent,
  reviveUnit
} from "../../battle/effects/reviveUnit"

import {
  isBattleConsumable,
  isItemId,
  ItemRegistry,
  type ItemDefinition,
  type ItemId
} from "../data/ItemRegistry"
import {
  isRelicId
} from "../data/RelicRegistry"
import {
  isKeyItemId
} from "../data/KeyItemRegistry"

export type FieldItemInventory = Readonly<
  Partial<Record<string, number>>
>

export type FieldItemState = {
  party: Unit[]
  recruitedHeroes: Unit[]
  inventory: FieldItemInventory
}

export type FieldItemUseReason =
  | "unknown-item"
  | "not-usable"
  | "unavailable"
  | "invalid-target"
  | "no-effect"
  | "busy"

export type FieldTargetReason =
  | "not-in-party"
  | "unsupported-item"
  | "defeated"
  | "living"
  | "full-hp"
  | "full-ap"
  | "status-missing"

export type FieldTargetEligibility =
  | { eligible: true }
  | {
      eligible: false
      reason: FieldTargetReason
    }

export type FieldItemUseResult =
  | {
      ok: true
      itemId: ItemId
      targetId: string
      message: string
      state: FieldItemState
    }
  | {
      ok: false
      reason: FieldItemUseReason
      message: string
    }

export type FieldItemUseGate = {
  busy: boolean
}

export function isFieldUsableDefinition(
  item: ItemDefinition
): boolean {
  const combat =
    item.combat

  if (!combat || item.combatOnly) {
    return false
  }

  return (
    combat.effects.length > 0 &&
    combat.effects.every(
      effect =>
        effect.type === "heal" ||
        effect.type === "restoreAp" ||
        effect.type === "removeStatus" ||
        (
          effect.type === "revive" &&
          isValidRevivePercent(
            effect.hpPercent
          )
        )
    )
  )
}

export function isFieldUsableItem(
  itemId: string
): itemId is ItemId {
  if (!isBattleConsumable(itemId)) {
    return false
  }

  return isFieldUsableDefinition(
    ItemRegistry[itemId]
  )
}

export function getFieldTargetEligibility(
  hero: Unit | undefined,
  itemId: string
): FieldTargetEligibility {
  if (!hero || hero.team !== "player") {
    return {
      eligible: false,
      reason: "not-in-party"
    }
  }

  if (!isFieldUsableItem(itemId)) {
    return {
      eligible: false,
      reason: "unsupported-item"
    }
  }

  const definition =
    ItemRegistry[itemId].combat

  if (!definition) {
    return {
      eligible: false,
      reason: "unsupported-item"
    }
  }

  const hasRevive =
    hasReviveEffect(definition.effects)

  if (hasRevive) {
    if (hero.hp > 0) {
      return {
        eligible: false,
        reason: "living"
      }
    }

    if (hero.maxHp <= 0) {
      return {
        eligible: false,
        reason: "unsupported-item"
      }
    }
  } else if (hero.hp <= 0) {
    return {
      eligible: false,
      reason: "defeated"
    }
  }

  if (
    definition.requiresStatusId &&
    !hero.statuses.some(
      status =>
        status.id ===
        definition.requiresStatusId
    )
  ) {
    return {
      eligible: false,
      reason: "status-missing"
    }
  }

  const canApply =
    definition.effects.some(
      effect => {
        if (effect.type === "heal") {
          return hero.hp < hero.maxHp
        }

        if (effect.type === "restoreAp") {
          return (
            (hero.ap ?? 0) <
            (hero.maxAp ?? 0)
          )
        }

        if (
          effect.type ===
          "removeStatus"
        ) {
          return hero.statuses.some(
            status =>
              status.id ===
              effect.statusId
          )
        }

        if (effect.type === "revive") {
          return (
            hero.hp <= 0 &&
            hero.maxHp > 0 &&
            isValidRevivePercent(
              effect.hpPercent
            )
          )
        }

        return false
      }
    )

  if (!canApply) {
    const reason: FieldTargetReason =
      hasRevive
        ? "unsupported-item"
        : definition.effects.some(
            effect =>
              effect.type === "restoreAp"
          ) &&
          !definition.effects.some(
            effect =>
              effect.type === "heal"
          )
          ? "full-ap"
          : definition.effects.some(
              effect =>
                effect.type === "heal"
            )
            ? "full-hp"
            : "status-missing"

    return {
      eligible: false,
      reason
    }
  }

  return { eligible: true }
}

export function fieldTargetReasonText(
  reason: FieldTargetReason
): string {
  if (reason === "defeated") {
    return "Defeated heroes cannot use items"
  }

  if (reason === "living") {
    return "Only defeated heroes can be revived"
  }

  if (reason === "full-hp") {
    return "HP is already full"
  }

  if (reason === "full-ap") {
    return "AP is already full"
  }

  if (reason === "status-missing") {
    return "Required status is not active"
  }

  if (reason === "unsupported-item") {
    return "Item cannot be used outside combat"
  }

  return "Not in the active party"
}

function failure(
  reason: FieldItemUseReason,
  message: string
): FieldItemUseResult {
  return {
    ok: false,
    reason,
    message
  }
}

export function applyFieldItemUse(
  state: FieldItemState,
  heroId: string,
  itemId: string
): FieldItemUseResult {
  if (!isItemId(itemId)) {
    if (isRelicId(itemId)) {
      return failure(
        "not-usable",
        "Relics cannot be consumed."
      )
    }
    if (isKeyItemId(itemId)) {
      return failure(
        "not-usable",
        "Key items cannot be used."
      )
    }
    return failure(
      "unknown-item",
      "That item does not exist."
    )
  }

  if (!isFieldUsableItem(itemId)) {
    return failure(
      "not-usable",
      "That item cannot be used outside combat."
    )
  }

  const item =
    ItemRegistry[itemId]

  const owned =
    state.inventory[itemId] ?? 0

  if (owned <= 0) {
    return failure(
      "unavailable",
      `No ${item.name} available.`
    )
  }

  const hero =
    state.party.find(
      unit => unit.id === heroId
    )

  if (!hero) {
    return failure(
      "invalid-target",
      "Choose a hero in the active party."
    )
  }

  const eligibility =
    getFieldTargetEligibility(
      hero,
      itemId
    )

  if (!eligibility.eligible) {
    return failure(
      "invalid-target",
      `${hero.name}: ${fieldTargetReasonText(
        eligibility.reason
      )}.`
    )
  }

  const updated =
    structuredClone(hero)

  const applied: string[] = []

  for (const effect of
    ItemRegistry[itemId].combat?.effects ??
    []) {
    if (effect.type === "heal") {
      if (updated.hp <= 0) continue

      const before =
        updated.hp

      applyHealing(
        updated,
        effect.amount
      )

      if (updated.hp > before) {
        applied.push(
          `${hero.name} recovered ${
            updated.hp - before
          } HP`
        )
      }
    } else if (
      effect.type === "restoreAp"
    ) {
      if (updated.hp <= 0) continue

      const before = updated.ap ?? 0
      const next = restoreAp(
        before,
        updated.maxAp ?? 0,
        effect.amount
      )

      if (next > before) {
        updated.ap = next
        applied.push(
          `${hero.name} recovered ${
            next - before
          } AP`
        )
      }
    } else if (
      effect.type ===
      "removeStatus"
    ) {
      const status =
        updated.statuses.find(
          entry =>
            entry.id ===
            effect.statusId
        )

      if (status) {
        updated.statuses =
          updated.statuses.filter(
            entry =>
              entry.id !==
              effect.statusId
          )

        applied.push(
          `${hero.name} is no longer affected by ${status.name}`
        )
      }
    } else if (effect.type === "revive") {
      const amount = reviveUnit(
        updated,
        effect.hpPercent
      )

      if (amount > 0) {
        applied.push(
          `${hero.name} is revived with ${amount} HP`
        )
      }
    }
  }

  if (applied.length === 0) {
    return failure(
      "no-effect",
      `${item.name} had no effect.`
    )
  }

  clampUnitHp(updated)

  const inventory = {
    ...state.inventory
  }

  const remaining =
    owned - 1

  if (remaining <= 0) {
    delete inventory[itemId]
  } else {
    inventory[itemId] =
      remaining
  }

  const syncHero = (unit: Unit) =>
    unit.id === heroId
      ? structuredClone(updated)
      : unit

  return {
    ok: true,
    itemId,
    targetId: heroId,
    message: `${item.name}: ${applied.join(" · ")}`,
    state: {
      party:
        state.party.map(syncHero),
      recruitedHeroes:
        state.recruitedHeroes.map(
          syncHero
        ),
      inventory
    }
  }
}

export function beginFieldItemUse(
  gate: FieldItemUseGate
): boolean {
  if (gate.busy) {
    return false
  }

  gate.busy = true
  return true
}

export function endFieldItemUse(
  gate: FieldItemUseGate
): void {
  gate.busy = false
}
