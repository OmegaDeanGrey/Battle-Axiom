import test from "node:test"
import assert from "node:assert/strict"

import {
  addCompletedScriptedEncounter,
  hasCompletedScriptedEncounter
} from "../encounters/encounterProgress"
import {
  ItemRegistry
} from "../../game/data/ItemRegistry"
import {
  evaluatePurchase
} from "../../game/data/purchaseRules"
import {
  OUTSKIRTS_REVIVAL_CONDITION,
  SEBASTIAN_SHOP_ITEMS,
  getAvailableShopItems,
  getAvailableShopItemsFrom,
  isShopItemAvailable
} from "../../game/data/shopInventory"
import {
  completeDialogueEntry,
  createDialogueContext,
  selectDialogue,
  type ConditionalDialogueEntry,
  type DialogueContext
} from "../../game/dialogue/conditionalDialogue"
import {
  SEBASTIAN_CONVERSATION_ID,
  SEBASTIAN_DIALOGUES,
  SEBASTIAN_DIALOGUE_IDS
} from "../../game/dialogue/twell/sebastianConditional"
import {
  createStoryFlags,
  getStoryFlagValue,
  setStoryFlagValue,
  unlockTavern,
  unlockTavernForEncounter,
  visitOutskirts
} from "../../game/state/storyFlags"

function makeContext(
  overrides: Partial<DialogueContext> = {}
): DialogueContext {
  return createDialogueContext({
    storyFlags: createStoryFlags(),
    deliveredDialogueIds: [],
    completedScriptedEncounters: {},
    examinedObjects: [],
    ...overrides
  })
}

test("story flags update immutably and hydrate from saved data", () => {
  const initial = createStoryFlags()

  assert.equal(
    getStoryFlagValue(initial, "outskirtsVisited"),
    false
  )
  assert.equal(
    getStoryFlagValue(initial, "townOutskirtsUnlocked"),
    false
  )

  const updated = setStoryFlagValue(
    initial,
    "itemShopUnlocked",
    true
  )

  assert.equal(initial.itemShopUnlocked, false)
  assert.equal(
    getStoryFlagValue(updated, "itemShopUnlocked"),
    true
  )
  assert.equal(
    setStoryFlagValue(
      updated,
      "itemShopUnlocked",
      true
    ),
    updated
  )

  assert.deepEqual(
    createStoryFlags({ outskirtsVisited: true }),
    { ...initial, outskirtsVisited: true }
  )
})

test("tavern unlock flag is derived only from the King Goblin encounter", () => {
  const initial = createStoryFlags()

  assert.equal(initial.tavernUnlocked, false)
  assert.equal(
    unlockTavernForEncounter(
      initial,
      "twell-outskirts",
      "random-encounter"
    ),
    initial
  )
  assert.equal(
    unlockTavernForEncounter(
      initial,
      "other-location",
      "king-goblin-ambush"
    ),
    initial
  )

  const unlocked = unlockTavernForEncounter(
    initial,
    "twell-outskirts",
    "king-goblin-ambush"
  )

  assert.equal(initial.tavernUnlocked, false)
  assert.equal(unlocked.tavernUnlocked, true)
  assert.equal(unlockTavern(unlocked), unlocked)
  assert.deepEqual(
    createStoryFlags({ tavernUnlocked: true }),
    { ...initial, tavernUnlocked: true }
  )
})

test("visiting the Outskirts does not complete the King Goblin encounter", () => {
  const flags = visitOutskirts(createStoryFlags())

  assert.equal(
    getStoryFlagValue(flags, "outskirtsVisited"),
    true
  )
  assert.equal(
    getStoryFlagValue(flags, "townOutskirtsUnlocked"),
    false
  )
  assert.equal(
    hasCompletedScriptedEncounter(
      {},
      "twell-outskirts",
      "king-goblin-ambush"
    ),
    false
  )

  const completed = addCompletedScriptedEncounter(
    {},
    "twell-outskirts",
    "king-goblin-ambush"
  )

  assert.equal(
    hasCompletedScriptedEncounter(
      completed,
      "twell-outskirts",
      "king-goblin-ambush"
    ),
    true
  )
  assert.equal(
    getStoryFlagValue(
      createStoryFlags(),
      "outskirtsVisited"
    ),
    false
  )
})

