import test from "node:test"
import assert from "node:assert/strict"

import { SkillTreeRegistry, getSkillTreeRegistryKeys } from "../skills/SkillTreeRegistry"
import { validateSkillTreeDefinitions } from "../skills/validateSkillTrees"
import { createSkillTree } from "../skills/createSkillTree"
import { getSkillAvailability } from "../skills/skillTreeHelpers"
import { unlockSkill } from "../progression/unlockSkill"
import { createKnight } from "../units/heroes/knight"
import { createPriest } from "../units/heroes/priest"
import { createRogue } from "../units/heroes/rogue"
import { createBabyDragon } from "../units/heroes/babyDragon"
import { createFairy } from "../units/heroes/fairy"
import { createElvenRanger } from "../units/heroes/elvenRanger"
import { createMage } from "../units/heroes/mage"
import { createWitch } from "../units/heroes/witch"
import { createSummoner } from "../units/heroes/summoner"

const factories = [
  createKnight, createPriest, createRogue, createBabyDragon, createFairy,
  createElvenRanger, createMage, createWitch, createSummoner
]

test("skill tree definitions exist for all 9 classes with 99 nodes and no validation issues", () => {
  const keys = getSkillTreeRegistryKeys().sort()
  assert.deepEqual(keys, [
    "Baby Dragon", "Elven Ranger", "Fairy", "Knight", "Mage", "Priest", "Rogue", "Summoner", "Witch"
  ])

  for (const key of keys) {
    const nodes = SkillTreeRegistry[key]
    assert.equal(nodes.length, 99, `${key} node count`)
    assert.ok(nodes.some(n => (n.category === "evolution" || n.id.includes("evolution"))), `${key} has evolution node`)
    assert.ok(nodes.every(n => n.position && Number.isFinite(n.position.x) && Number.isFinite(n.position.y)), `${key} positions`)
  }

  const issues = validateSkillTreeDefinitions(SkillTreeRegistry)
  assert.deepEqual(issues, [])
})

test("unlockSkill enforces level, SP, prerequisites, and prevents duplicates/placeholder learning", () => {
  const priest = createPriest()
  priest.level = 1
  priest.skillPoints = 10

  // cannot learn existing learned starter
  const heal = priest.skillTree.find(n => n.id === "heal")!
  assert.equal(heal.rank, 1)
  const spBefore = priest.skillPoints
  assert.equal(unlockSkill(priest, "heal"), false)
  assert.equal(priest.skillPoints, spBefore)

  // cannot learn when level too low
  const holyLight = priest.skillTree.find(n => n.id === "holy_light")!
  assert.equal(priest.level < holyLight.minLevel, true)
  assert.equal(unlockSkill(priest, "holy_light"), false)

  // level ok but prereq met (heal rank 1) so should work
  priest.level = 2
  assert.equal(unlockSkill(priest, "holy_light"), true)
  assert.equal(priest.skillPoints, spBefore - holyLight.cost)
  assert.equal(holyLight.rank, 1)

  // duplicate/rank-up beyond maxRank blocked
  // holy_light has maxRank 3 so rank up possible if enough SP/level
  priest.level = 99
  priest.skillPoints = 1
  assert.equal(unlockSkill(priest, "holy_light"), true)
  assert.equal(holyLight.rank, 2)
  assert.equal(priest.skillPoints, 0)
  assert.equal(unlockSkill(priest, "holy_light"), false) // no SP
  assert.equal(holyLight.rank, 2)

  // placeholder cannot be learned
  const placeholder = priest.skillTree.find(n => n.implementationStatus === "placeholder")!
  priest.skillPoints = 999
  priest.level = 99
  const pSp = priest.skillPoints
  assert.equal(unlockSkill(priest, placeholder.id), false)
  assert.equal(priest.skillPoints, pSp)
  assert.equal(placeholder.rank, 0)
})

test("prerequisite chain is enforced", () => {
  const knight = createKnight()
  knight.level = 99
  knight.skillPoints = 99
  // shield_bash requires sword_strike
  const shieldBash = knight.skillTree.find(n => n.id === "shield_bash")!
  const sword = knight.skillTree.find(n => n.id === "sword_strike")!
  assert.equal(sword.rank, 0)
  assert.equal(unlockSkill(knight, "shield_bash"), false)
  assert.equal(unlockSkill(knight, "sword_strike"), true)
  assert.equal(unlockSkill(knight, "shield_bash"), true)
  assert.equal(shieldBash.rank, 1)
})

test("getSkillAvailability reports unmet reasons and placeholder lock", () => {
  const mage = createMage()
  mage.level = 1
  mage.skillPoints = 0
  const placeholder = mage.skillTree.find(n => n.implementationStatus === "placeholder")!
  const av = getSkillAvailability(mage, placeholder)
  assert.equal(av.available, false)
  assert.ok(av.unmet.some(r => r.includes("Not implemented")))
  assert.equal(av.implemented, false)
})

test("starter abilities preserved and no duplicate grants on hero creation", () => {
  for (const f of factories) {
    const h = f()
    assert.ok(h.abilities.some(a => a.id === "basic_attack"))
    assert.equal(h.skillPoints, 0)
    const starter = h.skillTree.find(n => n.category === "starter" || (n.cost === 0 && n.minLevel <= 1 && n.effect.type === "ability"))
    assert.ok(starter, h.heroClass)
    assert.equal(starter!.rank, 1)
  }
})

test("createSkillTree clones template data (positions/evolution) safely", () => {
  const nodes = createSkillTree("Knight")
  assert.equal(nodes.length, 99)
  assert.ok(nodes.every(n => n.rank === 0 && n.unlocked === false))
  assert.ok(nodes[0].position)
  // mutating one should not affect registry
  nodes[0].position!.x = -999
  const fresh = createSkillTree("Knight")
  assert.notEqual(fresh[0].position!.x, -999)
})
