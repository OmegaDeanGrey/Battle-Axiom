import type { Action } from "../models/action"
import type { BattleState } from "./battleEngine"
import { performAction } from "./performAction"

export type PreparedBattleAction = {
  state: BattleState
  applied: boolean
  consumedItemId?: string
}

export function prepareBattleAction(
  state: BattleState,
  action: Action
): PreparedBattleAction {
  const next = structuredClone(state)

  const eventCount =
    next.combatEvents.length

  performAction(next, action)

  const events =
    next.combatEvents.slice(eventCount)

  const actionApplied =
    events.some(event => {
      if (action.type === "ability") {
        return (
          event.type === "ability-used"
        )
      }

      if (action.type === "item") {
        return event.type === "item-used"
      }

      return false
    })

  const effectApplied =
    events.some(
      event =>
        event.type === "damage" ||
        event.type === "heal" ||
        event.type === "ap-restore" ||
        event.type === "revive" ||
        event.type === "status-applied" ||
        event.type === "status-removed"
    )

  const applied =
    action.type === "wait"
      ? false
      : actionApplied &&
        (action.type === "ability" ||
          effectApplied)

  return {
    state: next,
    applied,
    consumedItemId:
      applied && action.type === "item"
        ? action.itemId
        : undefined
  }
}