test("Sebastian's first conversation and repeat conversation are selected", () => {
  const first = selectDialogue(
    SEBASTIAN_DIALOGUES,
    makeContext()
  )

  assert.ok(first)
  assert.equal(first.id, SEBASTIAN_DIALOGUE_IDS.intro)
  assert.equal(first.lines.length, 2)

  const delivered =
    completeDialogueEntry([], first)

  assert.deepEqual(delivered, [
    SEBASTIAN_DIALOGUE_IDS.intro,
    SEBASTIAN_CONVERSATION_ID
  ])

  const repeat = selectDialogue(
    SEBASTIAN_DIALOGUES,
    makeContext({ deliveredDialogueIds: delivered })
  )

  assert.ok(repeat)
  assert.equal(repeat.id, SEBASTIAN_DIALOGUE_IDS.repeat)
  assert.deepEqual(repeat.lines, first.lines)
})

test("post-Outskirts dialogue takes priority and is delivered once", () => {
  const deliveredAfterIntro = completeDialogueEntry(
    [],
    {
      id: SEBASTIAN_DIALOGUE_IDS.intro,
      conversationId: SEBASTIAN_CONVERSATION_ID
    }
  )

  const context = makeContext({
    storyFlags: visitOutskirts(createStoryFlags()),
    deliveredDialogueIds: deliveredAfterIntro
  })

  const story = selectDialogue(
    SEBASTIAN_DIALOGUES,
    context
  )

  assert.ok(story)
  assert.equal(
    story.id,
    SEBASTIAN_DIALOGUE_IDS.outskirts
  )
  assert.equal(story.lines.length, 1)
  assert.equal(
    story.lines[0]?.text,
    "By the Axiom, you lot look rough, I have added an item to the shelves...have a look."
  )

  assert.deepEqual(
    context.deliveredDialogueIds,
    deliveredAfterIntro
  )

  const deliveredAfterStory = completeDialogueEntry(
    deliveredAfterIntro,
    story
  )

  assert.ok(
    deliveredAfterStory.includes(
      SEBASTIAN_DIALOGUE_IDS.outskirts
    )
  )

  const next = selectDialogue(
    SEBASTIAN_DIALOGUES,
    makeContext({
      storyFlags: context.storyFlags,
      deliveredDialogueIds: deliveredAfterStory
    })
  )

  assert.ok(next)
  assert.equal(
    next.id,
    SEBASTIAN_DIALOGUE_IDS.repeat
  )
})

test("examining an environmental object unlocks higher-priority dialogue", () => {
  const entries: ConditionalDialogueEntry[] = [
    {
      id: "sign-observation",
      priority: 20,
      when: [
        {
          type: "objectExamined",
          objectId: "twell-welcome-sign"
        }
      ],
      lines: []
    },
    {
      id: "ordinary-repeat",
      priority: 0,
      when: [
        {
          type: "repeatConversation",
          conversationId: "villager"
        }
      ],
      lines: []
    }
  ]

  const before = makeContext({
    deliveredDialogueIds: ["villager"]
  })

  assert.equal(
    selectDialogue(entries, before)?.id,
    "ordinary-repeat"
  )

  const after = makeContext({
    deliveredDialogueIds: ["villager"],
    examinedObjects: ["twell-welcome-sign"]
  })

  assert.equal(
    selectDialogue(entries, after)?.id,
    "sign-observation"
  )
})

