import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState
}
from "react"

import type { Unit }
from "../../battle/models/unit"
import { restPartyAtInn } from "../../battle/models/rest"

import type {
  ItemId
}
from "../data/ItemRegistry"

import type { RelicId } from "../data/RelicRegistry"
import { RelicRegistry, isRelicId } from "../data/RelicRegistry"
import type { KeyItemId } from "../data/KeyItemRegistry"
import {
  evaluateRelicEquip,
  equipRelicOnUnit,
  getEquippedRelicIds,
  unequipRelicFromUnit,
  type RelicEquipReason
} from "../equipment/relicEquipment"
import {
  evaluatePurchase,
  type PurchaseReason
} from "../data/purchaseRules"
import {
  applyFieldItemUse,
  beginFieldItemUse,
  endFieldItemUse,
  type FieldItemState,
  type FieldItemUseGate,
  type FieldItemUseResult
} from "../items/fieldItemUse"
import type { Relationship } from "../../battle/models/relationship"
import {
  registerRelationshipMembers
} from "../../battle/relationships/relationshipPairs"
import {
  commitBattleProgress
} from "../../battle/progression/commitBattleProgress"
import type {
  BattleRewardResult
} from "../../battle/engine/rewards"
import {
  resolveKeyItemRewards,
  type KeyItemRewardDrop
} from "../../battle/engine/keyItemRewards"
import type {
  HeroRewardProgress
} from "../../battle/progression/resolveBattleOutcome"

import {
  addCompletedScriptedEncounter,
  type CompletedScriptedEncounters
} from "../../battle/encounters/encounterProgress"
import {
  createStoryFlags,
  getStoryFlagValue,
  setStoryFlagValue,
  unlockTavernForEncounter,
  visitOutskirts as visitOutskirtsFlags,
  type StoryFlag,
  type StoryFlags
} from "../state/storyFlags"
import {
  completeDialogueEntry
} from "../dialogue/conditionalDialogue"
import type {
  ConditionalDialogueEntry
} from "../dialogue/conditionalDialogue"

import type {
  GameStateSnapshot,
  SaveData,
  SaveSlot
} from "../save/saveSchema"
import {
  AUTOSAVE_SLOT,
  canUseManualSave,
  createFreshGameStateSnapshot,
  createGameStateSnapshot,
  hasLivingHero,
  hydrateSavedUnit
} from "../save/saveSchema"
import type {
  SaveListEntry,
  SaveResult,
  VoidSaveResult
} from "../save/saveManager"
import { defaultSaveManager } from "../save/defaultSaveManager"
import type { SaveManager } from "../save/saveManager"

export type InventoryId = ItemId | RelicId | KeyItemId

export type PurchaseOutcome =
  | { ok: true }
  | { ok: false; reason: PurchaseReason }

export type RelicEquipOutcome =
  | {
      ok: true
      heroId: string
      relicId: RelicId
    }
  | {
      ok: false
      reason: RelicEquipReason
      message: string
    }

type Inventory =
  Partial<Record<InventoryId, number>>

export type BattleResult = {
  battleInstanceId: string
  locationId: string
  encounterId: string
  encounterName: string
  isScripted: boolean
  outcome: "victory" | "defeat"
  reward?: BattleRewardResult
  keyItems?: KeyItemRewardDrop[]
  heroProgress: HeroRewardProgress[]
  finalUnits: Unit[]
  conclusion?: string
}

export type GameLoadResult =
  | {
      ok: true
      location: string
      data: SaveData
    }
  | {
      ok: false
      reason: string
      message: string
    }

