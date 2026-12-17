import "fake-indexeddb/auto"
import test from "node:test"
import assert from "node:assert/strict"

import type { Unit } from "../../battle/models/unit"
import type { CompletedScriptedEncounters } from "../../battle/encounters/encounterProgress"
import { createKnight } from "../../battle/units/heroes/knight"
import { createPriest } from "../../battle/units/heroes/priest"
import { grantXp } from "../../battle/progression/grantXp"
import { unlockSkill } from "../../battle/progression/unlockSkill"
import {
  createRelationship,
  heroToRelationshipMember
} from "../../battle/relationships/relationshipPairs"
import { createStoryFlags } from "../state/storyFlags"
import { equipRelicOnUnit } from "../equipment/relicEquipment"
import type { GameStateSnapshot } from "./saveSchema"
import {
  AUTOSAVE_SLOT,
  MANUAL_SAVE_SLOTS,
  canUseManualSave,
  createGameStateSnapshot,
  createSavedUnit,
  hasLivingHero,
  hydrateSavedUnit,
  isTwellSaveBlocked
} from "./saveSchema"
import {
  InMemorySaveStore
} from "./saveStorage"
import { SaveManager } from "./saveManager"
import { IndexedDbSaveStore } from "./indexedDbSaveStore"
import {
  formatSaveValidationIssues,
  validateSaveData
} from "./saveValidation"

function createHero(
  id: string,
  name: string,
  heroClass: string,
  level: number,
  xp: number
): Unit {
  return {
    id,
    name,
    heroClass,
    team: "player",
    hp: 28,
    maxHp: 40,
    attack: 12,
    defense: 5,
    critChance: 0.1,
    critMultiplier: 1.5,
    damageVariance: 0.1,
    speed: 9,
    timeline: 37,
    ap: 2,
    maxAp: 3,
    level,
    xp,
    skillPoints: 2,
    skillTree: [],
    abilities: [],
    statuses: [
      {
        id: "guarded",
        name: "Guarded",
        duration: 2
      }
    ],
    passives: [],
    description: "A test hero.",
    portrait: "portrait",
    definitionId: id,
    isPlayer: true,
    tags: []
  }
}

function createSnapshot(): GameStateSnapshot {
  const firstKnight = createHero(
    "knight-a",
    "Aldric",
    "Knight",
    4,
    260
  )
  const secondKnight = createHero(
    "knight-b",
    "Bram",
    "Knight",
    3,
    140
  )

  return createGameStateSnapshot({
    party: [firstKnight, secondKnight],
    recruitedHeroes: [
      firstKnight,
      secondKnight
    ],
    relationships: [
      {
        id: "pair:Knight|Knight",
        members: [
          {
            heroId: firstKnight.id,
            name: firstKnight.name,
            heroClass: firstKnight.heroClass,
            portrait: firstKnight.portrait
          },
          {
            heroId: secondKnight.id,
            name: secondKnight.name,
            heroClass: secondKnight.heroClass,
            portrait: secondKnight.portrait
          }
        ],
        points: 6
      }
    ],
    gold: 321,
    inventory: {
      potion: 3,
      "relic-thunder-emblem": 1
    },
    storyFlags: createStoryFlags({
      firstNightCompanionDialogueSeen: true,
      townOutskirtsUnlocked: true
    }),
    completedScriptedEncounters: {
      "twell-outskirts": [
        "king-goblin-ambush"
      ]
    } as CompletedScriptedEncounters,
    deliveredDialogueIds: [
      "firstNight:companions"
    ],
    examinedObjects: ["twell:notice-board"],
    currentLocation: "/twell",
    playtimeSeconds: 125
  })
}

