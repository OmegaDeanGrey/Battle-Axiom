import test from "node:test"
import assert from "node:assert/strict"

import { createBattle } from "../engine/battleEngine"
import { checkVictory } from "../engine/checkVictory"
import {
  getXpToNextLevel,
  grantXp
} from "../progression/grantXp"
import {
  applyHeroLevelGrowth
} from "../progression/heroGrowth"
import {
  applyRewardProgressToUnits,
  resolveHeroRewardProgress
} from "../progression/resolveBattleOutcome"
import {
  commitBattleProgress
} from "../progression/commitBattleProgress"
import {
  applyDamage,
  applyHealing,
  clampUnitHp,
  setUnitHp
} from "../models/hp"
import { restoreAp, fullyRestoreAp } from "../models/ap"
import { restPartyAtInn } from "../models/rest"
import { performAction } from "../engine/performAction"
import { createKnight } from "../units/heroes/knight"
import { createPriest } from "../units/heroes/priest"
import { createMage } from "../units/heroes/mage"
import { createGoblin } from "../units/enemies/goblin"

test("AP: heroes start with class max AP and leveling increases current AP by max-AP delta", () => {
  const knight = createKnight()
  const mage = createMage()
  assert.equal(knight.ap, 20)
  assert.equal(knight.maxAp, 20)
  assert.equal(mage.ap, 40)
  assert.equal(mage.maxAp, 40)

  knight.ap = 3
  const levels = grantXp(knight, 100)
  const grown = applyHeroLevelGrowth(knight, levels)
  assert.equal(levels, 1)
  assert.equal(grown.maxAp, 22)
  assert.equal(grown.ap, 5)
})

test("grantXp handles multiple levels without changing combat stats", () => {
  const hero = createKnight()

  const before = {
    maxHp: hero.maxHp,
    attack: hero.attack,
    defense: hero.defense,
    speed: hero.speed
  }

  const levelsGained = grantXp(hero, 350)

  assert.equal(levelsGained, 2)
  assert.equal(hero.level, 3)
  assert.equal(hero.xp, 50)
  assert.equal(
    getXpToNextLevel(hero.level),
    300
  )
  assert.equal(hero.skillPoints, 2)
  assert.equal(hero.maxHp, before.maxHp)
  assert.equal(hero.attack, before.attack)
  assert.equal(hero.defense, before.defense)
  assert.equal(hero.speed, before.speed)
})

test("level growth is class specific and applied once per gained level", () => {
  const knight = createKnight()
  const grown =
    applyHeroLevelGrowth(knight, 2)

  assert.equal(
    grown.maxHp,
    knight.maxHp + 28
  )
  assert.equal(
    grown.attack,
    knight.attack + 6
  )
  assert.equal(
    grown.defense,
    knight.defense + 6
  )
  assert.equal(
    grown.speed,
    knight.speed + 2
  )
  assert.equal(grown.hp, knight.hp)
  assert.equal(knight.maxHp, 120)
})

test("authoritative reward data matches committed party progression", () => {
  const knight = createKnight()
  const priest = createPriest()
  const party = [knight, priest]

  const battle = createBattle([
    ...party.map(hero =>
      structuredClone(hero)
    ),
    createGoblin()
  ])

  const battleKnight =
    battle.units.find(
      unit => unit.id === knight.id
    )!

  const battlePriest =
    battle.units.find(
      unit => unit.id === priest.id
    )!

  battlePriest.hp = 0

  for (const unit of battle.units) {
    if (unit.team === "enemy") {
      unit.hp = 0
    }
  }

  checkVictory(battle)

  const progress =
    resolveHeroRewardProgress(
      party,
      battle.units,
      220
    )

  const knightProgress =
    progress.find(
      row => row.id === knight.id
    )!

  const priestProgress =
    progress.find(
      row => row.id === priest.id
    )!

  assert.equal(
    knightProgress.xpGained,
    220
  )
  assert.equal(
    knightProgress.level,
    2
  )
  assert.equal(
    knightProgress.xp,
    120
  )
  assert.equal(
    knightProgress.levelsGained,
    1
  )
  assert.equal(
    knightProgress.skillPointsGained,
    1
  )
  assert.equal(
    priestProgress.xpGained,
    0
  )
  assert.equal(
    priestProgress.level,
    1
  )

  const finalUnits =
    applyRewardProgressToUnits(
      battle.units,
      progress
    )

  const committed =
    commitBattleProgress(
      party,
      finalUnits
    )

  const committedKnight =
    committed.find(
      hero => hero.id === knight.id
    )!

  const committedPriest =
    committed.find(
      hero => hero.id === priest.id
    )!

  assert.equal(
    committedKnight.level,
    knightProgress.level
  )
  assert.equal(
    committedKnight.xp,
    knightProgress.xp
  )
  assert.equal(
    committedKnight.maxHp,
    knightProgress.maxHp
  )
  assert.equal(
    committedKnight.hp,
    knightProgress.hp
  )
  assert.equal(
    committedPriest.xp,
    0
  )
  assert.equal(
    committedPriest.level,
    1
  )
  assert.equal(
    battleKnight.xp,
    0
  )
})

