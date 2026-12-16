import type { Unit } from "../models/unit"
import type { SkillNode, SkillNodeCategory } from "../models/skillNode"
import { getSkillNodeCategory, isSkillNodeImplemented } from "../models/skillNode"
import { AbilityRegistry } from "../abilities/abilityRegistry"

export { getSkillNodeCategory, isSkillNodeImplemented }

export function getSkillValue(
  node: SkillNode,
  rank: number
): number {

  if (node.effect.type !== "stat") {
    return 0
  }

  return (
    node.effect.value +
    (rank - 1) *
      (node.effect.perRank ?? 0)
  )
}

export type SkillAvailability = {
  available: boolean
  reason: string
  unmet: string[]
  locked: boolean
  learned: boolean
  implemented: boolean
  category: SkillNodeCategory
}

export function getSkillAvailability(
  unit: Unit,
  node: SkillNode
): SkillAvailability {

  const category = getSkillNodeCategory(node)
  const implemented = isSkillNodeImplemented(node)
  const learned = node.rank > 0
  const unmet: string[] = []

  if (!implemented) {
    unmet.push("Not implemented")
  }

  if (node.rank >= node.maxRank) {
    unmet.push("Max rank")
  }

  if (unit.level < node.minLevel) {
    unmet.push(`Requires level ${node.minLevel}`)
  }

  if (unit.skillPoints < node.cost) {
    unmet.push("Not enough skill points")
  }

  for (const requiredId of
    node.requires || []) {

    const required = unit.skillTree.find(
      n =>
        n.id === requiredId &&
        n.rank > 0
    )

    if (!required) {
      unmet.push(`Requires ${requiredId}`)
    }
  }

  const available = unmet.length === 0
  const locked = !learned && !available

  return {
    available,
    reason: unmet[0] ?? "",
    unmet,
    locked,
    learned,
    implemented,
    category
  }
}

export function getNextAbilityId(
  node: SkillNode,
  rank: number
): string {

  if (node.effect.type !== "ability") {
    return ""
  }

  const ranked =
    node.effect.rankedAbilityIds

  if (ranked && ranked[rank - 1]) {
    return ranked[rank - 1]
  }

  return node.effect.abilityId
}

export function getNodeAbilityId(
  node: SkillNode
): string | undefined {
  if (node.effect.type !== "ability") return undefined
  return node.effect.abilityId
}

export function getNodeApCost(
  node: SkillNode
): number | undefined {
  if (typeof node.apCost === "number") return node.apCost
  const abilityId = getNodeAbilityId(node)
  if (!abilityId) return undefined
  const ability = AbilityRegistry[abilityId]
  if (!ability || typeof ability.apCost !== "number") return undefined
  return ability.apCost
}

export function getAbilityNameById(
  abilityId: string
): string {
  return AbilityRegistry[abilityId]?.name ?? abilityId
}

export function describeSkillEffect(
  node: SkillNode
): string {
  if (node.effectDescription) return node.effectDescription

  if (node.effect.type === "stat") {
    const perRank =
      node.effect.perRank ?? 0

    return (
      `${node.effect.stat.toUpperCase()} +` +
      `${getSkillValue(node, 1)}` +
      (perRank > 0
        ? `  (+${perRank} per rank)`
        : "")
    )
  }

  const abilityIds =
    node.effect.rankedAbilityIds ||
    [node.effect.abilityId]

  return (
    "Ability: " +
    abilityIds
      .map(id => getAbilityNameById(id))
      .join(" → ")
  )
}
