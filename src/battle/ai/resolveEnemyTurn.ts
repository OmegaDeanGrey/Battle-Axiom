import type { BattleState } from "../engine/battleEngine"
import type { Unit } from "../models/unit"

import {
  canResolveAction,
  resolveAction
} from "../engine/actionResolver"
import { endTurn } from "../engine/battleEngine"
import { checkVictory } from "../engine/checkVictory"
import { BasicAttack } from "../abilities/basicAttack"
import { processTurnStartStatuses } from "../status/processStatuses"

export function resolveEnemyTurn(
  state: BattleState,
  actor: Unit
) {
  processTurnStartStatuses(state, actor)
  if (actor.hp <= 0) {
    checkVictory(state)
    endTurn(state)
    return
  }
  const targets = state.units.filter(
    u =>
      u.team !== actor.team &&
      u.hp > 0
  )

  if (!targets.length || !actor.abilities.length) {
    endTurn(state)
    return
  }

  const target =
    targets[Math.floor(Math.random() * targets.length)]

  const affordable = actor.abilities.filter(
    ability =>
      canResolveAction(state, actor.id, {
        type: "ability",
        abilityId: ability.id,
        targetId: target.id
      })
  )

  const ability =
    affordable[
      Math.floor(Math.random() * affordable.length)
    ] ?? actor.abilities.find(a => a.id === BasicAttack.id) ?? actor.abilities[0]

  const applied = resolveAction(
    state,
    actor.id,
    {
      type: "ability",
      abilityId: ability.id,
      targetId: target.id
    }
  )

  if (!applied) {
    endTurn(state)
    return
  }

  checkVictory(state)

  endTurn(state)
}