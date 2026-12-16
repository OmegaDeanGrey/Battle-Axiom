import type { Unit } from "./unit"
import { fullyRestoreAp } from "./ap"

export function restUnitAtInn(
  unit: Unit
): Unit {
  return {
    ...unit,
    hp: unit.maxHp,
    ap: fullyRestoreAp(unit.maxAp ?? 0),
    statuses: []
  }
}

export function restPartyAtInn(
  units: readonly Unit[]
): Unit[] {
  return units.map(restUnitAtInn)
}
