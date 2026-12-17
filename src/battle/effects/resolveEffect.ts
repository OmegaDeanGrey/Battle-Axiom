import type { BattleState } from "../engine/battleEngine"
import type { AbilityEffect } from "../models/ability"
import type { StatusEffect } from "../models/statusEffect"
import type { Unit } from "../models/unit"
import {
  applyDamage,
  applyHealing
} from "../models/hp"
import { restoreAp } from "../models/ap"
import { recordCombatEvent } from "../events/combatEvents"
import { reviveUnit } from "./reviveUnit"
import { getEffectiveStats } from "../status/effectiveStats"

export function applyStatusToUnit(
  state: BattleState,
  source: Unit,
  target: Unit,
  status: StatusEffect
): boolean {
  // Duration is counted on affected-unit turn starts (processTurnStartStatuses).
  // Applying during an action does not decrement immediately in this system.
  const skipNextTurnDecrement =
    status.skipNextTurnDecrement ?? false

  const existing = target.statuses.find(
    s => s.id === status.id
  )

  if (existing) {
    existing.duration = status.duration
    existing.name = status.name
    existing.modifiers = status.modifiers
      ? { ...status.modifiers }
      : undefined
    existing.onTurnStart = status.onTurnStart
      ? { ...status.onTurnStart }
      : undefined
    existing.skipNextTurnDecrement =
      skipNextTurnDecrement

    state.log.push(
      `${target.name}'s ${status.name} is refreshed`
    )
  } else {
    target.statuses.push({
      ...status,
      modifiers: status.modifiers
        ? { ...status.modifiers }
        : undefined,
      onTurnStart: status.onTurnStart
        ? { ...status.onTurnStart }
        : undefined,
      skipNextTurnDecrement
    })

    state.log.push(
      `${target.name} gains ${status.name}`
    )
  }

  recordCombatEvent(state, {
    type: "status-applied",
    actorId: source.id,
    targetId: target.id,
    statusId: status.id,
    statusName: status.name
  })

  return true
}

export function resolveEffect(
  state: BattleState,
  source: Unit,
  target: Unit,
  effect: AbilityEffect
) {

  switch (effect.type) {

case "damage": {
  const sourceStats = getEffectiveStats(source)
  const targetStats = getEffectiveStats(target)

  const attackBonus =
    Math.floor(sourceStats.attack / 5)

  let defense = targetStats.defense

  const pierceChance = effect.pierceChance ?? 0
  const pierceDefPercent = effect.pierceDefPercent ?? 0
  const pierced =
    pierceChance > 0 &&
    Math.random() < pierceChance

  if (pierced && pierceDefPercent > 0) {
    defense = Math.floor(
      defense * (1 - pierceDefPercent)
    )
  }

  const defenseReduction =
    Math.floor(defense / 5)

  const multiplier =
    effect.multiplier ?? 1

  const variance =
    1 +
    (
      (Math.random() * 2 - 1)
      *
      source.damageVariance
    )

  let damage =
    (
      effect.amount +
      sourceStats.attack +
      attackBonus
    )
    *
    multiplier
    *
    variance

  const isCrit =
    Math.random()
    <
    source.critChance

  if (isCrit) {
    damage *= source.critMultiplier
  }

  damage -= defenseReduction

  damage = Math.max(
    1,
    Math.floor(damage)
  )

  applyDamage(target, damage)

  state.log.push(
    isCrit
      ? `${target.name} takes ${damage} CRITICAL damage!`
      : `${target.name} takes ${damage} damage`
  )

  if (pierced) {
    state.log.push(
      `${source.name} pierces ${target.name}'s defense!`
    )
  }

  recordCombatEvent(state, {
    type: "damage",
    actorId: source.id,
    targetId: target.id,
    amount: damage,
    critical: isCrit
  })

  if (effect.onHitStatus) {
    const chance = effect.onHitStatusChance ?? 1
    if (Math.random() < chance) {
      applyStatusToUnit(
        state,
        source,
        target,
        effect.onHitStatus
      )
    }
  }

  if (effect.onHitSelfStatus) {
    applyStatusToUnit(
      state,
      source,
      source,
      effect.onHitSelfStatus
    )
  }

  if (target.hp <= 0) {
    recordCombatEvent(state, {
      type: "defeat",
      unitId: target.id
    })
  }

  break
}

    case "heal": {
      if (target.hp <= 0) break

      const missing =
        target.maxHp - target.hp

      const healed =
        Math.max(
          0,
          Math.min(
            effect.amount,
            missing
          )
        )

      applyHealing(target, healed)

      state.log.push(
        `${target.name} recovers ${healed} HP`
      )

      recordCombatEvent(state, {
        type: "heal",
        actorId: source.id,
        targetId: target.id,
        amount: healed
      })

      break
    }

    case "restoreAp": {
      if (target.hp <= 0) break

      const before = target.ap ?? 0
      const next = restoreAp(
        before,
        target.maxAp ?? 0,
        effect.amount
      )

      if (next === before) break

      target.ap = next

      const restored = next - before

      state.log.push(
        `${target.name} recovers ${restored} AP`
      )

      recordCombatEvent(state, {
        type: "ap-restore",
        actorId: source.id,
        targetId: target.id,
        amount: restored
      })

      break
    }

    case "revive": {
      const amount = reviveUnit(
        target,
        effect.hpPercent
      )

      if (amount <= 0) break

      target.timeline = 0

      state.actedThisCycleIds =
        state.actedThisCycleIds.filter(
          id => id !== target.id
        )

      state.log.push(
        `${target.name} is revived with ${amount} HP`
      )

      recordCombatEvent(state, {
        type: "revive",
        actorId: source.id,
        targetId: target.id,
        amount
      })

      break
    }

    case "applyStatus": {
      applyStatusToUnit(state, source, target, effect.status)
      break
    }

    case "removeStatus": {
      const existing = target.statuses.find(
        status => status.id === effect.statusId
      )

      if (existing) {
        target.statuses =
          target.statuses.filter(
            status =>
              status.id !== effect.statusId
          )

        state.log.push(
          `${target.name} is no longer affected by ${existing.name}`
        )

        recordCombatEvent(state, {
          type: "status-removed",
          actorId: source.id,
          targetId: target.id,
          statusId: existing.id,
          statusName: existing.name
        })
      }

      break
    }
  }
}