function createRealisticSnapshot(): GameStateSnapshot {
  const knight = createKnight()
  const priest = createPriest()

  grantXp(knight, 300)
  grantXp(priest, 120)

  assert.equal(
    unlockSkill(knight, "sword_strike"),
    true
  )
  assert.equal(
    unlockSkill(priest, "holy_light"),
    true
  )

  const equippedKnight = equipRelicOnUnit(
    knight,
    "ancientHelm"
  )

  const relationship = createRelationship(
    heroToRelationshipMember(equippedKnight),
    heroToRelationshipMember(priest),
    7
  )

  return createGameStateSnapshot({
    party: [equippedKnight, priest],
    recruitedHeroes: [equippedKnight, priest],
    relationships: [relationship],
    gold: 860,
    inventory: {
      potion: 3,
      tonic: 2,
      ancientHelm: 1
    },
    storyFlags: createStoryFlags({
      itemShopUnlocked: true,
      mayorRewardClaimed: true,
      townOutskirtsUnlocked: true,
      firstNightCompanionDialogueSeen: true
    }),
    completedScriptedEncounters: {
      "twell-outskirts": [
        "king-goblin-ambush"
      ]
    } as CompletedScriptedEncounters,
    deliveredDialogueIds: [
      "firstNight:companions",
      "twell:gate-guard"
    ],
    examinedObjects: [
      "twell:notice-board",
      "twell-outskirts:sign"
    ],
    currentLocation: "/twell",
    playtimeSeconds: 1250
  })
}

test("save schema preserves duplicate-class heroes and progression", () => {
  const snapshot = createSnapshot()

  assert.equal(snapshot.party.length, 2)
  assert.deepEqual(
    snapshot.party.map(hero => hero.heroClass),
    ["Knight", "Knight"]
  )
  assert.equal(snapshot.party[0].xp, 260)
  assert.equal(snapshot.party[1].level, 3)
  assert.equal(snapshot.gold, 321)
  assert.equal(
    snapshot.storyFlags
      .firstNightCompanionDialogueSeen,
    true
  )

  const restored =
    snapshot.party.map(hydrateSavedUnit)

  assert.equal(restored[0].xp, 260)
  assert.equal(restored[1].level, 3)
  assert.deepEqual(restored[0].statuses, [])
  assert.deepEqual(restored[0].passives, [])
  assert.equal(restored[0].timeline, 0)
  assert.deepEqual(
    restored[0].equippedRelics,
    snapshot.party[0].equippedRelics
  )
})

test("save schema strips transient combat fields", () => {
  const saved = createSavedUnit(
    createHero(
      "scout",
      "Mira",
      "Ranger",
      2,
      50
    )
  )

  assert.equal("timeline" in saved, false)
  assert.equal("statuses" in saved, false)
  assert.equal("passives" in saved, false)
})

test("manual save slots are separate from autosave", async () => {
  const store = new InMemorySaveStore()
  const manager = new SaveManager(store)
  const snapshot = createSnapshot()

  const manual = await manager.save(
    "manual-1",
    snapshot
  )
  const auto = await manager.save(
    AUTOSAVE_SLOT,
    snapshot
  )

  assert.equal(manual.ok, true)
  assert.equal(auto.ok, true)
  assert.equal(await manager.hasSave("manual-2"), false)
  assert.equal(
    await manager.hasSave(AUTOSAVE_SLOT),
    true
  )

  const saves = await manager.list()
  assert.equal(saves.length, 2)

  await manager.delete("manual-1")
  assert.equal(
    await manager.hasSave("manual-1"),
    false
  )
  assert.equal(
    await manager.hasSave(AUTOSAVE_SLOT),
    true
  )
})

test("save manager requires overwrite before replacing a slot", async () => {
  const store = new InMemorySaveStore()
  const manager = new SaveManager(store)
  const snapshot = createSnapshot()

  await manager.save("manual-1", snapshot)

  const blocked = await manager.save(
    "manual-1",
    snapshot
  )

  assert.equal(blocked.ok, false)
  assert.ok(!blocked.ok)
  assert.equal(blocked.reason, "slot-occupied")

  const overwritten = await manager.save(
    "manual-1",
    {
      ...snapshot,
      gold: 999
    },
    { overwrite: true }
  )

  assert.equal(overwritten.ok, true)

  const loaded = await manager.load("manual-1")
  assert.ok(loaded.ok)
  assert.equal(loaded.data.game.gold, 999)
})

