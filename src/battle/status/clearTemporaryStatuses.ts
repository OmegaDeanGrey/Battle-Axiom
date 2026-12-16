import type { Unit } from "../models/unit"
import { TEMPORARY_BATTLE_STATUS_IDS } from "./statusEffects"

export function clearTemporaryBattleStatuses(
  units: readonly Unit[]
): Unit[] {
  return units.map(unit => ({
    ...unit,
    statuses: (unit.statuses ?? []).filter(
      status => !TEMPORARY_BATTLE_STATUS_IDS.has(status.id)
    )
  }))
}
