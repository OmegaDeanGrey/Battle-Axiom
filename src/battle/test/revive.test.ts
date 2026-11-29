import test from "node:test"
import assert from "node:assert/strict"

import type { CombatEvent } from "../events/combatEvents"
import type { Unit } from "../models/unit"
import { createBattle, tickBattle } from "../engine/battleEngine"
import { getValidItemTargetIds } from "../engine/itemTargets"
import { performAction } from "../engine/performAction"
import { prepareBattleAction } from "../engine/prepareBattleAction"
import { createGoblin } from "../units/enemies/goblin"
import { createKnight } from "../units/heroes/knight"
import { createPriest } from "../units/heroes/priest"
import {
  getReviveAmount,
  isValidRevivePercent,
  reviveUnit
} from "../effects/reviveUnit"
import {
  describeItemEffects,
  getAvailableBattleItems,
  ItemRegistry
} from "../../game/data/ItemRegistry"
import {
  applyFieldItemUse,
  getFieldTargetEligibility,
  isFieldUsableItem,
  type FieldItemState,
  type FieldItemUseResult
} from "../../game/items/fieldItemUse"

function expectSuccess(
  result: FieldItemUseResult
): Extract<
  FieldItemUseResult,
  { ok: true }
> {
  if (!result.ok) {
    assert.fail(result.message)
  }

  return result
}

function countTurnStarts(
  events: CombatEvent[],
  unitId: string
): number {
  return events.filter(
    event =>
      event.type === "turn-start" &&
      event.unitId === unitId
  ).length
}

function makeFallenHero(): Unit {
  const hero = createKnight()
  hero.id = "fallen-knight"
  hero.hp = 0
  hero.speed = 10
  hero.timeline = 75
  return hero
}

function makeActor(): Unit {
  const actor = createKnight()
  actor.id = "acting-knight"
  actor.hp = 100
  actor.speed = 1
  actor.timeline = 100
  return actor
}

test("Revive keeps the designer's item properties", () => {
  const item = ItemRegistry.revive

  assert.equal(item.id, "revive")
  assert.equal(item.name, "Revive")
  assert.equal(item.price, 120)
  assert.equal(item.image, "/Revive.png")
  assert.equal(item.rarity, "rare")
  assert.equal(
    item.combat?.targetMode,
    "ally"
  )
  assert.equal(
    item.combat?.allowDefeated,
    true
  )
  assert.deepEqual(
    item.combat?.effects,
    [{ type: "revive", hpPercent: 0.25 }]
  )
  assert.equal(
    describeItemEffects("revive"),
    "Revives at 25% HP"
  )
  assert.ok(
    getAvailableBattleItems({
      revive: 1
    }).includes("revive")
  )
})

test("revive restores a floored percentage and honors HP bounds", () => {
  const hero = makeFallenHero()

  assert.equal(
    reviveUnit(hero, 0.25),
    30
  )
  assert.equal(hero.hp, 30)

  const fragile = createKnight()
  fragile.hp = 0
  fragile.maxHp = 3

  assert.equal(
    getReviveAmount(fragile, 0.25),
    1
  )

  const full = createKnight()
  full.hp = 0

  assert.equal(
    getReviveAmount(full, 1),
    full.maxHp
  )
})

test("revive validates its percentage and ignores living heroes", () => {
  assert.equal(
    isValidRevivePercent(0.25),
    true
  )
  assert.equal(
    isValidRevivePercent(0),
    false
  )
  assert.equal(
    isValidRevivePercent(1.5),
    false
  )
  assert.equal(
    isValidRevivePercent(Number.NaN),
    false
  )

  const living = createKnight()
  living.hp = 60

  assert.equal(
    reviveUnit(living, 0.25),
    0
  )
  assert.equal(living.hp, 60)

  const fallen = makeFallenHero()

  assert.equal(
    reviveUnit(fallen, 0),
    0
  )
  assert.equal(fallen.hp, 0)
  assert.equal(fallen.xp, 0)
  assert.equal(fallen.level, 1)
  assert.equal(fallen.skillPoints, 0)
})

test("revive targets only defeated allies in combat", () => {
  const actor = makeActor()
  const fallen = makeFallenHero()
  const living = createPriest()
  living.id = "living-priest"
  living.hp = 50
  const enemy = createGoblin()
  enemy.id = "enemy-goblin"

  const units = [
    actor,
    fallen,
    living,
    enemy
  ]

  assert.deepEqual(
    getValidItemTargetIds(
      units,
      actor,
      "revive"
    ),
    [fallen.id]
  )
  assert.deepEqual(
    getValidItemTargetIds(
      units,
      actor,
      "potion"
    ),
    [actor.id, living.id]
  )

  actor.hp = 0

  assert.deepEqual(
    getValidItemTargetIds(
      units,
      actor,
      "revive"
    ),
    []
  )
})

