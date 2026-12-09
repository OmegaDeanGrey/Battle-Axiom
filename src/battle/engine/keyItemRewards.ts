import type { KeyItemId } from "../../game/data/KeyItemRegistry"
import {
  getStoryFlagValue,
  type StoryFlags
} from "../../game/state/storyFlags"

export type KeyItemRewardDrop = {
  itemId: KeyItemId
  quantity: number
}

export type KeyItemRewardContext = {
  isScripted: boolean
  locationId: string
  encounterId: string
  storyFlags: Readonly<StoryFlags>
  inventory: Partial<Record<KeyItemId, number>>
}

export function resolveKeyItemRewards(
  context: KeyItemRewardContext
): KeyItemRewardDrop[] {
  const {
    isScripted,
    locationId,
    encounterId,
    storyFlags,
    inventory
  } = context

  if (
    isScripted &&
    locationId === "twell-outskirts" &&
    encounterId === "king-goblin-ambush" &&
    !getStoryFlagValue(
      storyFlags,
      "goblinKingCrownClaimed"
    ) &&
    (inventory.goblinKingCrown ?? 0) === 0
  ) {
    return [
      {
        itemId: "goblinKingCrown",
        quantity: 1
      }
    ]
  }

  return []
}
