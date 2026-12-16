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

}

const GameContext =
  createContext<
    GameContextType | undefined
  >(undefined)

export function GameProvider({
  children
}: {
  children: React.ReactNode
}) {

  const [party, setParty] =
    useState<Unit[]>([])

  const [relationships, setRelationships] =
  useState<Relationship[]>([])

  const [recruitedHeroes, setRecruitedHeroes] =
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

  useEffect(() => {
    partyRef.current = party
    recruitedHeroesRef.current =
      recruitedHeroes
  }, [party, recruitedHeroes])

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

  function setGold(nextGold: number) {
    goldRef.current = nextGold
    setGoldState(nextGold)
  }

  const [
    completedScriptedEncounters,
    setCompletedScriptedEncounters
  ] = useState<CompletedScriptedEncounters>({})

  const [storyFlags, setStoryFlags] =
    useState<StoryFlags>(() =>
      createStoryFlags()
    )

  const storyFlagsRef = useRef(storyFlags)

  useEffect(() => {
    storyFlagsRef.current = storyFlags
  }, [storyFlags])

  const setStoryFlag = useCallback((
    flag: StoryFlag,
    value = true
  ) => {
    setStoryFlags(prev =>
      setStoryFlagValue(prev, flag, value)
    )
  }, [])

  const getStoryFlag = useCallback((
    flag: StoryFlag
  ) =>
    getStoryFlagValue(storyFlags, flag)
  , [storyFlags])

  const visitOutskirts = useCallback(() => {
    setStoryFlags(prev =>
      visitOutskirtsFlags(prev)
    )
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

  const [deliveredDialogueIds, setDeliveredDialogueIds] =
    useState<string[]>([])

  const hasDeliveredDialogue = useCallback((
    dialogueId: string
  ) =>
    deliveredDialogueIds.includes(dialogueId)
  , [deliveredDialogueIds])

  const completeDialogue = useCallback((
    entry: Pick<
      ConditionalDialogueEntry,
      "id" | "conversationId"
    >
  ) => {
    setDeliveredDialogueIds(prev =>
      completeDialogueEntry(prev, entry)
    )
  }, [])

  function examineObject(objectId: string) {
    setExaminedObjects(prev =>
      prev.includes(objectId)
        ? prev
        : [...prev, objectId]
    )
  }

  function registerHeroes(heroes: Unit[]) {
  setRecruitedHeroes(prev => {
    const byId = new Map(
      prev.map(hero => [hero.id, hero])
    )

    heroes.forEach(hero => {
      byId.set(hero.id, hero)
    })

    return [...byId.values()]
  })

  setRelationships(prev =>
    registerRelationshipMembers(prev, heroes)
  )
}

  function updateHero(
    heroId: string,
    updater: (hero: Unit) => Unit
  ) {

    const hero =
      party.find(h => h.id === heroId) ??
      recruitedHeroes.find(
        h => h.id === heroId
      )

    if (!hero) return

    const updated = updater(
      structuredClone(hero)
    )

    if (!updated) return

    setParty(prev =>
      prev.map(h =>
        h.id === heroId ? updated : h
      )
    )

    setRecruitedHeroes(prev =>
      prev.map(h =>
        h.id === heroId ? updated : h
      )
    )

  }

  function commitBattleResults(
    battleUnits: Unit[]
  ) {

    setParty(prev =>
      commitBattleProgress(prev, battleUnits)
    )

    setRecruitedHeroes(prev =>
      commitBattleProgress(prev, battleUnits)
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
  }

  function completeScriptedEncounter(
    locationId: string,
    encounterId: string
  ) {
    setCompletedScriptedEncounters(previous =>
      addCompletedScriptedEncounter(
        previous,
        locationId,
        encounterId
      )
    )

    setStoryFlags(previous =>
      unlockTavernForEncounter(
        previous,
        locationId,
        encounterId
      )
    )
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

    partyRef.current = replace(
      partyRef.current
    )
    recruitedHeroesRef.current =
      replace(recruitedHeroesRef.current)

    setParty(prev => replace(prev))
    setRecruitedHeroes(prev =>
      replace(prev)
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

    const updatedHero =
      outcome.state.party.find(
        unit => unit.id === heroId
      )

    fieldStateRef.current = outcome.state

    if (updatedHero) {
      setParty(prev =>
        prev.map(unit =>
          unit.id === heroId
            ? structuredClone(updatedHero)
            : unit
        )
      )

      setRecruitedHeroes(prev =>
        prev.map(unit =>
          unit.id === heroId
            ? structuredClone(updatedHero)
            : unit
        )
      )
    }

    inventoryRef.current =
      outcome.state.inventory as Inventory

    setInventoryState(
      outcome.state.inventory as Inventory
    )

    return outcome
  }

  function healParty() {

    setParty(prev => restPartyAtInn(prev))
    setRecruitedHeroes(prev => restPartyAtInn(prev))

  }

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