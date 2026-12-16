import type { Unit } from "../models/unit"
import { BasicAttack } from "./basicAttack"
import { getStartingAbilityForClass } from "./startingAbilities"
import { getNextAbilityId } from "../skills/skillTreeHelpers"
import { AbilityRegistry } from "./abilityRegistry"

const START_NODE_BY_CLASS: Record<string, string> = {
  Knight: "strengthen_shield",
  Priest: "heal",
  Rogue: "venom_edge",
  "Baby Dragon": "talons",
  Fairy: "raise_attack",
  "Elven Ranger": "celerity",
  Mage: "magic_bolt",
  Witch: "curse",
  Summoner: "raven"
}

export function initializeStartingLoadout(
  unit: Unit
): Unit {
  if (!unit.abilities.some(a => a.id === BasicAttack.id)) {
    unit.abilities.unshift(structuredClone(BasicAttack))
  }

  const startNodeId = START_NODE_BY_CLASS[unit.heroClass]
  const node = startNodeId
    ? unit.skillTree.find(n => n.id === startNodeId)
    : undefined

  const starting = getStartingAbilityForClass(unit.heroClass)

  if (node) {
    if (node.rank === 0) {
      node.rank = 1
      node.unlocked = true
    }

    const abilityId =
      node.effect.type === "ability"
        ? getNextAbilityId(node, 1)
        : starting?.id

    const resolved =
      (abilityId ? AbilityRegistry[abilityId] : undefined) ??
      starting

    if (resolved && !unit.abilities.some(a => a.id === resolved.id)) {
      unit.abilities.push(structuredClone(resolved))
    }
  } else if (starting && !unit.abilities.some(a => a.id === starting.id)) {
    unit.abilities.push(structuredClone(starting))
  }

  const seen = new Set<string>()
  unit.abilities = unit.abilities.filter(a => {
    if (seen.has(a.id)) return false
    seen.add(a.id)
    return true
  })

  return unit
}
