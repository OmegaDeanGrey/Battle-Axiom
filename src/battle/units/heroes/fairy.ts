import type { Unit } from "../../models/unit"
import { createSkillTree } from "../../skills/createSkillTree"
import { BasicAttack } from "../../abilities/basicAttack"
import { RaiseAttack } from "../../abilities/startingAbilities"
import { initializeStartingLoadout } from "../../abilities/initializeStartingLoadout"

export function createFairy(): Unit {
  const unit: Unit = {
    id: crypto.randomUUID(),
    name: "Fairy",
    heroClass: "Fairy",
    hp: 70,
    maxHp: 70,
    attack: 10,
    defense: 25,
    critChance: 0.1,
    critMultiplier: 2,
    damageVariance: 0.15,
    speed: 25,
    ap: 35,
    maxAp: 35,
    timeline: 0,
    level: 1,
    xp: 0,
    skillPoints: 0,
    abilities: [BasicAttack, RaiseAttack],
    passives: [],
    skillTree: createSkillTree("Fairy"),
    team: "player",
    statuses: [],
    description: "A magical being connected to the forces of nature and restoration. Fairies combine healing, growth, and mystical power, with their evolution shaped by the balance between nurturing life and wielding magic.",
    portrait: "/FairyImage.png",
    tags: ["Nature", "Buff", "Flying"]
  }
  return initializeStartingLoadout(unit)
}
