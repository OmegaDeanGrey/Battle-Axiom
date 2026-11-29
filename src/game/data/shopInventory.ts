import {
  hasCompletedScriptedEncounter,
  type CompletedScriptedEncounters
} from "../../battle/encounters/encounterProgress"
import type {
  EncounterId,
  LocationId
} from "../../battle/encounters/encounterTypes"
import {
  getStoryFlagValue,
  type StoryFlag,
  type StoryFlags
} from "../state/storyFlags"
import type { ItemId } from "./ItemRegistry"

export type ShopId = "sebastian"

export type ShopItemContext = {
  storyFlags: Readonly<StoryFlags>
  completedScriptedEncounters:
    Readonly<CompletedScriptedEncounters>
}

export type ShopItemCondition =
  | { type: "always" }
  | {
      type: "storyFlag"
      flag: StoryFlag
    }
  | {
      type: "encounterComplete"
      locationId: LocationId
      encounterId: EncounterId
    }

export type ShopItemListing = {
  itemId: ItemId
  condition: ShopItemCondition
}

export const OUTSKIRTS_REVIVAL_CONDITION:
  ShopItemCondition = {
  type: "storyFlag",
  flag: "outskirtsVisited"
}

export type ShopInventoryConfig =
  readonly ShopItemListing[]

export const SEBASTIAN_SHOP_ITEMS:
  ShopInventoryConfig = [
  {
    itemId: "potion",
    condition: { type: "always" }
  },
  {
    itemId: "hiPotion",
    condition: { type: "always" }
  },
  {
    itemId: "antidote",
    condition: { type: "always" }
  },
  {
    itemId: "revive",
    condition: OUTSKIRTS_REVIVAL_CONDITION
  }
]

export const SHOP_INVENTORIES:
  Readonly<Record<ShopId, ShopInventoryConfig>> = {
  sebastian: SEBASTIAN_SHOP_ITEMS
}



export function isShopItemAvailable(
  condition: ShopItemCondition,
  context: Readonly<ShopItemContext>
): boolean {
  switch (condition.type) {
    case "always":
      return true

    case "storyFlag":
      return getStoryFlagValue(
        context.storyFlags,
        condition.flag
      )

    case "encounterComplete":
      return hasCompletedScriptedEncounter(
        context.completedScriptedEncounters,
        condition.locationId,
        condition.encounterId
      )
  }
}

export function getAvailableShopItemsFrom(
  config: ShopInventoryConfig,
  context: Readonly<ShopItemContext>
): ItemId[] {
  return config
    .filter(listing =>
      isShopItemAvailable(
        listing.condition,
        context
      )
    )
    .map(listing => listing.itemId)
}

export function getAvailableShopItems(
  shopId: ShopId,
  context: Readonly<ShopItemContext>
): ItemId[] {
  return getAvailableShopItemsFrom(
    SHOP_INVENTORIES[shopId],
    context
  )
}
