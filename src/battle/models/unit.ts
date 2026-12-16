import type { Ability } from "./ability"
import type { SkillNode } from "./skillNode"
import type { StatusEffect } from "./statusEffect"
import type { Passive } from "./passive"
import type { HeroTag } from "../data/TagRegistry"

export type UnitStatKey =
  | "hp"
  | "maxHp"
  | "ap"
  | "maxAp"
  | "speed"
  | "attack"
  | "defense"

export type Unit = {
  id: string
  name: string

  heroClass: string

  team: "player" | "enemy"
  
  hp: number
  maxHp: number

  attack: number
  defense: number

  critChance: number
  critMultiplier: number
  damageVariance: number

  speed: number
  timeline: number

  ap: number
  maxAp: number

  level: number
  xp: number
  skillPoints: number

  skillTree: SkillNode[]

  equippedRelics?: string[]

  abilities: Ability[]
  statuses: StatusEffect[]
  passives: Passive[]

   description: string

  portrait: string

  definitionId?: string

  isPlayer?: boolean

  tags: HeroTag[]
}