test("save manager keeps id and creation time across overwrite", async () => {
  const store = new InMemorySaveStore()
  const manager = new SaveManager(store)
  const snapshot = createSnapshot()

  const first = await manager.save(
    "manual-2",
    snapshot
  )
  assert.ok(first.ok)

  await manager.save(
    "manual-2",
    { ...snapshot, gold: 777 },
    { overwrite: true }
  )

  const second = await manager.load("manual-2")
  assert.ok(second.ok)
  assert.equal(second.data.id, first.data.id)
  assert.equal(
    second.data.createdAt,
    first.data.createdAt
  )
})

test("save manager persists through a new manager instance", async () => {
  const store = new InMemorySaveStore()
  const firstManager = new SaveManager(store)

  const saved = await firstManager.save(
    "manual-3",
    createSnapshot()
  )
  assert.ok(saved.ok)

  const secondManager = new SaveManager(store)
  const loaded = await secondManager.load(
    "manual-3"
  )

  assert.ok(loaded.ok)
  assert.equal(
    loaded.data.currentLocation,
    "/twell"
  )
  assert.equal(
    loaded.data.partyLevels[0].name,
    "Aldric"
  )
})

test("invalid and unknown-version saves are rejected without mutation", async () => {
  const store = new InMemorySaveStore()
  const manager = new SaveManager(store)
  const saved = await manager.save(
    "manual-1",
    createSnapshot()
  )
  assert.ok(saved.ok)

  const raw = await store.get("manual-1")
  const corrupted = {
    ...(raw as Record<string, unknown>),
    game: {
      ...((raw as Record<string, unknown>)
        .game as Record<string, unknown>),
      gold: -5
    }
  }

  await store.put("manual-1", corrupted)

  const invalid = await manager.load("manual-1")
  assert.equal(invalid.ok, false)
  assert.ok(!invalid.ok)
  assert.equal(invalid.reason, "invalid-save")
  assert.deepEqual(
    await store.get("manual-1"),
    corrupted
  )

  await store.put("manual-2", {
    ...(raw as Record<string, unknown>),
    schemaVersion: 999
  })

  const unsupported = await manager.load(
    "manual-2"
  )
  assert.equal(unsupported.ok, false)
  assert.ok(!unsupported.ok)
  assert.equal(
    unsupported.reason,
    "unsupported-version"
  )

  const saves = await manager.list()
  assert.deepEqual(
    saves.map(entry => entry.slot),
    []
  )
})

test("storage failures are reported instead of success", async () => {
  const store = new InMemorySaveStore({
    failWrites: true
  })
  const manager = new SaveManager(store)

  const result = await manager.save(
    "manual-1",
    createSnapshot()
  )

  assert.equal(result.ok, false)
  assert.ok(!result.ok)
  assert.equal(result.reason, "storage-failure")
  assert.equal(
    await manager.hasSave("manual-1"),
    false
  )
})

test("manual saving is restricted by slot and game state", () => {
  assert.equal(
    canUseManualSave("manual-1", {
      canSave: true
    }),
    true
  )
  assert.equal(
    canUseManualSave(AUTOSAVE_SLOT, {
      canSave: true
    }),
    false
  )
  assert.equal(
    canUseManualSave(MANUAL_SAVE_SLOTS[1], {
      canSave: false
    }),
    false
  )
})

test("autosave guard ignores a fully defeated party", () => {
  const snapshot = createSnapshot()
  const living = snapshot.party.map(
    hydrateSavedUnit
  )

  assert.equal(hasLivingHero(living), true)

  const defeated = living.map(hero => ({
    ...hero,
    hp: 0
  }))

  assert.equal(hasLivingHero(defeated), false)
})

