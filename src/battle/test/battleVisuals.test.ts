import test from "node:test"
import assert from "node:assert/strict"

import type { Unit } from "../models/unit"
import { BasicAttack } from "../abilities/basicAttack"
import {
  CHARACTER_VISUALS,
  PLACEHOLDER_CHARACTER,
  getCharacterVisual,
  resolveBattlePose
} from "../visuals/battleVisualAssets"

function createUnit(
  overrides: Partial<Unit> = {}
): Unit {
  return {
    id: "hero-1",
    name: "Knight",
    heroClass: "Knight",
    team: "player",
    hp: 100,
    maxHp: 100,
    attack: 10,
    defense: 5,
    critChance: 0,
    critMultiplier: 1.5,
    damageVariance: 0,
    speed: 10,
    ap: 99,
    maxAp: 99,
    timeline: 0,
    level: 1,
    xp: 0,
    skillPoints: 0,
    skillTree: [],
    abilities: [BasicAttack],
    statuses: [],
    passives: [],
    description: "",
    portrait: "",
    tags: [],
    ...overrides
  }
}

test("getCharacterVisual falls back pose -> idle -> placeholder", () => {
  const unit = createUnit({
    id: "knight",
    name: "Knight",
    heroClass: "Knight",
    team: "player"
  })

  const missingPose = getCharacterVisual(
    unit,
    "victory"
  )

  assert.equal(
    missingPose.src,
    CHARACTER_VISUALS.knight.poses?.idle
  )

  const unknown = getCharacterVisual(
    createUnit({
      id: "unknown",
      name: "Unknown",
      heroClass: "Unknown",
      team: "player"
    }),
    "attack"
  )

  assert.equal(unknown.src, PLACEHOLDER_CHARACTER)
})

test("native facing defaults preserve current hero/enemy mirroring", () => {
  const hero = getCharacterVisual(
    createUnit({
      id: "knight",
      name: "Knight",
      heroClass: "Knight",
      team: "player"
    }),
    "idle"
  )
  const enemy = getCharacterVisual(
    createUnit({
      id: "goblin",
      name: "Goblin",
      heroClass: "Goblin",
      team: "enemy"
    }),
    "idle"
  )

  assert.equal(hero.facing, "left")
  assert.equal(hero.mirror, true)
  assert.equal(enemy.facing, "right")
  assert.equal(enemy.mirror, false)
})

test("per-pose native facing override controls mirroring", () => {
  const original = CHARACTER_VISUALS.knight
  CHARACTER_VISUALS.knight = {
    ...original,
    poseFacing: {
      ...(original.poseFacing ?? {}),
      attack: "left"
    }
  }

  try {
    const attack = getCharacterVisual(
      createUnit({
        id: "knight",
        name: "Knight",
        heroClass: "Knight",
        team: "player"
      }),
      "attack"
    )
    const idle = getCharacterVisual(
      createUnit({
        id: "knight",
        name: "Knight",
        heroClass: "Knight",
        team: "player"
      }),
      "idle"
    )

    assert.equal(attack.mirror, false)
    assert.equal(idle.mirror, true)
  } finally {
    CHARACTER_VISUALS.knight = original
  }
})

test("requested pose fallback to idle uses idle native-facing config", () => {
  const original = CHARACTER_VISUALS.knight
  CHARACTER_VISUALS.knight = {
    ...original,
    poseFacing: {
      idle: "left",
      victory: "right"
    }
  }

  try {
    const visual = getCharacterVisual(
      createUnit({
        id: "knight",
        name: "Knight",
        heroClass: "Knight",
        team: "player"
      }),
      "victory"
    )

    assert.equal(
      visual.src,
      CHARACTER_VISUALS.knight.poses?.idle
    )
    assert.equal(visual.mirror, false)
  } finally {
    CHARACTER_VISUALS.knight = original
  }
})

test("character-level nativeFacing sets default pose orientation", () => {
  const original = CHARACTER_VISUALS.knight
  CHARACTER_VISUALS.knight = {
    ...original,
    nativeFacing: "left"
  }

  try {
    const visual = getCharacterVisual(
      createUnit({
        id: "knight",
        name: "Knight",
        heroClass: "Knight",
        team: "player"
      }),
      "idle"
    )

    assert.equal(visual.mirror, false)
  } finally {
    CHARACTER_VISUALS.knight = original
  }
})

test("pose selection keeps idle during active turn but switches only for action playback", () => {
  assert.equal(
    resolveBattlePose({
      isDefeated: false,
      isVictorious: false,
      isReacting: false,
      isActing: false,
      actionKind: null
    }),
    "idle"
  )

  assert.equal(
    resolveBattlePose({
      isDefeated: false,
      isVictorious: false,
      isReacting: false,
      isActing: true,
      actionKind: null
    }),
    "idle"
  )

  assert.equal(
    resolveBattlePose({
      isDefeated: false,
      isVictorious: false,
      isReacting: false,
      isActing: true,
      actionKind: "physical"
    }),
    "attack"
  )

  assert.equal(
    resolveBattlePose({
      isDefeated: false,
      isVictorious: false,
      isReacting: false,
      isActing: true,
      actionKind: "magic"
    }),
    "casting"
  )

  assert.equal(
    resolveBattlePose({
      isDefeated: false,
      isVictorious: false,
      isReacting: false,
      isActing: true,
      actionKind: "support"
    }),
    "casting"
  )
})
