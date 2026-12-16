import test from "node:test"
import assert from "node:assert/strict"

import { createKnight } from "../units/heroes/knight"
import { createPriest } from "../units/heroes/priest"
import { createRogue } from "../units/heroes/rogue"
import { createBabyDragon } from "../units/heroes/babyDragon"
import { createFairy } from "../units/heroes/fairy"
import { createElvenRanger } from "../units/heroes/elvenRanger"
import { createMage } from "../units/heroes/mage"
import { createWitch } from "../units/heroes/witch"
import { createSummoner } from "../units/heroes/summoner"
import { HeroRoster } from "../../game/roster/heroRoster"
import { createBattle } from "../engine/battleEngine"
import { performAction } from "../engine/performAction"
import { getEffectiveStats } from "../status/effectiveStats"
import { ItemRegistry } from "../../game/data/ItemRegistry"
import { initializeStartingLoadout } from "../abilities/initializeStartingLoadout"
import { unlockSkill } from "../progression/unlockSkill"
import { createGoblin } from "../units/enemies/goblin"
import { commitBattleProgress } from "../progression/commitBattleProgress"

const factories = [
  createKnight, createPriest, createRogue, createBabyDragon, createFairy,
  createElvenRanger, createMage, createWitch, createSummoner
]

const expected: Record<string, { id: string; ap: number }> = {
  Knight: { id: "strengthen_shield", ap: 4 },
  Priest: { id: "heal", ap: 8 },
  Rogue: { id: "poison_stab", ap: 5 },
  "Baby Dragon": { id: "claw", ap: 3 },
  Fairy: { id: "raise_attack", ap: 5 },
  "Elven Ranger": { id: "celerity", ap: 5 },
  Mage: { id: "magic_bolt", ap: 5 },
  Witch: { id: "curse", ap: 5 },
  Summoner: { id: "raven", ap: 4 },
}

test("all 9 classes start with Basic Attack + correct starting ability, zero SP, learned node, no dupes/idempotent", () => {
  for (const f of factories) {
    const h = f()
    assert.ok(h.abilities.some(a => a.id === "basic_attack"), h.heroClass)
    const exp = expected[h.heroClass]
    const start = h.abilities.find(a => a.id === exp.id)
    assert.ok(start, `${h.heroClass} missing ${exp.id}`)
    assert.equal(start?.apCost, exp.ap)
    assert.equal(h.skillPoints, 0)
    const node = h.skillTree.find(n => n.effect.type === "ability" && (n.effect.abilityId === exp.id || n.effect.rankedAbilityIds?.includes(exp.id)))
    assert.ok(node, `${h.heroClass} node`)
    assert.equal(node?.rank, 1)
    assert.equal(node?.unlocked, true)
    assert.equal(node?.cost, 0)
    assert.equal(h.abilities.filter(a => a.id === exp.id).length, 1)

    const before = h.abilities.length
    const spBefore = h.skillPoints
    initializeStartingLoadout(h)
    assert.equal(h.abilities.length, before)
    assert.equal(h.skillPoints, spBefore)
  }

  for (const f of HeroRoster) {
    const h = f()
    assert.ok(h.abilities.some(a => a.id === expected[h.heroClass].id))
  }
})

test("starting node satisfies downstream prerequisites but downstream remains locked", () => {
  const priest = createPriest()
  assert.equal(priest.skillTree.find(n=>n.id==="heal")!.rank, 1)
  priest.level = 1
  priest.skillPoints = 10
  const beforeSp = priest.skillPoints
  assert.equal(unlockSkill(priest, "holy_light"), false) // minLevel 2
  assert.equal(priest.skillPoints, beforeSp)
  priest.level = 2
  assert.equal(unlockSkill(priest, "holy_light"), true)
  assert.equal(priest.skillPoints, beforeSp - 1)
})