test("missing migration is reported without changing the stored save", async () => {
  const store = new InMemorySaveStore()
  const manager = new SaveManager(store)
  const saved = await manager.save(
    "manual-1",
    createSnapshot()
  )
  assert.ok(saved.ok)

  const raw = await store.get("manual-1")
  const oldVersion = {
    ...(raw as Record<string, unknown>),
    schemaVersion: 0
  }

  await store.put("manual-1", oldVersion)

  const result = await manager.load("manual-1")

  assert.equal(result.ok, false)
  assert.ok(!result.ok)
  assert.equal(
    result.reason,
    "missing-migration"
  )
  assert.deepEqual(
    await store.get("manual-1"),
    oldVersion
  )
})

test("validation rejects a save missing required hero fields", async () => {
  const store = new InMemorySaveStore()
  const manager = new SaveManager(store)
  const saved = await manager.save(
    "manual-1",
    createSnapshot()
  )
  assert.ok(saved.ok)

  const raw = await store.get("manual-1")
  const game = (raw as Record<string, unknown>)
    .game as Record<string, unknown>
  const corrupted = {
    ...(raw as Record<string, unknown>),
    game: {
      ...game,
      party: [
        {
          ...((game.party as unknown[])[0] as Record<
            string,
            unknown
          >),
          xp: undefined
        }
      ]
    }
  }

  await store.put("manual-1", corrupted)

  const result = await manager.load("manual-1")

  assert.equal(result.ok, false)
  assert.ok(!result.ok)
  assert.equal(result.reason, "invalid-save")
})

test("read and delete storage failures are reported", async () => {
  const readStore = new InMemorySaveStore({
    failReads: true
  })
  const readManager = new SaveManager(readStore)

  const readResult =
    await readManager.load("manual-1")

  assert.equal(readResult.ok, false)
  assert.ok(!readResult.ok)
  assert.equal(
    readResult.reason,
    "storage-failure"
  )

  const writeStore = new InMemorySaveStore()
  const writeManager = new SaveManager(writeStore)
  const saved = await writeManager.save(
    "manual-1",
    createSnapshot()
  )
  assert.ok(saved.ok)

  const brokenStore = new InMemorySaveStore({
    failDeletes: true
  })
  await brokenStore.put(
    "manual-1",
    await writeStore.get("manual-1")
  )

  const brokenManager = new SaveManager(
    brokenStore
  )
  const deleteResult =
    await brokenManager.delete("manual-1")

  assert.equal(deleteResult.ok, false)
  assert.ok(!deleteResult.ok)
  assert.equal(
    deleteResult.reason,
    "storage-failure"
  )
})

test("IndexedDB provider persists saves across provider instances", async () => {
  const databaseName =
    `battle-axiom-test-${Date.now()}`

  const firstManager = new SaveManager(
    new IndexedDbSaveStore(databaseName)
  )

  const saved = await firstManager.save(
    "manual-1",
    createSnapshot()
  )
  assert.ok(saved.ok)

  const secondManager = new SaveManager(
    new IndexedDbSaveStore(databaseName)
  )
  const loaded = await secondManager.load(
    "manual-1"
  )

  assert.ok(loaded.ok)
  assert.equal(loaded.data.game.gold, 321)
  assert.equal(
    loaded.data.game.storyFlags
      .townOutskirtsUnlocked,
    true
  )
  assert.equal(
    loaded.data.game
      .completedScriptedEncounters[
        "twell-outskirts"
      ]?.[0],
    "king-goblin-ambush"
  )

  const autosave = await secondManager.save(
    AUTOSAVE_SLOT,
    createSnapshot(),
    { overwrite: true }
  )
  assert.equal(autosave.ok, true)

  const manualAfterAutosave =
    await secondManager.load("manual-1")
  assert.ok(manualAfterAutosave.ok)
})

