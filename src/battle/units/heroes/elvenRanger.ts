import type { Unit } from "../../models/unit"
import { createSkillTree } from "../../skills/createSkillTree"
import { BasicAttack } from "../../abilities/basicAttack"
import { CelerityAbility } from "../../abilities/startingAbilities"
import { initializeStartingLoadout } from "../../abilities/initializeStartingLoadout"

export function createElvenRanger(): Unit {
  const unit: Unit = {
    id: crypto.randomUUID(),
    name: "Elven Ranger",
    heroClass: "Elven Ranger",
    hp: 70,
    maxHp: 70,
    attack: 15,
    defense: 15,
    critChance: 0.1,
    critMultiplier: 2,
    damageVariance: 0.15,
    speed: 20,
    ap: 25,
    maxAp: 25,
    timeline: 0,
    level: 1,
    xp: 0,
    skillPoints: 0,
    abilities: [BasicAttack, CelerityAbility],
    passives: [],
    skillTree: createSkillTree("Elven Ranger"),
    team: "player",
    statuses: [],
    description: "A master of the wilds who combines unmatched precision with a deep connection to nature. Elven Rangers strike enemies from afar while adapting to the flow of battle.",
    portrait: "/ElvenRangerImage.png",
    tags: ["Nature", "Ranged"]
  }
  return initializeStartingLoadout(unit)
}