test("combat revive applies once, consumes one item, and resets the revived timeline", () => {
  const actor = makeActor()
  const fallen = makeFallenHero()
  const living = createPriest()
  living.id = "living-priest"
  living.hp = 50
  living.speed = 1
  const enemy = createGoblin()
  enemy.id = "enemy-goblin"
  enemy.abilities = []

  const battle = createBattle([
    actor,
    fallen,
    living,
    enemy
  ])

  battle.currentActorId = actor.id
  battle.turnPhase = "player"
  battle.turnResolved = false

  const turnStartsBefore =
    countTurnStarts(
      battle.combatEvents,
      fallen.id
    )

  const prepared =
    prepareBattleAction(battle, {
      type: "item",
      itemId: "revive",
      targetId: fallen.id
    })

  assert.equal(prepared.applied, true)
  assert.equal(
    prepared.consumedItemId,
    "revive"
  )
  assert.equal(fallen.hp, 0)

  const revived =
    prepared.state.units.find(
      unit => unit.id === fallen.id
    )

  assert.ok(revived)
  assert.equal(revived.hp, 30)
  assert.equal(revived.timeline, 0)
  assert.equal(revived.xp, 0)
  assert.equal(revived.level, 1)
  assert.equal(revived.skillPoints, 0)
  assert.ok(
    prepared.state.combatEvents.some(
      event =>
        event.type === "revive" &&
        event.targetId === fallen.id &&
        event.amount === 30
    )
  )
  assert.equal(
    countTurnStarts(
      prepared.state.combatEvents,
      fallen.id
    ),
    turnStartsBefore
  )
  assert.equal(
    prepared.state.currentActorId,
    undefined
  )
  assert.ok(
    prepared.state.actedThisCycleIds.includes(
      actor.id
    )
  )
  assert.equal(
    prepared.state.winner,
    undefined
  )

  const ongoing = prepared.state

  for (
    let tick = 0;
    tick < 12;
    tick++
  ) {
    tickBattle(ongoing)

    if (
      ongoing.turnPhase === "player" &&
      ongoing.currentActorId
    ) {
      performAction(ongoing, {
        type: "wait"
      })
    }
  }

  assert.ok(
    countTurnStarts(
      ongoing.combatEvents,
      fallen.id
    ) > turnStartsBefore
  )
})

test("an invalid combat revive is not applied or consumed", () => {
  const actor = makeActor()
  const fallen = makeFallenHero()
  const living = createPriest()
  living.id = "living-priest"
  living.hp = 50

  const battle = createBattle([
    actor,
    fallen,
    living
  ])

  battle.currentActorId = actor.id
  battle.turnPhase = "player"
  battle.turnResolved = false

  const prepared =
    prepareBattleAction(battle, {
      type: "item",
      itemId: "revive",
      targetId: living.id
    })

  assert.equal(prepared.applied, false)
  assert.equal(
    prepared.consumedItemId,
    undefined
  )
  assert.equal(
    prepared.state.units.find(
      unit => unit.id === fallen.id
    )?.hp,
    0
  )
})

test("field revive targets only defeated heroes and persists HP", () => {
  const fallen = makeFallenHero()
  const living = createPriest()
  living.id = "living-priest"
  living.hp = 50

  const state: FieldItemState = {
    party: [fallen, living],
    recruitedHeroes: [
      structuredClone(fallen),
      structuredClone(living)
    ],
    inventory: { revive: 2 }
  }

  assert.equal(
    isFieldUsableItem("revive"),
    true
  )
  assert.deepEqual(
    getFieldTargetEligibility(
      fallen,
      "revive"
    ),
    { eligible: true }
  )
  assert.deepEqual(
    getFieldTargetEligibility(
      living,
      "revive"
    ),
    {
      eligible: false,
      reason: "living"
    }
  )

  const result = expectSuccess(
    applyFieldItemUse(
      state,
      fallen.id,
      "revive"
    )
  )

  assert.equal(
    result.state.party[0]?.hp,
    30
  )
  assert.equal(
    result.state.recruitedHeroes[0]?.hp,
    30
  )
  assert.equal(
    result.state.party[0]?.xp,
    fallen.xp
  )
  assert.deepEqual(
    result.state.inventory,
    { revive: 1 }
  )
  assert.equal(fallen.hp, 0)

  const nextBattle = createBattle([
    result.state.party[0]!
  ])

  assert.equal(
    nextBattle.units[0]?.hp,
    30
  )

  const failed =
    applyFieldItemUse(
      state,
      living.id,
      "revive"
    )

  assert.equal(failed.ok, false)
  assert.equal(
    state.inventory.revive,
    2
  )
})
