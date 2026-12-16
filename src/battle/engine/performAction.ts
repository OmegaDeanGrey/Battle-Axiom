import type { BattleState } from "./battleEngine"
import { resolveAction } from "./actionResolver"
import { endTurn } from "./battleEngine"
import type { Action } from "../models/action"
import { processTurnStartStatuses } from "../status/processStatuses"
import { checkVictory } from "./checkVictory"

export function performAction(
  state: BattleState,
  action: Action
) {
  const actorId = state.currentActorId
  if (!actorId) return state

  const actor = state.units.find(
  u => u.id === actorId
)

if (actor) {
  processTurnStartStatuses(state, actor)
  if (actor.hp <= 0) {
    checkVictory(state)
    endTurn(state)
    return state
  }
}
  // 1. resolve action effects
  const applied = resolveAction(state, actorId, action)

  if (!applied) {
    return state
  }

  checkVictory(state)
  // 2. end turn (RESET + CLEAR ACTOR)
  endTurn(state)

  return state
}