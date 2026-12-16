// enemies/goblin.ts

import type { Unit }
from "../../models/unit"

import { BasicAttack }
from "../../abilities/basicAttack"

export function createGoblin(): Unit {
  return {
    id: crypto.randomUUID(),

    name: "Goblin",
    heroClass: "Goblin",
    hp: 40,
    maxHp: 40,

    attack: 15,
    defense: 15,
    critChance: 0.10,
    critMultiplier: 2,
    damageVariance: 0.10,
    speed: 20,

    ap: 99,
    maxAp: 99,
    timeline: 0,

    level: 1,
    xp: 0,
    skillPoints: 0,

    abilities: [BasicAttack],

    passives: [],

    skillTree: [],

    team: "enemy",

    statuses: [],

    description:
      "A small, aggressive creature that attacks in noisy packs.",

    portrait: "goblinPortrait",

    tags: ["Goblin"]
  }
}