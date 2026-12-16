import type { Ability } from "../models/ability"
import { BasicAttack } from "./basicAttack"
import { PoisonStrike } from "./poisonStrike"
import { Claw } from "./claw"
import { ClassAbilities } from "./classAbilities"
import {
  CelerityAbility,
  Curse,
  Heal,
  MagicBolt,
  PoisonStab,
  RaiseAttack,
  Raven,
  StrengthenShield
} from "./startingAbilities"

export const AbilityRegistry: Record<string, Ability> = {
  basic_attack: BasicAttack,

  poison_strike: PoisonStrike,
  poison_stab: PoisonStab,

  claw: Claw,

  strengthen_shield: StrengthenShield,
  heal: Heal,
  raise_attack: RaiseAttack,
  celerity: CelerityAbility,
  magic_bolt: MagicBolt,
  curse: Curse,
  raven: Raven,

  ...ClassAbilities
}

export function getAbilityApCost(
  ability: Pick<Ability, "apCost">
): number {
  const cost = ability.apCost ?? 0

  if (!Number.isFinite(cost)) return 0

  return Math.max(0, Math.floor(cost))
}