test("AP recovery helper is bounded and full-restore respects max AP", () => {
  const hero = createKnight()
  hero.ap = 3
  assert.equal(restoreAp(hero.ap, hero.maxAp, 5), 8)
  assert.equal(restoreAp(hero.ap, hero.maxAp, 999), 20)
  assert.equal(restoreAp(hero.ap, hero.maxAp, -4), 3)
  assert.equal(fullyRestoreAp(hero.maxAp), 20)
  assert.equal(fullyRestoreAp(-1), 0)
})

test("Inn rest fully restores HP and AP and clears statuses; plain heal does not restore AP", () => {
  const knight = createKnight()
  const rogue = createPriest()
  knight.hp = 5
  knight.ap = 2
  knight.statuses = [{ id: "poison", name: "Poison", duration: 2 }]
  rogue.hp = 1
  rogue.ap = 0

  // plain heal behavior (what field healing does) should not touch AP
  applyHealing(knight, 10)
  assert.equal(knight.ap, 2)

  const rested = restPartyAtInn([knight, rogue])
  assert.equal(rested[0].hp, rested[0].maxHp)
  assert.equal(rested[0].ap, rested[0].maxAp)
  assert.deepEqual(rested[0].statuses, [])
  assert.equal(rested[1].hp, rested[1].maxHp)
  assert.equal(rested[1].ap, rested[1].maxAp)
})

test("AP persists between consecutive battles via commitBattleProgress", () => {
  const knight = createKnight()
  knight.ap = 7
  const party = [knight]

  const battle1 = createBattle([structuredClone(knight), createGoblin()])
  const b1Knight = battle1.units.find(u => u.id === knight.id)!
  b1Knight.ap = 4
  const after1 = commitBattleProgress(party, battle1.units)
  assert.equal(after1[0].ap, 4)

  const battle2 = createBattle([structuredClone(after1[0]), createGoblin()])
  const b2Knight = battle2.units.find(u => u.id === knight.id)!
  assert.equal(b2Knight.ap, 4)
  b2Knight.timeline = 100
  battle2.currentActorId = b2Knight.id
  battle2.turnPhase = "player"
  // spend via real action
  b2Knight.abilities = [{ id: "hit", name: "Hit", apCost: 3, effects: [{ type: "damage", amount: 1, multiplier: 1 }] }]
  performAction(battle2, { type: "ability", abilityId: "hit", targetId: battle2.units.find(u=>u.team==="enemy")!.id })
  assert.equal(b2Knight.ap, 1)
  const after2 = commitBattleProgress(after1, battle2.units)
  assert.equal(after2[0].ap, 1)
})

test("HP helpers keep unit HP between zero and max HP", () => {
  const hero = createKnight()

  hero.hp = 999
  clampUnitHp(hero)
  assert.equal(hero.hp, hero.maxHp)

  setUnitHp(hero, -20)
  assert.equal(hero.hp, 0)

  setUnitHp(hero, 50)
  applyDamage(hero, 80)
  assert.equal(hero.hp, 0)

  applyHealing(hero, 9999)
  assert.equal(hero.hp, hero.maxHp)
})