test("Strengthen Shield: +30% DEF, 3 affected turns, refresh no stack, clears after battle", () => {
  const knight = createKnight()
  const enemy = createGoblin(); enemy.attack = 0; enemy.hp = 9999; enemy.maxHp = 9999
  const battle = createBattle([knight, enemy])
  const k = battle.units.find(u=>u.id===knight.id)!
  const baseDef = getEffectiveStats(k).defense
  k.timeline = 100; battle.currentActorId = k.id; battle.turnPhase = "player"
  performAction(battle, { type: "ability", abilityId: "strengthen_shield", targetId: k.id })
  assert.equal(getEffectiveStats(k).defense, Math.floor(baseDef * 1.3))
  assert.equal(k.statuses.find(s=>s.id==="strengthened_shield")!.duration, 3)
  // refresh
  k.timeline = 100; battle.currentActorId = k.id; battle.turnPhase = "player"; battle.turnResolved = false; k.ap = 20
  performAction(battle, { type: "ability", abilityId: "strengthen_shield", targetId: k.id })
  assert.equal(getEffectiveStats(k).defense, Math.floor(baseDef * 1.3))
  assert.equal(k.statuses.filter(s=>s.id==="strengthened_shield").length, 1)
  assert.equal(k.statuses.find(s=>s.id==="strengthened_shield")!.duration, 3)

  const committed = commitBattleProgress([knight], [k])
  assert.equal((committed[0].statuses ?? []).some((s)=>s.id==="strengthened_shield"), false)
})

test("Heal restores Hi-Potion amount, no overheal, no resurrect, no AP restore", () => {
  const priest = createPriest()
  const ally = createKnight(); ally.id = "ally"; ally.hp = 10; ally.maxHp = 200; ally.ap = 0; ally.maxAp = 20
  const battle = createBattle([priest, ally, createGoblin()])
  const p = battle.units.find(u=>u.id===priest.id)!
  const a = battle.units.find(u=>u.id===ally.id)!
  p.timeline = 100; battle.currentActorId = p.id; battle.turnPhase = "player"
  const healEffect = ItemRegistry.hiPotion.combat!.effects[0]
  const healAmount = healEffect.type === "heal" ? healEffect.amount : 0
  performAction(battle, { type: "ability", abilityId: "heal", targetId: a.id })
  assert.equal(a.hp, 10 + healAmount)
  assert.equal(a.ap, 0)

  // cannot overheal
  a.hp = 195; p.timeline=100; battle.currentActorId=p.id; battle.turnPhase="player"; battle.turnResolved=false; p.ap=40
  performAction(battle, { type: "ability", abilityId: "heal", targetId: a.id })
  assert.equal(a.hp, 200)

  // cannot resurrect
  a.hp = 0; p.timeline=100; battle.currentActorId=p.id; battle.turnPhase="player"; battle.turnResolved=false; p.ap=40
  const apBefore = p.ap
  performAction(battle, { type: "ability", abilityId: "heal", targetId: a.id })
  assert.equal(a.hp, 0)
  assert.equal(p.ap, apBefore) // invalid action no AP spent
})

test("Poison Stab damages and applies existing Poison on hit", () => {
  const rogue = createRogue()
  const enemy = createGoblin(); enemy.hp=500; enemy.maxHp=500; enemy.defense=0
  const battle = createBattle([rogue, enemy])
  const r = battle.units.find(u=>u.id===rogue.id)!; const e = battle.units.find(u=>u.team==="enemy")!
  r.timeline=100; battle.currentActorId=r.id; battle.turnPhase="player"
  const before = e.hp
  performAction(battle, { type: "ability", abilityId: "poison_stab", targetId: e.id })
  assert.ok(e.hp < before)
  assert.ok(e.statuses.some(s=>s.id==="poison"))
  assert.equal(e.statuses.find(s=>s.id==="poison")!.duration, 3)
})

test("Claw can pierce defense (controlled) and logs pierce", () => {
  const dragon = createBabyDragon()
  const enemy = createGoblin(); enemy.hp=500; enemy.maxHp=500; enemy.defense=50; enemy.speed=1
  const battle = createBattle([dragon, enemy])
  const d = battle.units.find(u=>u.id===dragon.id)!; const e = battle.units.find(u=>u.team==="enemy")!
  const orig = Math.random
  Math.random = () => 0.0 // variance low, crit yes (0 < 0.1), pierce yes (0 < 0.35)
  try {
    d.timeline=100; battle.currentActorId=d.id; battle.turnPhase="player"
    performAction(battle, { type: "ability", abilityId: "claw", targetId: e.id })
  } finally { Math.random = orig }
  assert.ok(battle.log.some(l=>l.includes("pierces")))
})

