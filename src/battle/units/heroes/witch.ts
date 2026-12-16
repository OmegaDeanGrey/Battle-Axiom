import type { Unit } from "../../models/unit"
import { createSkillTree } from "../../skills/createSkillTree"
import { BasicAttack } from "../../abilities/basicAttack"
import { Curse } from "../../abilities/startingAbilities"
import { initializeStartingLoadout } from "../../abilities/initializeStartingLoadout"

export function createWitch(): Unit {
  const unit: Unit = {
    id: crypto.randomUUID(),
    name: "Witch",
    heroClass: "Witch",
    hp: 70,
    maxHp: 70,
    attack: 15,
    defense: 15,
    critChance: 0.1,
    critMultiplier: 2,
    damageVariance: 0.15,
    speed: 20,
    ap: 35,
    maxAp: 35,
    timeline: 0,
    level: 1,
    xp: 0,
    skillPoints: 0,
    abilities: [BasicAttack, Curse],
    passives: [],
    skillTree: createSkillTree("Witch"),
    team: "player",
    statuses: [],
    description: "A practitioner of mysterious and unconventional magic who explores powers others fear to understand. Witches grow through knowledge of curses, spirits, and hidden forces, shaping their own approach to magic.",
    portrait: "/WitchImage.png",
    tags: ["Arcane", "Buff"]
  }
  return initializeStartingLoadout(unit)
}
