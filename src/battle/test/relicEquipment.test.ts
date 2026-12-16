import test from "node:test"
import assert from "node:assert/strict"

import type { Unit } from "../models/unit"
import { createBattle } from "../engine/battleEngine"
import { createKnight } from "../units/heroes/knight"
import { createPriest } from "../units/heroes/priest"
import { commitBattleProgress } from "../progression/commitBattleProgress"

import {
  RelicRegistry
} from "../../game/data/RelicRegistry"
import {
  applyEquippedRelicBonuses,
  describeRelicStats,
  equipRelicOnUnit,
  evaluateRelicEquip,
  findRelicHolder,
  getEffectiveRelicStats,
  getEquippedRelicIds,
  getRelicStatBonuses,
  unequipRelicFromUnit
} from "../../game/equipment/relicEquipment"

function makeHero(
  factory: () => Unit,
  id: string
): Unit {
  const hero = factory()
  hero.id = id
  return hero
}

test("equipping a relic records it without changing base stats", () => {
  const hero = makeHero(createKnight, "knight-1")

  const equipped = equipRelicOnUnit(
    hero,
    "ancientHelm"
  )

  assert.deepEqual(
    getEquippedRelicIds(equipped),
    ["ancientHelm"]
  )

  assert.equal(hero.attack, 25)
  assert.equal(hero.defense, 25)
  assert.equal(hero.speed, 10)
  assert.equal(
    hero.equippedRelics,
    undefined
  )

  assert.equal(
    getEffectiveRelicStats(equipped)
      .defense,
    33
  )
})

test("multiple relics stack their bonuses on effective stats", () => {
  const hero = makeHero(createKnight, "knight-1")

  const equipped = equipRelicOnUnit(
    equipRelicOnUnit(
      hero,
      "ancientHelm"
    ),
    "leatherBracers"
  )

  const stats =
    getEffectiveRelicStats(equipped)

  assert.equal(stats.attack, 25)
  assert.equal(stats.defense, 33)
  assert.equal(stats.speed, 12)
})

test("unequipping removes the relic and its bonuses", () => {
  const hero = makeHero(createKnight, "knight-1")

  const equipped = equipRelicOnUnit(
    hero,
    "ancientHelm"
  )

  const unequipped = unequipRelicFromUnit(
    equipped,
    "ancientHelm"
  )

  assert.deepEqual(
    getEquippedRelicIds(unequipped),
    []
  )
  assert.equal(
    getEffectiveRelicStats(unequipped)
      .defense,
    25
  )
  assert.equal(
    getEffectiveRelicStats(equipped)
      .defense,
    33
  )
})

test("the same relic cannot be equipped by two heroes", () => {
  const knight = makeHero(createKnight, "knight-1")
  const priest = makeHero(createPriest, "priest-1")
  const equippedKnight = equipRelicOnUnit(
    knight,
    "ancientHelm"
  )

  const evaluation = evaluateRelicEquip({
    unit: priest,
    relicId: "ancientHelm",
    owned: 1,
    heroes: [equippedKnight, priest]
  })

  assert.equal(evaluation.allowed, false)

  if (!evaluation.allowed) {
    assert.equal(
      evaluation.reason,
      "equipped-elsewhere"
    )
  }

  assert.equal(
    findRelicHolder(
      [equippedKnight, priest],
      "ancientHelm"
    )?.id,
    knight.id
  )
})

test("different heroes may equip different relics", () => {
  const knight = makeHero(createKnight, "knight-1")
  const priest = makeHero(createPriest, "priest-1")

  assert.deepEqual(
    evaluateRelicEquip({
      unit: knight,
      relicId: "ancientHelm",
      owned: 1,
      heroes: [knight, priest]
    }),
    { allowed: true }
  )

  assert.deepEqual(
    evaluateRelicEquip({
      unit: priest,
      relicId: "leatherBracers",
      owned: 1,
      heroes: [knight, priest]
    }),
    { allowed: true }
  )
})

test("equip validation rejects unowned, unknown, and re-equipped relics", () => {
  const hero = makeHero(createKnight, "knight-1")

  const unowned = evaluateRelicEquip({
    unit: hero,
    relicId: "ancientHelm",
    owned: 0,
    heroes: [hero]
  })

  assert.equal(unowned.allowed, false)
  if (!unowned.allowed) {
    assert.equal(unowned.reason, "not-owned")
  }

  const unknown = evaluateRelicEquip({
    unit: hero,
    relicId: "notARelic",
    owned: 1,
    heroes: [hero]
  })

  assert.equal(unknown.allowed, false)
  if (!unknown.allowed) {
    assert.equal(
      unknown.reason,
      "unknown-relic"
    )
  }

  const equipped = equipRelicOnUnit(
    hero,
    "ancientHelm"
  )

  const again = evaluateRelicEquip({
    unit: equipped,
    relicId: "ancientHelm",
    owned: 1,
    heroes: [equipped]
  })

  assert.equal(again.allowed, false)
  if (!again.allowed) {
    assert.equal(
      again.reason,
      "already-equipped"
    )
  }
})

test("relic bonus aggregation sums every equipped relic", () => {
  const bonuses = getRelicStatBonuses([
    "ancientHelm",
    "leatherBracers",
    "exquisiteBreastPlate"
  ])

  assert.deepEqual(bonuses, {
    attack: 0,
    defense: 18,
    speed: 2,
    regeneration: 0
  })
})

test("relic stats are described from the registry", () => {
  assert.equal(
    describeRelicStats(
      RelicRegistry.ancientHelm
    ),
    "DEF +8"
  )
  assert.equal(
    describeRelicStats(
      RelicRegistry.amethystBrooch
    ),
    "Mystery: ???"
  )
})

test("equipped relics affect battle stats and are applied once per battle", () => {
  const hero = makeHero(createKnight, "knight-1")
  const equipped = equipRelicOnUnit(
    equipRelicOnUnit(
      hero,
      "ancientHelm"
    ),
    "exquisiteBreastPlate"
  )

  const battle = createBattle([
    structuredClone(equipped)
  ])

  assert.equal(
    battle.units[0]?.defense,
    43
  )

  const secondBattle = createBattle([
    structuredClone(equipped)
  ])

  assert.equal(
    secondBattle.units[0]?.defense,
    43
  )

  assert.equal(
    equipped.defense,
    25
  )
})

test("base stats and equipment survive battle commit", () => {
  const hero = makeHero(createKnight, "knight-1")
  const equipped = equipRelicOnUnit(
    hero,
    "ancientHelm"
  )

  const battle = createBattle([
    structuredClone(equipped)
  ])

  const committed =
    commitBattleProgress(
      [equipped],
      battle.units
    )

  assert.equal(committed[0]?.defense, 25)
  assert.equal(committed[0]?.attack, 25)
  assert.equal(committed[0]?.speed, 10)
  assert.deepEqual(
    getEquippedRelicIds(committed[0]!),
    ["ancientHelm"]
  )
})

test("applying relic bonuses is explicit and idempotent per call", () => {
  const hero = makeHero(createKnight, "knight-1")
  const equipped = equipRelicOnUnit(
    hero,
    "ancientHelm"
  )

  const battleUnit = structuredClone(
    equipped
  )

  applyEquippedRelicBonuses(battleUnit)

  assert.equal(battleUnit.defense, 33)
})
