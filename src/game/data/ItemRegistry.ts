import type { AbilityEffect } from "../../battle/models/ability"

export type ItemRarity =
  | "common"
  | "uncommon"
  | "rare"
  | "epic"

export type ItemTargetMode =
  | "self"
  | "ally"
  | "none"

export type CombatItemDefinition = {
  targetMode: ItemTargetMode
  allowDefeated?: boolean
  requiresStatusId?: string
  effects: readonly AbilityEffect[]
}

export type ItemDefinition<
  TId extends string = string
> = {
  id: TId
  name: string
  price: number
  image?: string
  description: string
  rarity?: ItemRarity
  combat?: CombatItemDefinition
  combatOnly?: boolean
}

export type ItemId =
  | "potion"
  | "tonic"
  | "antidote"
  | "revive"

export const ItemRegistry: Record<
  ItemId,
  ItemDefinition<ItemId>
> = {
  potion: {
    id: "potion",
    name: "Potion",
    price: 10,
    image: "/Potion.png",
    description: "Restores 50 HP.",
    rarity: "common",
    combat: {
      targetMode: "ally",
      effects: [
        {
          type: "heal",
          amount: 50
        }
      ]
    }
  },

  tonic: {
    id: "tonic",
    name: "Tonic",
    price: 25,
    image: "/Hi-Potion.png",
    description: "Restores 10 AP.",
    rarity: "uncommon",
    combat: {
      targetMode: "ally",
      effects: [
        {
          type: "restoreAp",
          amount: 10
        }
      ]
    }
  },

  antidote: {
    id: "antidote",
    name: "Antidote",
    price: 5,
    image: "/Antidote.png",
    description: "Removes Poison.",
    rarity: "common",
    combat: {
      targetMode: "ally",
      requiresStatusId: "poison",
      effects: [
        {
          type: "removeStatus",
          statusId: "poison"
        }
      ]
    }
  },
  revive: {
    id: "revive",
    name: "Revive",
    price: 120,
    image: "/Revive.png",
    description: "Revives a fallen hero with 25% of their maximum HP.",
    rarity: "rare",
    combat: {
      targetMode: "ally",
      allowDefeated: true,
      effects: [
        {
          type: "revive",
          hpPercent: 0.25
        }
      ]
    }
  }
}

export type ItemInventory = Partial<
  Record<ItemId, number>
>

export function isItemId(
  value: string
): value is ItemId {
  return Object.prototype.hasOwnProperty.call(
    ItemRegistry,
    value
  )
}

export function isBattleConsumable(
  itemId: string
): itemId is ItemId {
  return (
    isItemId(itemId) &&
    Boolean(ItemRegistry[itemId].combat)
  )
}

export function getAvailableBattleItems(
  inventory: Readonly<
    Partial<Record<string, number>>
  >
): ItemId[] {
  return (Object.keys(inventory) as ItemId[])
    .filter(
      itemId =>
        isBattleConsumable(itemId) &&
        (inventory[itemId] ?? 0) > 0
    )
    .sort((a, b) =>
      ItemRegistry[a].name.localeCompare(
        ItemRegistry[b].name
      )
    )
}

export function getItemEffectKinds(
  itemId: ItemId
): AbilityEffect["type"][] {
  return (
    ItemRegistry[itemId].combat?.effects.map(
      effect => effect.type
    ) ?? []
  )
}

export function describeItemEffects(
  itemId: ItemId
): string {
  const combat =
    ItemRegistry[itemId].combat

  if (!combat) return ""

  return combat.effects
    .map(effect => {
      if (effect.type === "heal") {
        return `Restores up to ${effect.amount} HP`
      }
      if (effect.type === "restoreAp") {
        return `Restores up to ${effect.amount} AP`
      }
      if (effect.type === "revive") {
        return `Revives at ${effect.hpPercent * 100}% HP`
      }
      if (effect.type === "removeStatus") {
        return `Removes ${
          effect.statusId === "poison"
            ? "Poison"
            : effect.statusId
        }`
      }

      if (effect.type === "damage") {
        return `Deals ${effect.amount} damage`
      }

      if (effect.type === "applyStatus") {
        return `Applies ${effect.status.name}`
      }

      return ""
    })
    .join(" · ")
}