test("Magic Bolt: miss consumes AP and turn, no damage; hit deals damage", () => {
  const mage = createMage()
  const enemy = createGoblin(); enemy.hp=500; enemy.maxHp=500; enemy.defense=0
  const battle = createBattle([mage, enemy])
  const m = battle.units.find(u=>u.id===mage.id)!; const e = battle.units.find(u=>u.team==="enemy")!
  const orig = Math.random
  Math.random = () => 0.99 // miss (>0.8), but also would affect damage rolls if reached
  try {
    m.timeline=100; battle.currentActorId=m.id; battle.turnPhase="player"; m.ap=20
    const hpBefore = e.hp
    performAction(battle, { type: "ability", abilityId: "magic_bolt", targetId: e.id })
    assert.equal(e.hp, hpBefore)
    assert.equal(m.ap, 15)
    assert.notEqual(battle.currentActorId, "mage")
  } finally { Math.random = orig }

  // hit
  const battle2 = createBattle([createMage(), Object.assign(createGoblin(), {hp:500,maxHp:500,defense:0})])
  const m2 = battle2.units.find(u=>u.team==="player")!; const e2 = battle2.units.find(u=>u.team==="enemy")!
  const orig2 = Math.random; Math.random = () => 0.0
  try {
    m2.timeline=100; battle2.currentActorId=m2.id; battle2.turnPhase="player"
    const hpBefore=e2.hp
    performAction(battle2, { type:"ability", abilityId:"magic_bolt", targetId:e2.id })
    assert.ok(e2.hp < hpBefore)
    assert.equal(m2.ap, 35)
  } finally { Math.random = orig2 }
})

test("Raise Attack/Celerity/Curse/Raven apply correct stat modifiers and durations", () => {
  const fairy = createFairy(); const target = createKnight(); target.id="ally"
  const b1 = createBattle([fairy,target,createGoblin()])
  const f=b1.units.find(u=>u.id===fairy.id)!; const a=b1.units.find(u=>u.id==="ally")!
  const baseAtk=getEffectiveStats(a).attack
  f.timeline=100; b1.currentActorId=f.id; b1.turnPhase="player"
  performAction(b1,{type:"ability",abilityId:"raise_attack",targetId:a.id})
  assert.equal(getEffectiveStats(a).attack, Math.floor(baseAtk*1.25))
  assert.equal(a.statuses.find(s=>s.id==="raised_attack")!.duration,3)

  const ranger = createElvenRanger(); const enemy = createGoblin(); enemy.hp=500; enemy.maxHp=500; enemy.defense=0
  const b2 = createBattle([ranger,enemy])
  const r=b2.units.find(u=>u.team==="player")!; const e=b2.units.find(u=>u.team==="enemy")!
  const baseSpd=getEffectiveStats(r).speed
  const orig=Math.random; Math.random=()=>0.99
  try { r.timeline=100; b2.currentActorId=r.id; b2.turnPhase="player"; performAction(b2,{type:"ability",abilityId:"celerity",targetId:e.id}) } finally { Math.random=orig }
  assert.equal(getEffectiveStats(r).speed, Math.floor(baseSpd*1.25))
  assert.ok(e.hp < 500)

  const witch=createWitch(); const enemy2=createGoblin(); enemy2.defense=40
  const b3=createBattle([witch,enemy2]); const w=b3.units.find(u=>u.team==="player")!; const e3=b3.units.find(u=>u.team==="enemy")!
  const baseDef=getEffectiveStats(e3).defense
  w.timeline=100; b3.currentActorId=w.id; b3.turnPhase="player"
  performAction(b3,{type:"ability",abilityId:"curse",targetId:e3.id})
  assert.equal(getEffectiveStats(e3).defense, Math.floor(baseDef*0.75))

  const summoner=createSummoner(); const enemy3=createGoblin(); enemy3.hp=500; enemy3.maxHp=500; enemy3.defense=0; enemy3.attack=40
  const b4=createBattle([summoner,enemy3]); const s=b4.units.find(u=>u.team==="player")!; const e4=b4.units.find(u=>u.team==="enemy")!
  const orig2=Math.random; Math.random=()=>0.0 // crit/variance low, then blind chance 0 < 0.5 => apply
  try { s.timeline=100; b4.currentActorId=s.id; b4.turnPhase="player"; performAction(b4,{type:"ability",abilityId:"raven",targetId:e4.id}) } finally { Math.random=orig2 }
  assert.ok(e4.statuses.some(st=>st.id==="blindness"))
  assert.equal(getEffectiveStats(e4).attack, Math.floor(40*0.75))
})

