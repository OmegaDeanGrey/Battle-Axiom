import type { BattleState } from "./battleEngine"
import type { Action } from "../models/action"
import { resolveEffect } from "../effects/resolveEffect"
import { recordCombatEvent } from "../events/combatEvents"
import {
  getItemEffectKinds,
  isBattleConsumable,
  ItemRegistry
} from "../../game/data/ItemRegistry"
import {
  getValidItemTargetIds
} from "./itemTargets"
import { hasReviveEffect } from "../effects/reviveUnit"
import { getAbilityApCost } from "../abilities/abilityRegistry"
import { spendAp } from "../models/ap"

export function canResolveAction(
  state: BattleState,
  actorId: string,
  action: Action
): boolean {
  const actor = state.units.find(u => u.id === actorId)
  if (!actor || actor.hp <= 0) return false

  switch (action.type) {
  case "ability": {
    const target = state.units.find(
      u => u.id === action.targetId
    )

    if (!target) return false

    const ability = actor.abilities.find(
      a => a.id === action.abilityId
    )

    if (!ability) return false

    const apCost = getAbilityApCost(ability)

    if ((actor.ap ?? 0) < apCost) {
      return false
    }

    const hasRevive =
      hasReviveEffect(ability.effects)

    const isSupport =
      hasRevive ||
      ability.effects.some(
        effect =>
          effect.type === "heal" ||
          effect.type === "applyStatus" ||
          effect.type === "removeStatus"
      )

    const targetMode = ability.target ??
      (hasRevive ? "ally" : isSupport ? "ally" : "enemy")

    if (targetMode === "self") {
      if (target.id !== actor.id) return false
      if (actor.hp <= 0) return false
      return true
    }

    if (hasRevive) {
      if (
        target.team !== actor.team ||
        target.hp > 0
      ) {
        return false
      }
    } else {
      if (target.hp <= 0) return false

      if (targetMode === "ally") {
        if (target.team !== actor.team) return false
      } else {
        if (target.team === actor.team) return false
      }
    }

    return true
  }

  case "item": {
    if (
      !isBattleConsumable(action.itemId)
    ) {
      return false
    }

    const validTargetIds =
      getValidItemTargetIds(
        state.units,
        actor,
        action.itemId
      )

    return validTargetIds.includes(
      action.targetId
    )
  }

  case "wait":
    return true
  }
}

export function resolveAction(
  state: BattleState,
  actorId: string,
  action: Action
): boolean {
  if (!canResolveAction(state, actorId, action)) {
    return false
  }

  const actor = state.units.find(u => u.id === actorId)
  if (!actor || actor.hp <= 0) return false

  switch (action.type) {
  case "wait":
    state.log.push(`${actor.name} waits`)
    return true

  case "ability": {
  const target = state.units.find(
    u => u.id === action.targetId
  )

  if (!target) return false

  const ability = actor.abilities.find(
  a => a.id === action.abilityId
)

if (!ability) return false

  const apCost = getAbilityApCost(ability)

  actor.ap = spendAp(
    actor.ap ?? 0,
    actor.maxAp ?? 0,
    apCost
  )

  state.log.push(
    `${actor.name} uses ${ability.name}`
  )

  recordCombatEvent(state, {
    type: "ability-used",
    actorId: actor.id,
    abilityId: ability.id,
    abilityName: ability.name,
    targetId: target.id,
    effectKinds: ability.effects.map(
      effect => effect.type
    )
  })

  const accuracy = ability.accuracy ?? 1
  const missed =
    accuracy < 1 && Math.random() > accuracy

  if (missed) {
    state.log.push(
      `${actor.name}'s ${ability.name} misses ${target.name}`
    )
    recordCombatEvent(state, {
      type: "miss",
      actorId: actor.id,
      targetId: target.id,
      abilityId: ability.id,
      abilityName: ability.name
    })
    return true
  }

  for (const effect of ability.effects) {
    resolveEffect(
      state,
      actor,
      target,
      effect
    )
  }

  return true
  }

  case "item": {
    if (
      !isBattleConsumable(action.itemId)
    ) {
      return false
    }

    const validTargetIds =
      getValidItemTargetIds(
        state.units,
        actor,
        action.itemId
      )

    if (
      !validTargetIds.includes(
        action.targetId
      )
    ) {
      return false
    }

    const target = state.units.find(
      unit => unit.id === action.targetId
    )

    if (!target) return false

    const item =
      ItemRegistry[action.itemId]

    state.log.push(
      `${actor.name} uses ${
        item.name
      } on ${target.name}`
    )

    recordCombatEvent(state, {
      type: "item-used",
      actorId: actor.id,
      itemId: item.id,
      itemName: item.name,
      targetId: target.id,
      effectKinds:
        getItemEffectKinds(
          action.itemId
        )
    })

    for (const effect of
      item.combat?.effects ?? []) {
      resolveEffect(
        state,
        actor,
        target,
        effect
      )
    }

    return true
  }
  }

  return false
}