import test from "node:test"
import assert from "node:assert/strict"

import type { Unit } from "../models/unit"
import { BasicAttack } from "../abilities/basicAttack"
import {
  createBattle,
  hasReadyActor,
  tickBattle
} from "../engine/battleEngine"
import { performAction } from "../engine/performAction"

function createTestUnit(
  id: string,
  name: string,
  team: Unit["team"],
  speed: number,
  hp = 1000
): Unit {
  return {
    id,
    name,
    heroClass: name,
    team,
    hp,
    maxHp: 1000,
    attack: 0,
    defense: 0,
    critChance: 0,
    critMultiplier: 1,
    damageVariance: 0,
    speed,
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
    tags: []
  }
}

test("automatic-style ticks advance gauges when no actor is ready", () => {
  const hero = createTestUnit("hero", "Hero", "player", 20)
  const enemy = createTestUnit("enemy", "Enemy", "enemy", 10)
  const battle = createBattle([hero, enemy])

  tickBattle(battle)

  assert.equal(battle.currentActorId, undefined)
  assert.equal(hero.timeline, 20)
  assert.equal(enemy.timeline, 10)
})

test("speed-based initiative is preserved by repeated ticks", () => {
  const fast = createTestUnit("fast", "Fast", "player", 60)
  const slow = createTestUnit("slow", "Slow", "enemy", 20)
  const battle = createBattle([slow, fast])

  tickBattle(battle)
  assert.equal(battle.currentActorId, undefined)
  tickBattle(battle)
  assert.equal(battle.currentActorId, "fast")
  assert.equal(battle.turnPhase, "player")
})

test("tick does not advance gauges while a player actor is ready", () => {
  const hero = createTestUnit("hero", "Hero", "player", 100)
  const enemy = createTestUnit("enemy", "Enemy", "enemy", 30)
  const battle = createBattle([hero, enemy])

  tickBattle(battle)
  assert.equal(battle.currentActorId, "hero")
  const timelines = battle.units.map(unit => [
    unit.id,
    unit.timeline
  ])

  tickBattle(battle)
  tickBattle(battle)

  assert.deepEqual(
    battle.units.map(unit => [unit.id, unit.timeline]),
    timelines
  )
  assert.equal(battle.currentActorId, "hero")
})

test("player turn remains pending until action is resolved (selection/cancel safe)", () => {
  const hero = createTestUnit("hero", "Hero", "player", 100)
  const enemy = createTestUnit("enemy", "Enemy", "enemy", 30)
  const battle = createBattle([hero, enemy])

  tickBattle(battle)
  assert.equal(battle.currentActorId, "hero")

  // Simulate selection/cancel churn by ticking while unresolved.
  for (let i = 0; i < 5; i += 1) {
    tickBattle(battle)
  }

  assert.equal(battle.currentActorId, "hero")
  assert.equal(battle.turnResolved, false)
  assert.equal(enemy.timeline, 30)
})

test("completed action resumes progression on next tick", () => {
  const hero = createTestUnit("hero", "Hero", "player", 100)
  const enemy = createTestUnit("enemy", "Enemy", "enemy", 30)
  const battle = createBattle([hero, enemy])

  tickBattle(battle)
  performAction(battle, {
    type: "ability",
    abilityId: BasicAttack.id,
    targetId: "enemy"
  })

  assert.equal(battle.currentActorId, undefined)
  assert.equal(battle.turnResolved, true)

  tickBattle(battle)

  assert.equal(hero.timeline, 100)
  assert.equal(enemy.timeline, 60)
})

test("enemy turn executes automatically and does not overlap", () => {
  const hero = createTestUnit("hero", "Hero", "player", 10)
  const enemy = createTestUnit("enemy", "Enemy", "enemy", 100)
  const battle = createBattle([hero, enemy])

  tickBattle(battle)

  assert.equal(battle.currentActorId, undefined)
  assert.equal(battle.turnResolved, true)
  assert.equal(
    battle.combatEvents.some(
      event =>
        event.type === "turn-start" &&
        event.unitId === "enemy"
    ),
    true
  )
  assert.equal(
    battle.combatEvents.some(
      event =>
        event.type === "ability-used" &&
        event.actorId === "enemy"
    ),
    true
  )
})

test("existing tie-breaking resolves simultaneous readiness by stable order", () => {
  const a = createTestUnit("a", "A", "player", 100)
  const b = createTestUnit("b", "B", "enemy", 100)
  const battle = createBattle([a, b])

  tickBattle(battle)
  assert.equal(battle.currentActorId, "a")
})

test("simultaneous readiness resolves consecutively without extra gauge accumulation", () => {
  const a = createTestUnit("a", "A", "player", 100)
  const b = createTestUnit("b", "B", "player", 100)
  const enemy = createTestUnit("enemy", "Enemy", "enemy", 10)
  const battle = createBattle([a, b, enemy])

  tickBattle(battle)
  assert.equal(battle.currentActorId, "a")

  performAction(battle, {
    type: "ability",
    abilityId: BasicAttack.id,
    targetId: "enemy"
  })
  assert.equal(battle.currentActorId, undefined)
  assert.equal(hasReadyActor(battle), true)

  tickBattle(battle)
  assert.equal(battle.currentActorId, "b")
  assert.equal(enemy.timeline, 10)
  assert.equal(a.timeline, 0)
  assert.equal(b.timeline, 100)
})

test("mixed ready actors resolve without overlapping actions", () => {
  const hero = createTestUnit("hero", "Hero", "player", 100)
  const enemy = createTestUnit("enemy", "Enemy", "enemy", 100)
  const battle = createBattle([hero, enemy])

  tickBattle(battle)
  assert.equal(battle.currentActorId, "hero")

  performAction(battle, {
    type: "ability",
    abilityId: BasicAttack.id,
    targetId: "enemy"
  })

  tickBattle(battle)
  // Enemy was already ready; it should resolve immediately, no time gain.
  assert.equal(battle.currentActorId, undefined)
  assert.equal(hero.timeline, 0)
  assert.equal(enemy.timeline, 0)
  const turnStarts = battle.combatEvents.filter(
    event => event.type === "turn-start"
  )
  assert.deepEqual(
    turnStarts.map(event => event.unitId),
    ["hero", "enemy"]
  )
})

test("no progression after victory", () => {
  const hero = createTestUnit("hero", "Hero", "player", 100)
  const enemy = createTestUnit("enemy", "Enemy", "enemy", 10, 1)
  const battle = createBattle([hero, enemy])

  tickBattle(battle)
  performAction(battle, {
    type: "ability",
    abilityId: BasicAttack.id,
    targetId: "enemy"
  })

  assert.equal(battle.winner, "player")
  const snapshot = battle.units.map(unit => unit.timeline)
  tickBattle(battle)
  assert.deepEqual(
    battle.units.map(unit => unit.timeline),
    snapshot
  )
})