test("completed scripted encounters can gate dialogue", () => {
  const entries: ConditionalDialogueEntry[] = [
    {
      id: "after-king-goblin",
      priority: 5,
      when: [
        {
          type: "encounterComplete",
          locationId: "twell-outskirts",
          encounterId: "king-goblin-ambush"
        }
      ],
      lines: []
    },
    {
      id: "fallback",
      priority: 0,
      when: [
        {
          type: "storyFlag",
          flag: "townOutskirtsUnlocked"
        }
      ],
      lines: []
    }
  ]

  const storyFlags = setStoryFlagValue(
    createStoryFlags(),
    "townOutskirtsUnlocked",
    true
  )

  assert.equal(
    selectDialogue(
      entries,
      makeContext({ storyFlags })
    )?.id,
    "fallback"
  )

  const completed = addCompletedScriptedEncounter(
    {},
    "twell-outskirts",
    "king-goblin-ambush"
  )

  assert.equal(
    selectDialogue(
      entries,
      makeContext({
        storyFlags,
        completedScriptedEncounters: completed
      })
    )?.id,
    "after-king-goblin"
  )
})

test("shop listings expose the original items and gate conditional stock", () => {
  const storyFlags = createStoryFlags()
  const shopContext = {
    storyFlags,
    completedScriptedEncounters: {}
  }

  assert.deepEqual(
    getAvailableShopItems("sebastian", shopContext),
    ["potion", "hiPotion", "antidote"]
  )
  assert.deepEqual(
    getAvailableShopItems("sebastian", {
      ...shopContext,
      storyFlags: visitOutskirts(storyFlags)
    }),
    ["potion", "hiPotion", "antidote", "revive"]
  )

  assert.equal(
    isShopItemAvailable(
      OUTSKIRTS_REVIVAL_CONDITION,
      shopContext
    ),
    false
  )
  assert.equal(
    isShopItemAvailable(
      OUTSKIRTS_REVIVAL_CONDITION,
      {
        ...shopContext,
        storyFlags: visitOutskirts(storyFlags)
      }
    ),
    true
  )

  const conditionalConfig = [
    ...SEBASTIAN_SHOP_ITEMS,
    {
      itemId: "antidote" as const,
      condition: OUTSKIRTS_REVIVAL_CONDITION
    }
  ]

  assert.deepEqual(
    getAvailableShopItemsFrom(
      conditionalConfig,
      shopContext
    ),
    ["potion", "hiPotion", "antidote"]
  )
  assert.deepEqual(
    getAvailableShopItemsFrom(
      conditionalConfig,
      {
        ...shopContext,
        storyFlags: visitOutskirts(storyFlags)
      }
    ),
    [
      "potion",
      "hiPotion",
      "antidote",
      "revive",
      "antidote"
    ]
  )
})

test("existing prices and purchase rules are preserved", () => {
  assert.equal(
    `${ItemRegistry.potion.name} - ${ItemRegistry.potion.price}g`,
    "Potion - 10g"
  )
  assert.equal(
    `${ItemRegistry.hiPotion.name} - ${ItemRegistry.hiPotion.price}g`,
    "Hi-Potion - 25g"
  )
  assert.equal(
    `${ItemRegistry.antidote.name} - ${ItemRegistry.antidote.price}g`,
    "Antidote - 5g"
  )

  assert.deepEqual(
    evaluatePurchase({
      gold: 100,
      price: ItemRegistry.potion.price,
      owned: 0,
      unique: false
    }),
    { allowed: true }
  )
  assert.deepEqual(
    evaluatePurchase({
      gold: 9,
      price: ItemRegistry.potion.price,
      owned: 0,
      unique: false
    }),
    { allowed: false, reason: "gold" }
  )
  assert.deepEqual(
    evaluatePurchase({
      gold: 1000,
      price: ItemRegistry.potion.price,
      owned: 1,
      unique: true
    }),
    { allowed: false, reason: "owned" }
  )
})
