import type { UnitStatKey } from "./unit"

export type SkillEffect =
  | {
      type: "stat"
      stat: UnitStatKey
      value: number
      perRank?: number
    }
  | {
      type: "ability"
      abilityId: string
      rankedAbilityIds?: string[]
    }

export type SkillNodeCategory =
  | "starter"
  | "active"
  | "passive"
  | "enhancement"
  | "evolution"
  | "placeholder"

export type SkillNodeStatus =
  | "implemented"
  | "placeholder"

export type SkillNodePosition = {
  x: number
  y: number
}

export type SkillEvolutionMeta = {
  targetClass?: string
  label?: string
}

export type SkillNode = {
  id: string
  name: string
  description: string
  /** Human-readable effect text for UI/authoring. */
  effectDescription?: string

  cost: number
  unlocked: boolean

  rank: number
  maxRank: number
  minLevel: number
  tier: number
  branch: string

  requires?: string[]

  effect: SkillEffect

  category?: SkillNodeCategory
  implementationStatus?: SkillNodeStatus
  imagePath?: string
  position?: SkillNodePosition
  apCost?: number
  evolution?: SkillEvolutionMeta
}

export type SkillNodeTemplate =
  Omit<SkillNode, "rank" | "unlocked">

export function getSkillNodeCategory(
  node: Pick<SkillNode, "category" | "effect" | "cost" | "minLevel">
): SkillNodeCategory {
  if (node.category) return node.category
  if (node.cost === 0 && node.minLevel <= 1) return "starter"
  return node.effect.type === "ability" ? "active" : "passive"
}

export function isSkillNodeImplemented(
  node: Pick<SkillNode, "implementationStatus">
): boolean {
  return (node.implementationStatus ?? "implemented") === "implemented"
}
