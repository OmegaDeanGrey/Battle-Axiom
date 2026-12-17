import type { Unit } from "../../battle/models/unit"
import type { Relationship } from "../../battle/models/relationship"
import type { CompletedScriptedEncounters } from "../../battle/encounters/encounterProgress"
import type { StoryFlags } from "../state/storyFlags"
import { createStoryFlags } from "../state/storyFlags"

export const SAVE_SCHEMA_VERSION = 1

export const DEFAULT_SAVE_GOLD = 100

export const MANUAL_SAVE_SLOTS = [
  "manual-1",
  "manual-2",
  "manual-3"
] as const

export const AUTOSAVE_SLOT = "autosave"

export type ManualSaveSlot =
  (typeof MANUAL_SAVE_SLOTS)[number]

export type SaveSlot = ManualSaveSlot | typeof AUTOSAVE_SLOT

export type SavedUnit = Omit<
  Unit,
  "timeline" | "statuses" | "passives"
>

export type SaveInventory =
  Partial<Record<string, number>>

export type GameStateSnapshot = {
  party: SavedUnit[]
  recruitedHeroes: SavedUnit[]
  relationships: Relationship[]
  gold: number
  inventory: SaveInventory
  storyFlags: StoryFlags
  completedScriptedEncounters: CompletedScriptedEncounters
  deliveredDialogueIds: string[]
  examinedObjects: string[]
  currentLocation: string
  playtimeSeconds: number
}

export type SavePartyLevel = {
  id: string
  name: string
  level: number
}

export type SaveData = {
  id: string
  schemaVersion: number
  slot: SaveSlot
  createdAt: string
  updatedAt: string
  currentLocation: string
  partyLevels: SavePartyLevel[]
  playtimeSeconds: number
  game: GameStateSnapshot
}

export type GameStateSnapshotInput = {
  party: readonly Unit[]
  recruitedHeroes: readonly Unit[]
  relationships: readonly Relationship[]
  gold: number
  inventory: SaveInventory
  storyFlags: Readonly<StoryFlags>
  completedScriptedEncounters: CompletedScriptedEncounters
  deliveredDialogueIds: readonly string[]
  examinedObjects: readonly string[]
  currentLocation: string
  playtimeSeconds: number
}

export function isManualSaveSlot(
  value: string
): value is ManualSaveSlot {
  return (
    value === "manual-1" ||
    value === "manual-2" ||
    value === "manual-3"
  )
}

export function isSaveSlot(
  value: string
): value is SaveSlot {
  return value === AUTOSAVE_SLOT ||
    isManualSaveSlot(value)
}

export function getSaveSlotLabel(
  slot: SaveSlot
): string {
  if (slot === AUTOSAVE_SLOT) {
    return "Autosave"
  }

  return `Manual Slot ${slot.slice(-1)}`
}

export function canUseManualSave(
  slot: SaveSlot,
  options: { canSave: boolean }
): boolean {
  return (
    isManualSaveSlot(slot) &&
    options.canSave
  )
}

export type TwellSaveActivity = {
  dialogueIndices: readonly number[]
  activeLocation: string | null
  shopMenuOpen: boolean
  weaponShopMenuOpen: boolean
  sleepSequence: string
}

export function isTwellSaveBlocked(
  activity: TwellSaveActivity
): boolean {
  return (
    activity.dialogueIndices.some(
      index => index >= 0
    ) ||
    activity.activeLocation !== null ||
    activity.shopMenuOpen ||
    activity.weaponShopMenuOpen ||
    activity.sleepSequence !== "idle"
  )
}

export function createSavedUnit(
  unit: Unit
): SavedUnit {
  const saved = structuredClone(unit) as Partial<Unit>

  delete saved.timeline
  delete saved.statuses
  delete saved.passives

  return saved as SavedUnit
}

export function hydrateSavedUnit(
  saved: SavedUnit
): Unit {
  return {
    ...structuredClone(saved),
    timeline: 0,
    statuses: [],
    passives: []
  }
}

export function createGameStateSnapshot(
  input: GameStateSnapshotInput
): GameStateSnapshot {
  return {
    party: input.party.map(createSavedUnit),
    recruitedHeroes:
      input.recruitedHeroes.map(createSavedUnit),
    relationships:
      structuredClone(
        input.relationships
      ) as Relationship[],
    gold: input.gold,
    inventory: structuredClone(input.inventory),
    storyFlags: createStoryFlags(input.storyFlags),
    completedScriptedEncounters:
      structuredClone(
        input.completedScriptedEncounters
      ),
    deliveredDialogueIds:
      [...input.deliveredDialogueIds],
    examinedObjects:
      [...input.examinedObjects],
    currentLocation: input.currentLocation,
    playtimeSeconds: input.playtimeSeconds
  }
}

export function createFreshGameStateSnapshot(): GameStateSnapshot {
  return {
    party: [],
    recruitedHeroes: [],
    relationships: [],
    gold: DEFAULT_SAVE_GOLD,
    inventory: {},
    storyFlags: createStoryFlags(),
    completedScriptedEncounters: {},
    deliveredDialogueIds: [],
    examinedObjects: [],
    currentLocation: "/",
    playtimeSeconds: 0
  }
}

export function hasLivingHero(
  party: readonly SavedUnit[]
): boolean {
  return party.some(hero => hero.hp > 0)
}

export function createSaveId(
  slot: SaveSlot
): string {
  const random =
    globalThis.crypto &&
    typeof globalThis.crypto.randomUUID ===
      "function"
      ? globalThis.crypto.randomUUID()
      : `${Date.now()}-${Math.random()
          .toString(36)
          .slice(2)}`

  return `${slot}-${random}`
}

export function getPartyLevels(
  party: readonly SavedUnit[]
): SavePartyLevel[] {
  return party.map(hero => ({
    id: hero.id,
    name: hero.name,
    level: hero.level
  }))
}