type GameContextType = {

  party: Unit[]

  setParty: (
    party: Unit[]
  ) => void

  updateHero: (
    heroId: string,
    updater: (hero: Unit) => Unit
  ) => void

  commitBattleResults: (
    battleUnits: Unit[]
  ) => void

  applyBattleResult: (
    result: BattleResult
  ) => void

  completedScriptedEncounters: CompletedScriptedEncounters

  completeScriptedEncounter: (
    locationId: string,
    encounterId: string
  ) => void

  storyFlags: Readonly<StoryFlags>

  getStoryFlag: (
    flag: StoryFlag
  ) => boolean

  setStoryFlag: (
    flag: StoryFlag,
    value?: boolean
  ) => void

  visitOutskirts: () => void

  deliveredDialogueIds: readonly string[]

  hasDeliveredDialogue: (
    dialogueId: string
  ) => boolean

  completeDialogue: (
    entry: Pick<
      ConditionalDialogueEntry,
      "id" | "conversationId"
    >
  ) => void

  gold: number

  setGold: (
    gold: number
  ) => void

  inventory: Inventory

  addItem: (
    itemId: InventoryId,
    quantity?: number
  ) => void

  removeItem: (
    itemId: InventoryId,
    quantity?: number
  ) => void

  useFieldItem: (
    itemId: string,
    heroId: string
  ) => FieldItemUseResult

  purchase: (
    itemId: InventoryId,
    price: number,
    options?: { unique?: boolean }
  ) => PurchaseOutcome

  purchaseRelic: (
    relicId: RelicId
  ) => PurchaseOutcome

  equipRelic: (
    heroId: string,
    relicId: string
  ) => RelicEquipOutcome

  unequipRelic: (
    heroId: string,
    relicId: string
  ) => RelicEquipOutcome

  examinedObjects: string[]

  examineObject: (objectId: string) => void

  mayorRewardClaimed: boolean

    setMayorRewardClaimed: (
      claimed: boolean
    ) => void

  healParty: () => void

  sleepingQuartersUnlocked: boolean

  setSleepingQuartersUnlocked: (
    unlocked: boolean
  ) => void

  itemShopUnlocked: boolean

  setItemShopUnlocked: (
    unlocked: boolean
  ) => void

  mayorUnlocked: boolean

  setMayorUnlocked: (
    unlocked: boolean
  ) => void

  weaponShopUnlocked: boolean

  setWeaponShopUnlocked: (
    unlocked: boolean
  ) => void

  questBoardUnlocked: boolean

  setQuestBoardUnlocked: (
    unlocked: boolean
  ) => void

  windmillRowUnlocked: boolean

  setWindmillRowUnlocked: (
    unlocked: boolean
  ) => void

  townOutskirtsUnlocked: boolean

  setTownOutskirtsUnlocked: (
    unlocked: boolean
  ) => void

  relationships: Relationship[]

setRelationships: React.Dispatch<
  React.SetStateAction<Relationship[]>
>

  recruitedHeroes: Unit[]

  registerHeroes: (heroes: Unit[]) => void

  currentLocation: string

  setCurrentLocation: (
    location: string
  ) => void

  canSave: boolean

  setSaveBlocker: (
    id: string,
    blocked: boolean
  ) => void

  getGameStateSnapshot: () => GameStateSnapshot

  applyGameStateSnapshot: (
    snapshot: GameStateSnapshot
  ) => void

  startNewGame: () => void

  saveGame: (
    slot: SaveSlot,
    options?: { overwrite?: boolean }
  ) => Promise<SaveResult>

  loadGame: (
    slot: SaveSlot
  ) => Promise<GameLoadResult>

  continueGame: () => Promise<GameLoadResult>

  listSaves: () => Promise<SaveListEntry[]>

  deleteSave: (
    slot: SaveSlot
  ) => Promise<VoidSaveResult>

  clearAllSaves: () => Promise<VoidSaveResult>

  getPlaytimeSeconds: () => number

  autosaveError: string | null
}

const GameContext =
  createContext<
    GameContextType | undefined
  >(undefined)

