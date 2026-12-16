import type { Unit } from "../../models/unit"
import { createSkillTree } from "../../skills/createSkillTree"
import { BasicAttack } from "../../abilities/basicAttack"
import { Heal } from "../../abilities/startingAbilities"
import { initializeStartingLoadout } from "../../abilities/initializeStartingLoadout"

export function createPriest(): Unit {
  const unit: Unit = {
    id: crypto.randomUUID(),
    name: "Priest",
    heroClass: "Priest",
    hp: 90,
    maxHp: 90,
    attack: -10,
    defense: 20,
    critChance: 0.1,
    critMultiplier: 2,
    damageVariance: 0.15,
    speed: 15,
    ap: 40,
    maxAp: 40,
    timeline: 0,
    level: 1,
    xp: 0,
    skillPoints: 0,
    abilities: [BasicAttack, Heal],
    passives: [],
    skillTree: createSkillTree("Priest"),
    team: "player",
    statuses: [],
    description: "A guardian of sacred power who protects allies through healing, restoration, and divine energy. Priests follow paths shaped by how they choose to serve and influence the world around them.",
    portrait: "/PriestImage.png",
    tags: ["Human", "Buff"]
  }
  return initializeStartingLoadout(unit)
}
