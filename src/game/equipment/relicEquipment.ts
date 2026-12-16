import type { Unit } from "../../battle/models/unit"
import {
  RelicRegistry,
  isRelicId,
  type Relic,
  type RelicId
} from "../data/RelicRegistry"

export type RelicStatBonuses = {
  attack: number
  defense: number
  speed: number
  regeneration: number
}

export type RelicEffectiveStats = {
  attack: number
  defense: number
  speed: number
  regeneration: number
}

export type RelicEquipReason =
  | "unknown-relic"
  | "not-owned"
  | "hero-missing"
  | "already-equipped"
  | "equipped-elsewhere"
  | "not-equipped"

export type RelicEquipEvaluation =
  | { allowed: true }
  | {
      allowed: false
      reason: RelicEquipReason
      message: string
    }

export function getEquippedRelicIds(
  unit: Unit
): RelicId[] {
  return (unit.equippedRelics ?? []).filter(
    isRelicId
  )
}

export function getRelicStatBonuses(
  relicIds: Iterable<RelicId>
): RelicStatBonuses {
  const bonuses: RelicStatBonuses = {
    attack: 0,
    defense: 0,
    speed: 0,
    regeneration: 0
  }

  for (const relicId of relicIds) {
    const stats =
      RelicRegistry[relicId].stats

    bonuses.attack += stats.attack ?? 0
    bonuses.defense += stats.defense ?? 0
    bonuses.speed += stats.speed ?? 0
    bonuses.regeneration +=
      stats.regeneration ?? 0
  }

  return bonuses
}

export function getEquippedRelicBonuses(
  unit: Unit
): RelicStatBonuses {
  return getRelicStatBonuses(
    getEquippedRelicIds(unit)
  )
}

export function getEffectiveRelicStats(
  unit: Unit
): RelicEffectiveStats {
  const bonuses =
    getEquippedRelicBonuses(unit)

  return {
    attack: unit.attack + bonuses.attack,
    defense:
      unit.defense + bonuses.defense,
    speed: unit.speed + bonuses.speed,
    regeneration: bonuses.regeneration
  }
}

export function applyEquippedRelicBonuses(
  unit: Unit
): void {
  const bonuses =
    getEquippedRelicBonuses(unit)

  unit.attack += bonuses.attack
  unit.defense += bonuses.defense
  unit.speed += bonuses.speed
}

export function equipRelicOnUnit(
  unit: Unit,
  relicId: RelicId
): Unit {
  const equipped =
    getEquippedRelicIds(unit)

  if (equipped.includes(relicId)) {
    return structuredClone(unit)
  }

  return {
    ...structuredClone(unit),
    equippedRelics: [
      ...equipped,
      relicId
    ]
  }
}

export function unequipRelicFromUnit(
  unit: Unit,
  relicId: RelicId
): Unit {
  return {
    ...structuredClone(unit),
    equippedRelics:
      getEquippedRelicIds(unit).filter(
        id => id !== relicId
      )
  }
}

export function findRelicHolder(
  heroes: readonly Unit[],
  relicId: RelicId
): Unit | undefined {
  return heroes.find(hero =>
    getEquippedRelicIds(hero).includes(
      relicId
    )
  )
}

export function evaluateRelicEquip(params: {
  unit: Unit
  relicId: string
  owned: number
  heroes: readonly Unit[]
}): RelicEquipEvaluation {
  const {
    unit,
    relicId,
    owned,
    heroes
  } = params

  if (!isRelicId(relicId)) {
    return {
      allowed: false,
      reason: "unknown-relic",
      message: "That relic does not exist."
    }
  }

  if (owned <= 0) {
    return {
      allowed: false,
      reason: "not-owned",
      message:
        "You do not own that relic."
    }
  }

  if (
    getEquippedRelicIds(unit).includes(
      relicId
    )
  ) {
    return {
      allowed: false,
      reason: "already-equipped",
      message: `${unit.name} already has that relic equipped.`
    }
  }

  const holder = findRelicHolder(
    heroes,
    relicId
  )

  if (holder && holder.id !== unit.id) {
    return {
      allowed: false,
      reason: "equipped-elsewhere",
      message: `${
        RelicRegistry[relicId].name
      } is already equipped by ${
        holder.name
      }.`
    }
  }

  return { allowed: true }
}

export function describeRelicStats(
  relic: Relic
): string {
  const parts: string[] = []

  if (relic.stats.attack) {
    parts.push(
      `ATK +${relic.stats.attack}`
    )
  }

  if (relic.stats.defense) {
    parts.push(
      `DEF +${relic.stats.defense}`
    )
  }

  if (relic.stats.speed) {
    parts.push(
      `SPD +${relic.stats.speed}`
    )
  }

  if (relic.stats.regeneration) {
    parts.push(
      `REGEN +${relic.stats.regeneration}`
    )
  }

  if (relic.stats.mystery) {
    parts.push(
      `Mystery: ${relic.stats.mystery}`
    )
  }

  return parts.join(" · ")
}