export function GameProvider({
  children,
  saveManager = defaultSaveManager
}: {
  children: React.ReactNode
  saveManager?: SaveManager
}) {

  const [party, setPartyState] =
    useState<Unit[]>([])

  const [relationships, setRelationshipsState] =
  useState<Relationship[]>([])

  const [recruitedHeroes, setRecruitedHeroesState] =
  useState<Unit[]>([])

  const [gold, setGoldState] =
    useState(100)

  const goldRef = useRef(gold)

  const [inventory, setInventoryState] =
    useState<Inventory>({})

  const inventoryRef = useRef(inventory)

  const partyRef = useRef(party)

  const recruitedHeroesRef =
    useRef(recruitedHeroes)

  const relationshipsRef =
    useRef(relationships)

  useEffect(() => {
    partyRef.current = party
    recruitedHeroesRef.current =
      recruitedHeroes
    relationshipsRef.current =
      relationships
  }, [party, recruitedHeroes, relationships])

  const fieldStateRef =
    useRef<FieldItemState>({
      party,
      recruitedHeroes,
      inventory:
        inventory as FieldItemState["inventory"]
    })

  const fieldUseGateRef =
    useRef<FieldItemUseGate>({
      busy: false
    })

  useEffect(() => {
    fieldStateRef.current = {
      party,
      recruitedHeroes,
      inventory:
        inventory as FieldItemState["inventory"]
    }

    endFieldItemUse(
      fieldUseGateRef.current
    )
  }, [party, recruitedHeroes, inventory])

  const [
    currentLocation,
    setCurrentLocationState
  ] = useState("/")

  const currentLocationRef =
    useRef(currentLocation)

  const [saveBlockers, setSaveBlockers] =
    useState<Record<string, boolean>>({})

  const playtimeStartedAtRef =
    useRef(Date.now())

  const basePlaytimeSecondsRef =
    useRef(0)

  const [
    autosaveRevision,
    setAutosaveRevision
  ] = useState(0)

  const [autosaveError, setAutosaveError] =
    useState<string | null>(null)

  const autosavePendingRef = useRef(false)
  const autosaveInFlightRef = useRef(false)
  const autosaveTimerRef = useRef<
    ReturnType<typeof setTimeout> | null
  >(null)

  const stableSaveLocations = new Set([
    "/world",
    "/twell"
  ])

  const hasSaveBlocker = Object.values(
    saveBlockers
  ).some(Boolean)

  const canSave =
    party.length > 0 &&
    stableSaveLocations.has(currentLocation) &&
    !hasSaveBlocker

  function getPlaytimeSeconds(): number {
    return (
      basePlaytimeSecondsRef.current +
      (Date.now() -
        playtimeStartedAtRef.current) /
        1000
    )
  }

  function syncFieldState() {
    fieldStateRef.current = {
      party: partyRef.current,
      recruitedHeroes:
        recruitedHeroesRef.current,
      inventory:
        inventoryRef.current as FieldItemState["inventory"]
    }
  }

  function writeParty(next: Unit[]) {
    const cloned = structuredClone(next)

    partyRef.current = cloned
    setPartyState(cloned)
    syncFieldState()
  }

  function writeRecruitedHeroes(
    next: Unit[]
  ) {
    const cloned = structuredClone(next)

    recruitedHeroesRef.current = cloned
    setRecruitedHeroesState(cloned)
    syncFieldState()
  }

  function writeRelationships(
    next: Relationship[]
  ) {
    const cloned = structuredClone(next)

    relationshipsRef.current = cloned
    setRelationshipsState(cloned)
  }

  function setParty(next: Unit[]) {
    writeParty(next)
  }

  function setRelationships(
    next: React.SetStateAction<Relationship[]>
  ) {
    const resolved =
      typeof next === "function"
        ? next(relationshipsRef.current)
        : next

    writeRelationships(resolved)
  }

  const setSaveBlocker = useCallback((
    id: string,
    blocked: boolean
  ) => {
    setSaveBlockers(previous => {
      if (previous[id] === blocked) {
        return previous
      }

      const next = { ...previous }

      if (blocked) {
        next[id] = true
      } else {
        delete next[id]
      }

      return next
    })
  }, [])

  const scheduleAutosaveFlush = useCallback(() => {
    if (autosaveTimerRef.current !== null) {
      return
    }

    autosaveTimerRef.current = setTimeout(() => {
      autosaveTimerRef.current = null

      if (autosavePendingRef.current) {
        setAutosaveRevision(
          revision => revision + 1
        )
      }
    }, 0)
  }, [])

  function markAutosaveCheckpoint() {
    if (!hasLivingHero(partyRef.current)) {
      return
    }

    autosavePendingRef.current = true

    if (autosaveInFlightRef.current) {
      return
    }

    scheduleAutosaveFlush()
  }

  function setCurrentLocation(
    location: string
  ) {
    if (location === currentLocationRef.current) {
      return
    }

    currentLocationRef.current = location
    setCurrentLocationState(location)

    if (stableSaveLocations.has(location)) {
      markAutosaveCheckpoint()
    }
  }

  function setGold(nextGold: number) {
    goldRef.current = nextGold
    setGoldState(nextGold)
  }

  const [
    completedScriptedEncounters,
    setCompletedScriptedEncounters
  ] = useState<CompletedScriptedEncounters>({})

  const completedScriptedEncountersRef =
    useRef(completedScriptedEncounters)

  const [storyFlags, setStoryFlags] =
    useState<StoryFlags>(() =>
      createStoryFlags()
    )

  const storyFlagsRef = useRef(storyFlags)

  useEffect(() => {
    storyFlagsRef.current = storyFlags
  }, [storyFlags])

  function writeStoryFlags(next: StoryFlags) {
    storyFlagsRef.current = next
    setStoryFlags(next)
  }

  function writeCompletedScriptedEncounters(
    next: CompletedScriptedEncounters
  ) {
    completedScriptedEncountersRef.current =
      next
    setCompletedScriptedEncounters(next)
  }

  const setStoryFlag = useCallback((
    flag: StoryFlag,
    value = true
  ) => {
    const next = setStoryFlagValue(
      storyFlagsRef.current,
      flag,
      value
    )

    storyFlagsRef.current = next
    setStoryFlags(next)
  }, [])

  const getStoryFlag = useCallback((
    flag: StoryFlag
  ) =>
    getStoryFlagValue(storyFlagsRef.current, flag)
  , [])

  const visitOutskirts = useCallback(() => {
    const next = visitOutskirtsFlags(
      storyFlagsRef.current
    )

    storyFlagsRef.current = next
    setStoryFlags(next)
  }, [])

  const sleepingQuartersUnlocked =
    storyFlags.sleepingQuartersUnlocked

  const itemShopUnlocked =
    storyFlags.itemShopUnlocked

  const mayorUnlocked =
    storyFlags.mayorUnlocked

  const mayorRewardClaimed =
    storyFlags.mayorRewardClaimed

  const weaponShopUnlocked =
    storyFlags.weaponShopUnlocked

  const questBoardUnlocked =
    storyFlags.questBoardUnlocked

  const windmillRowUnlocked =
    storyFlags.windmillRowUnlocked

  const townOutskirtsUnlocked =
    storyFlags.townOutskirtsUnlocked

  const setSleepingQuartersUnlocked =
    (unlocked: boolean) =>
      setStoryFlag("sleepingQuartersUnlocked", unlocked)

  const setItemShopUnlocked =
    (unlocked: boolean) =>
      setStoryFlag("itemShopUnlocked", unlocked)

  const setMayorUnlocked =
    (unlocked: boolean) =>
      setStoryFlag("mayorUnlocked", unlocked)

  const setMayorRewardClaimed =
    (claimed: boolean) =>
      setStoryFlag("mayorRewardClaimed", claimed)

  const setWeaponShopUnlocked =
    (unlocked: boolean) =>
      setStoryFlag("weaponShopUnlocked", unlocked)

  const setQuestBoardUnlocked =
    (unlocked: boolean) =>
      setStoryFlag("questBoardUnlocked", unlocked)

  const setWindmillRowUnlocked =
    (unlocked: boolean) =>
      setStoryFlag("windmillRowUnlocked", unlocked)

  const setTownOutskirtsUnlocked =
    (unlocked: boolean) =>
      setStoryFlag("townOutskirtsUnlocked", unlocked)

  const [examinedObjects, setExaminedObjects] =
    useState<string[]>([])

  const examinedObjectsRef =
    useRef(examinedObjects)

  const [deliveredDialogueIds, setDeliveredDialogueIds] =
    useState<string[]>([])

  const deliveredDialogueIdsRef =
    useRef(deliveredDialogueIds)

  const hasDeliveredDialogue = useCallback((
    dialogueId: string
  ) =>
    deliveredDialogueIdsRef.current.includes(
      dialogueId
    )
  , [])

  const completeDialogue = useCallback((
    entry: Pick<
      ConditionalDialogueEntry,
      "id" | "conversationId"
    >
  ) => {
    const next = completeDialogueEntry(
      deliveredDialogueIdsRef.current,
      entry
    )

    deliveredDialogueIdsRef.current = next
    setDeliveredDialogueIds(next)
  }, [])

  function writeExaminedObjects(next: string[]) {
    examinedObjectsRef.current = next
    setExaminedObjects(next)
  }

  function examineObject(objectId: string) {
    if (
      examinedObjectsRef.current.includes(
        objectId
      )
    ) {
      return
    }

    writeExaminedObjects([
      ...examinedObjectsRef.current,
      objectId
    ])
  }

  function registerHeroes(heroes: Unit[]) {
    const byId = new Map(
      recruitedHeroesRef.current.map(
        hero => [hero.id, hero]
      )
    )

    heroes.forEach(hero => {
      byId.set(hero.id, hero)
    })

    writeRecruitedHeroes([...byId.values()])

    writeRelationships(
      registerRelationshipMembers(
        relationshipsRef.current,
        heroes
      )
    )
  }

  function updateHero(
    heroId: string,
    updater: (hero: Unit) => Unit
  ) {

    const hero =
      partyRef.current.find(
        h => h.id === heroId
      ) ??
      recruitedHeroesRef.current.find(
        h => h.id === heroId
      )

    if (!hero) return

    const updated = updater(
      structuredClone(hero)
    )

    if (!updated) return

    writeParty(
      partyRef.current.map(h =>
        h.id === heroId
          ? structuredClone(updated)
          : h
      )
    )

    writeRecruitedHeroes(
      recruitedHeroesRef.current.map(h =>
        h.id === heroId
          ? structuredClone(updated)
          : h
      )
    )

  }

  function commitBattleResults(
    battleUnits: Unit[]
  ) {

    writeParty(
      commitBattleProgress(
        partyRef.current,
        battleUnits
      )
    )

    writeRecruitedHeroes(
      commitBattleProgress(
        recruitedHeroesRef.current,
        battleUnits
      )
    )

  }

  function applyBattleResult(
    result: BattleResult
  ) {
    if (result.outcome !== "victory") {
      commitBattleResults(result.finalUnits)
      return
    }

    commitBattleResults(result.finalUnits)

    if (result.reward) {
      setGold(
        goldRef.current + result.reward.gold
      )

      for (const drop of result.reward.items) {
        addItem(drop.itemId, drop.quantity)
      }
    }

    const keyItemRewards = resolveKeyItemRewards({
      isScripted: result.isScripted,
      locationId: result.locationId,
      encounterId: result.encounterId,
      storyFlags: storyFlagsRef.current,
      inventory: inventoryRef.current
    })

    for (const drop of keyItemRewards) {
      addItem(drop.itemId, drop.quantity)
    }

    if (
      keyItemRewards.some(
        drop => drop.itemId === "goblinKingCrown"
      )
    ) {
      setStoryFlag("goblinKingCrownClaimed", true)
    }

    if (
      result.isScripted
    ) {
      completeScriptedEncounter(
        result.locationId,
        result.encounterId
      )
    }

    markAutosaveCheckpoint()
  }

  function completeScriptedEncounter(
    locationId: string,
    encounterId: string
  ) {
    writeCompletedScriptedEncounters(
      addCompletedScriptedEncounter(
        completedScriptedEncountersRef.current,
        locationId,
        encounterId
      )
    )

    writeStoryFlags(
      unlockTavernForEncounter(
        storyFlagsRef.current,
        locationId,
        encounterId
      )
    )

    markAutosaveCheckpoint()
  }

  function addItem(
    itemId: InventoryId,
    quantity = 1
  ) {

    const next = {
      ...inventoryRef.current,
      [itemId]:
        (inventoryRef.current[itemId] || 0) +
        quantity
    }

    inventoryRef.current = next
    setInventoryState(next)

  }

  function removeItem(
    itemId: InventoryId,
    quantity = 1
  ) {

    const next = {
      ...inventoryRef.current
    }

    const remaining =
      (next[itemId] || 0) - quantity

    if (remaining <= 0) {
      delete next[itemId]
    } else {
      next[itemId] = remaining
    }

    inventoryRef.current = next
    setInventoryState(next)

  }

  function purchase(
    itemId: InventoryId,
    price: number,
    options: { unique?: boolean } = {}
  ): PurchaseOutcome {

    const owned =
      inventoryRef.current[itemId] ?? 0

    const evaluation = evaluatePurchase({
      gold: goldRef.current,
      price,
      owned,
      unique: options.unique ?? false
    })

    if (!evaluation.allowed) {
      return {
        ok: false,
        reason: evaluation.reason
      }
    }

    goldRef.current -= price

    const nextInventory = {
      ...inventoryRef.current,
      [itemId]: owned + 1
    }

    inventoryRef.current = nextInventory
    setGoldState(goldRef.current)
    setInventoryState(nextInventory)

    return { ok: true }
  }

  function purchaseRelic(
    relicId: RelicId
  ): PurchaseOutcome {
    return purchase(
      relicId,
      RelicRegistry[relicId].price,
      { unique: true }
    )
  }

  function collectEquipmentHeroes(): Unit[] {
    const byId = new Map<string, Unit>()

    for (
      const hero of
      recruitedHeroesRef.current
    ) {
      byId.set(hero.id, hero)
    }

    for (const hero of partyRef.current) {
      byId.set(hero.id, hero)
    }

    return [...byId.values()]
  }

  function writeHeroEquipment(
    updated: Unit
  ) {
    const replace = (list: Unit[]) =>
      list.map(hero =>
        hero.id === updated.id
          ? structuredClone(updated)
          : hero
      )

    writeParty(replace(partyRef.current))
    writeRecruitedHeroes(
      replace(recruitedHeroesRef.current)
    )
  }

  function equipRelic(
    heroId: string,
    relicIdValue: string
  ): RelicEquipOutcome {
    const heroes =
      collectEquipmentHeroes()

    const hero = heroes.find(
      candidate =>
        candidate.id === heroId
    )

    if (!hero) {
      return {
        ok: false,
        reason: "hero-missing",
        message:
          "That hero is not in your roster."
      }
    }

    const evaluation =
      evaluateRelicEquip({
        unit: hero,
        relicId: relicIdValue,
        owned:
          inventoryRef.current[
            relicIdValue as InventoryId
          ] ?? 0,
        heroes
      })

    if (!evaluation.allowed) {
      return {
        ok: false,
        reason: evaluation.reason,
        message: evaluation.message
      }
    }

    const relicId =
      relicIdValue as RelicId

    writeHeroEquipment(
      equipRelicOnUnit(hero, relicId)
    )

    return {
      ok: true,
      heroId,
      relicId
    }
  }

  function unequipRelic(
    heroId: string,
    relicIdValue: string
  ): RelicEquipOutcome {
    const heroes =
      collectEquipmentHeroes()

    const hero = heroes.find(
      candidate =>
        candidate.id === heroId
    )

    if (!hero) {
      return {
        ok: false,
        reason: "hero-missing",
        message:
          "That hero is not in your roster."
      }
    }

    if (!isRelicId(relicIdValue)) {
      return {
        ok: false,
        reason: "unknown-relic",
        message:
          "That relic does not exist."
      }
    }

    if (
      !getEquippedRelicIds(hero).includes(
        relicIdValue
      )
    ) {
      return {
        ok: false,
        reason: "not-equipped",
        message: `${hero.name} does not have that relic equipped.`
      }
    }

    writeHeroEquipment(
      unequipRelicFromUnit(
        hero,
        relicIdValue
      )
    )

    return {
      ok: true,
      heroId,
      relicId: relicIdValue
    }
  }

  function useFieldItem(
    itemId: string,
    heroId: string
  ): FieldItemUseResult {

    if (
      !beginFieldItemUse(
        fieldUseGateRef.current
      )
    ) {
      return {
        ok: false,
        reason: "busy",
        message:
          "Finish the current item use first."
      }
    }

    const outcome =
      applyFieldItemUse(
        fieldStateRef.current,
        heroId,
        itemId
      )

    if (!outcome.ok) {
      endFieldItemUse(
        fieldUseGateRef.current
      )
      return outcome
    }

    writeParty(outcome.state.party)
    writeRecruitedHeroes(
      outcome.state.recruitedHeroes
    )

    inventoryRef.current =
      outcome.state.inventory as Inventory

    setInventoryState(
      outcome.state.inventory as Inventory
    )

    return outcome
  }

  function healParty() {

    writeParty(
      restPartyAtInn(partyRef.current)
    )
    writeRecruitedHeroes(
      restPartyAtInn(
        recruitedHeroesRef.current
      )
    )

    markAutosaveCheckpoint()
  }

  const getGameStateSnapshot = useCallback(
    (): GameStateSnapshot =>
      createGameStateSnapshot({
        party: partyRef.current,
        recruitedHeroes:
          recruitedHeroesRef.current,
        relationships:
          relationshipsRef.current,
        gold: goldRef.current,
        inventory: inventoryRef.current,
        storyFlags: storyFlagsRef.current,
        completedScriptedEncounters:
          completedScriptedEncountersRef.current,
        deliveredDialogueIds:
          deliveredDialogueIdsRef.current,
        examinedObjects:
          examinedObjectsRef.current,
        currentLocation:
          currentLocationRef.current,
        playtimeSeconds:
          basePlaytimeSecondsRef.current +
          (Date.now() -
            playtimeStartedAtRef.current) /
            1000
      }),
    []
  )

  const applyGameStateSnapshot = useCallback(
    (snapshot: GameStateSnapshot) => {
    const next = structuredClone(snapshot)
    const nextParty =
      next.party.map(hydrateSavedUnit)
    const nextRecruits =
      next.recruitedHeroes.map(
        hydrateSavedUnit
      )

    partyRef.current = nextParty
    setPartyState(nextParty)

    recruitedHeroesRef.current =
      nextRecruits
    setRecruitedHeroesState(nextRecruits)

    relationshipsRef.current =
      next.relationships
    setRelationshipsState(
      next.relationships
    )

    goldRef.current = next.gold
    setGoldState(next.gold)

    inventoryRef.current = next.inventory
    setInventoryState(next.inventory)

    storyFlagsRef.current = next.storyFlags
    setStoryFlags(next.storyFlags)

    completedScriptedEncountersRef.current =
      next.completedScriptedEncounters
    setCompletedScriptedEncounters(
      next.completedScriptedEncounters
    )

    deliveredDialogueIdsRef.current =
      next.deliveredDialogueIds
    setDeliveredDialogueIds(
      next.deliveredDialogueIds
    )

    examinedObjectsRef.current =
      next.examinedObjects
    setExaminedObjects(next.examinedObjects)

    currentLocationRef.current =
      next.currentLocation
    setCurrentLocationState(
      next.currentLocation
    )

    setSaveBlockers({})
    fieldUseGateRef.current = { busy: false }
    fieldStateRef.current = {
      party: nextParty,
      recruitedHeroes: nextRecruits,
      inventory:
        next.inventory as FieldItemState["inventory"]
    }

    basePlaytimeSecondsRef.current =
      next.playtimeSeconds
    playtimeStartedAtRef.current = Date.now()

      setAutosaveError(null)
    },
    []
  )

  const startNewGame = useCallback(() => {
    applyGameStateSnapshot(
      createFreshGameStateSnapshot()
    )
  }, [applyGameStateSnapshot])

  const saveGame = useCallback(async (
    slot: SaveSlot,
    options: { overwrite?: boolean } = {}
  ): Promise<SaveResult> => {
    if (
      !canUseManualSave(slot, { canSave })
    ) {
      return {
        ok: false,
        reason: "save-not-allowed",
        message:
          "Saving is only available during stable gameplay."
      }
    }

    return saveManager.save(
      slot,
      getGameStateSnapshot(),
      options
    )
  }, [canSave, getGameStateSnapshot, saveManager])

  const loadGame = useCallback(async (
    slot: SaveSlot
  ): Promise<GameLoadResult> => {
    const result = await saveManager.load(slot)

    if (!result.ok) {
      return result
    }

    applyGameStateSnapshot(result.data.game)

    return {
      ok: true,
      location: result.data.currentLocation,
      data: result.data
    }
  }, [applyGameStateSnapshot, saveManager])

  const continueGame = useCallback(
    async (): Promise<GameLoadResult> => {
      const mostRecent =
        await saveManager.getMostRecent()

      if (!mostRecent) {
        return {
          ok: false,
          reason: "missing-save",
          message:
            "There are no saved games to continue."
        }
      }

      return loadGame(mostRecent.slot)
    },
    [loadGame, saveManager]
  )

  const listSaves = useCallback(
    async (): Promise<SaveListEntry[]> =>
      saveManager.list(),
    [saveManager]
  )

  const deleteSave = useCallback(async (
    slot: SaveSlot
  ): Promise<VoidSaveResult> =>
    saveManager.delete(slot),
  [saveManager])

  const clearAllSaves = useCallback(
    async (): Promise<VoidSaveResult> =>
      saveManager.clearAll(),
    [saveManager]
  )

  useEffect(() => {
    if (
      autosaveRevision === 0 ||
      !autosavePendingRef.current ||
      autosaveInFlightRef.current
    ) {
      return
    }

    autosavePendingRef.current = false
    autosaveInFlightRef.current = true

    const snapshot = createGameStateSnapshot({
      party: partyRef.current,
      recruitedHeroes:
        recruitedHeroesRef.current,
      relationships:
        relationshipsRef.current,
      gold: goldRef.current,
      inventory: inventoryRef.current,
      storyFlags: storyFlagsRef.current,
      completedScriptedEncounters:
        completedScriptedEncountersRef.current,
      deliveredDialogueIds:
        deliveredDialogueIdsRef.current,
      examinedObjects:
        examinedObjectsRef.current,
      currentLocation:
        currentLocationRef.current,
      playtimeSeconds:
        basePlaytimeSecondsRef.current +
        (Date.now() -
          playtimeStartedAtRef.current) /
          1000
    })

    saveManager
      .save(
        AUTOSAVE_SLOT,
        snapshot,
        { overwrite: true }
      )
      .then(result => {
        setAutosaveError(
          result.ok ? null : result.message
        )
      })
      .catch(error => {
        setAutosaveError(
          error instanceof Error
            ? error.message
            : "Autosave failed."
        )
      })
      .finally(() => {
        autosaveInFlightRef.current = false

        if (autosavePendingRef.current) {
          scheduleAutosaveFlush()
        }
      })
  }, [
    autosaveRevision,
    scheduleAutosaveFlush,
    saveManager,
    party,
    recruitedHeroes,
    relationships,
    gold,
    inventory,
    storyFlags,
    completedScriptedEncounters,
    deliveredDialogueIds,
    examinedObjects,
    currentLocation
  ])

  return (

    <GameContext.Provider
      value={{

        party,
        setParty,
        updateHero,
        commitBattleResults,
        applyBattleResult,
        completedScriptedEncounters,
        completeScriptedEncounter,

        storyFlags,
        getStoryFlag,
        setStoryFlag,
        visitOutskirts,

        deliveredDialogueIds,
        hasDeliveredDialogue,
        completeDialogue,

        gold,
        setGold,

        inventory,
        addItem,
        removeItem,
        useFieldItem,
        purchase,
        purchaseRelic,
        equipRelic,
        unequipRelic,

        examinedObjects,
        examineObject,

        healParty,

        sleepingQuartersUnlocked,
        setSleepingQuartersUnlocked,

        itemShopUnlocked,
        setItemShopUnlocked,

        mayorUnlocked,
        setMayorUnlocked,

        weaponShopUnlocked,
        setWeaponShopUnlocked,

        questBoardUnlocked,
        setQuestBoardUnlocked,

        windmillRowUnlocked,
        setWindmillRowUnlocked,

        townOutskirtsUnlocked,
        setTownOutskirtsUnlocked,

        mayorRewardClaimed,
        setMayorRewardClaimed,

        relationships,
        setRelationships,

        recruitedHeroes,
        registerHeroes,

        currentLocation,
        setCurrentLocation,

        canSave,
        setSaveBlocker,

        getGameStateSnapshot,
        applyGameStateSnapshot,
        startNewGame,
        saveGame,
        loadGame,
        continueGame,
        listSaves,
        deleteSave,
        clearAllSaves,
        getPlaytimeSeconds,
        autosaveError,

      }}
    >

      {children}

    </GameContext.Provider>

  )

}

export function useGame() {

  const context =
    useContext(GameContext)

  if (!context) {

    throw new Error(
      "useGame must be used inside GameProvider"
    )

  }

  return context

}