test("realistic progressed game state saves and loads without losing progression", async () => {
  const snapshot = createRealisticSnapshot()
  const manager = new SaveManager(
    new InMemorySaveStore()
  )

  const saved = await manager.save(
    "manual-1",
    snapshot
  )
  assert.ok(saved.ok)

  const loaded = await manager.load("manual-1")
  assert.ok(loaded.ok)

  assert.deepEqual(loaded.data.game, snapshot)
  assert.equal(loaded.data.game.party[1].attack, -10)
  assert.equal(
    loaded.data.game.party[0].level,
    3
  )
  assert.equal(
    loaded.data.game.party[0].skillTree.find(
      node => node.id === "sword_strike"
    )?.rank,
    1
  )
  assert.equal(
    loaded.data.game.party[0].abilities.some(
      ability => ability.id === "sword_strike"
    ),
    true
  )
  assert.deepEqual(
    loaded.data.game.party[0].equippedRelics,
    ["ancientHelm"]
  )
  assert.equal(
    loaded.data.game.relationships[0].points,
    7
  )
  assert.equal(
    loaded.data.game.inventory.potion,
    3
  )
  assert.equal(
    loaded.data.game.storyFlags
      .mayorRewardClaimed,
    true
  )
  assert.deepEqual(
    loaded.data.game
      .completedScriptedEncounters[
        "twell-outskirts"
      ],
    ["king-goblin-ambush"]
  )
  assert.equal(
    loaded.data.game.playtimeSeconds,
    1250
  )
})

test("realistic save round trip survives a browser refresh", async () => {
  const databaseName =
    `battle-axiom-realistic-${Date.now()}`
  const snapshot = createRealisticSnapshot()

  const firstManager = new SaveManager(
    new IndexedDbSaveStore(databaseName)
  )
  const saved = await firstManager.save(
    "manual-1",
    snapshot
  )
  assert.ok(saved.ok)

  const refreshedManager = new SaveManager(
    new IndexedDbSaveStore(databaseName)
  )
  const loaded = await refreshedManager.load(
    "manual-1"
  )

  assert.ok(loaded.ok)
  assert.deepEqual(loaded.data.game, snapshot)
})

test("validation diagnostics report offending field paths and reasons", async () => {
  const manager = new SaveManager(
    new InMemorySaveStore()
  )
  const saved = await manager.save(
    "manual-1",
    createRealisticSnapshot()
  )
  assert.ok(saved.ok)

  const raw = structuredClone(saved.data) as unknown as Record<
    string,
    unknown
  >
  const game = raw.game as Record<string, unknown>
  const party = game.party as Record<
    string,
    unknown
  >[]

  party[1] = {
    ...party[1],
    hp: "not-a-number"
  }
  game.gold = -1

  const result = validateSaveData(raw)

  assert.equal(result.ok, false)
  assert.ok(!result.ok)

  const paths = result.issues.map(
    issue => issue.path
  )
  assert.ok(paths.includes("game.party[1].hp"))
  assert.ok(paths.includes("game.gold"))

  const formatted =
    formatSaveValidationIssues(result)
  assert.ok(
    formatted.some(line =>
      line.startsWith("game.party[1].hp:")
    )
  )
  assert.ok(
    formatted.some(line =>
      line.startsWith("game.gold:")
    )
  )
})

test("Twell save blocker uses active dialogue indices instead of stale dialogue entries", () => {
  const inactiveState = {
    activeLocation: null,
    shopMenuOpen: false,
    weaponShopMenuOpen: false,
    sleepSequence: "idle"
  }

  assert.equal(
    isTwellSaveBlocked({
      ...inactiveState,
      dialogueIndices: [-1, -1, -1]
    }),
    false
  )
  assert.equal(
    isTwellSaveBlocked({
      ...inactiveState,
      dialogueIndices: [-1, 0, -1]
    }),
    true
  )
  assert.equal(
    isTwellSaveBlocked({
      ...inactiveState,
      dialogueIndices: [-1],
      sleepSequence: "fadingOut"
    }),
    true
  )
})

