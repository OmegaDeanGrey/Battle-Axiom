import type { Ability } from "../models/ability"
import { ItemRegistry } from "../../game/data/ItemRegistry"
import { BasicAttack } from "./basicAttack"
import { Claw } from "./claw"
import { Poison } from "../status/poison"
import {
  Blindness,
  Celerity,
  Cursed,
  RaisedAttack,
  StrengthenedShield
} from "../status/statusEffects"

const HI_POTION_HEAL = ItemRegistry.hiPotion.combat?.effects.find(
  (e): e is { type: "heal"; amount: number } => e.type === "heal"
)?.amount ?? 150

// Basic Attack base is amount 15, multiplier 1 (see basicAttack.ts).
const BASIC_ATTACK_AMOUNT = 15

export const StrengthenShield: Ability = {
  id: "strengthen_shield",
  name: "Strengthen Shield",
  apCost: 4,
  target: "self",
  effects: [{ type: "applyStatus", status: StrengthenedShield }]
}

export const Heal: Ability = {
  id: "heal",
  name: "Heal",
  apCost: 8,
  target: "ally",
  effects: [{ type: "heal", amount: HI_POTION_HEAL }]
}

export const PoisonStab: Ability = {
  id: "poison_stab",
  name: "Poison Stab",
  apCost: 5,
  target: "enemy",
  effects: [
    {
      type: "damage",
      amount: BASIC_ATTACK_AMOUNT,
      multiplier: 0.85,
      onHitStatus: Poison
    }
  ]
}

export const StartingClaw: Ability = {
  ...Claw
}

export const RaiseAttack: Ability = {
  id: "raise_attack",
  name: "Raise Attack",
  apCost: 5,
  target: "ally",
  effects: [{ type: "applyStatus", status: RaisedAttack }]
}

export const CelerityAbility: Ability = {
  id: "celerity",
  name: "Celerity",
  apCost: 5,
  target: "enemy",
  effects: [
    {
      type: "damage",
      amount: BASIC_ATTACK_AMOUNT,
      multiplier: 0.8,
      onHitSelfStatus: Celerity
    }
  ]
}

export const MagicBolt: Ability = {
  id: "magic_bolt",
  name: "Magic Bolt",
  apCost: 5,
  target: "enemy",
  accuracy: 0.8,
  effects: [{ type: "damage", amount: BASIC_ATTACK_AMOUNT, multiplier: 1.5 }]
}

export const Curse: Ability = {
  id: "curse",
  name: "Curse",
  apCost: 5,
  target: "enemy",
  effects: [{ type: "applyStatus", status: Cursed }]
}

export const Raven: Ability = {
  id: "raven",
  name: "Raven",
  apCost: 4,
  target: "enemy",
  effects: [
    {
      type: "damage",
      amount: BASIC_ATTACK_AMOUNT,
      multiplier: 0.8,
      onHitStatus: Blindness,
      onHitStatusChance: 0.5
    }
  ]
}

export const STARTING_ABILITY_BY_CLASS: Record<string, Ability> = {
  Knight: StrengthenShield,
  Priest: Heal,
  Rogue: PoisonStab,
  "Baby Dragon": StartingClaw,
  Fairy: RaiseAttack,
  "Elven Ranger": CelerityAbility,
  Mage: MagicBolt,
  Witch: Curse,
  Summoner: Raven
}

export function getStartingAbilityForClass(heroClass: string): Ability | undefined {
  const a = STARTING_ABILITY_BY_CLASS[heroClass]
  return a ? structuredClone(a) : undefined
}

export function ensureBasicAttack(abilities: Ability[]): Ability[] {
  const has = abilities.some(a => a.id === BasicAttack.id)
  return has ? abilities : [structuredClone(BasicAttack), ...abilities]
}
