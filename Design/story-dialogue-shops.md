# Story Flags, Conditional Dialogue, and Conditional Shop Stock

## Overview

Story progression is data-driven and session-scoped. GameContext owns a single
typed `StoryFlags` record; dialogue and shop availability read from pure
configuration files instead of hardcoded component branches.

Key files:

- `src/game/state/storyFlags.ts` — `StoryFlag`, `StoryFlags`, and pure helpers.
- `src/game/context/GameContext.tsx` — central state, `getStoryFlag`,
  `setStoryFlag`, `visitOutskirts`, `hasDeliveredDialogue`, `completeDialogue`,
  `examinedObjects`, `completedScriptedEncounters`.
- `src/game/dialogue/conditionalDialogue.ts` — conditions, priority selection,
  and delivery tracking.
- `src/game/dialogue/twell/sebastianConditional.ts` — first demonstration.
- `src/game/data/shopInventory.ts` — shop listings and availability rules.
- `src/battle/test/storyDialogueShop.test.ts` — deterministic coverage.

`outskirtsVisited` is set when the player enters `/battle/twell-outskirts`
(`BattleScreen` in `src/App.tsx`), before any battle result is applied. The
King Goblin defeat remains recorded in `completedScriptedEncounters` via
`applyBattleResult` → `completeScriptedEncounter`. Completing that encounter
also derives the separate `tavernUnlocked` flag through
`unlockTavernForEncounter`; this is an unlock marker, not a duplicate defeat
record. Losing the battle still leaves `outskirtsVisited` set.

All state persists for the current React session (route changes included). No
localStorage save/load exists yet. `createStoryFlags(saved)` accepts a partial
record so a future save layer can hydrate flags without touching call sites.

## 1. Add a story flag

1. Add the id to the `StoryFlag` union in
   `src/game/state/storyFlags.ts`.
2. Add its default (`false`) to `INITIAL_STORY_FLAGS` and to
   `createStoryFlags`.
3. Update it through GameContext. The old named boolean setters remain
   available and now delegate to the same record.

```ts
export type StoryFlag =
  | "townOutskirtsUnlocked"
  | "newStoryFlag"

const INITIAL_STORY_FLAGS: StoryFlags = {
  townOutskirtsUnlocked: false,
  newStoryFlag: false
}
```

```ts
setStoryFlag("newStoryFlag", true)
if (getStoryFlag("newStoryFlag")) {
  showStoryUI()
}
```

Setting a flag to its current value returns the same record, so repeated
calls do not cause extra renders.

## 2. Add conditional NPC dialogue

Create a config beside the NPC's existing dialogue file and use
`ConditionalDialogueEntry`. Higher `priority` wins when several entries match.
All conditions on one entry must match.

```ts
import type {
  ConditionalDialogueEntry
} from "../conditionalDialogue"
import { existingNpcDialogue } from "./existingNpc"

export const NPC_DIALOGUES:
  readonly ConditionalDialogueEntry[] = [
  {
    id: "npc.newStory",
    conversationId: "npc",
    priority: 100,
    when: [
      { type: "storyFlag", flag: "newStoryFlag" },
      {
        type: "dialogueNotDelivered",
        dialogueId: "npc.newStory"
      }
    ],
    lines: existingNpcDialogue
  },
  {
    id: "npc.intro",
    conversationId: "npc",
    priority: 10,
    when: [
      {
        type: "firstConversation",
        conversationId: "npc"
      }
    ],
    lines: existingNpcDialogue
  },
  {
    id: "npc.repeat",
    conversationId: "npc",
    priority: 0,
    when: [
      {
        type: "repeatConversation",
        conversationId: "npc"
      }
    ],
    lines: existingNpcDialogue
  }
]
```

Then select once when the player speaks to the NPC:

```ts
const entry = selectDialogue(
  NPC_DIALOGUES,
  createDialogueContext({
    storyFlags,
    deliveredDialogueIds,
    completedScriptedEncounters,
    examinedObjects
  })
)
```

Call `completeDialogue(entry)` only from the **last Continue** of the selected
lines. Opening the modal or advancing an earlier line does not record the
dialogue as delivered. `conversationId` makes the first/repeat switch work
even when a story entry was the hero's first conversation with that NPC.

Supported conditions:

| Condition | Meaning |
| --- | --- |
| `firstConversation` | Conversation id has never been delivered. |
| `repeatConversation` | Conversation id has been delivered. |
| `storyFlag` | A typed `StoryFlag` is true. |
| `dialogueDelivered` | A specific dialogue id has been delivered. |
| `dialogueNotDelivered` | A specific dialogue id has not been delivered. |
| `encounterComplete` | A scripted encounter id is recorded for a location. |
| `objectExamined` | An environmental object has been examined. |

Sebastian's exact post-Outskirts line is the working example in
`sebastianConditional.ts`; no other new dialogue text has been authored.

## 3. Reference discovered environmental objects

`examineObject` in GameContext records an object id the first time its
examination modal is shown. Use the ids declared in
`src/game/data/EnvironmentalObjectRegistry.ts`:

```ts
{
  id: "npc.afterSign",
  priority: 50,
  when: [
    {
      type: "objectExamined",
      objectId: "twell-welcome-sign"
    }
  ],
  lines: existingNpcDialogue
}
```

This is a prerequisite gate only; it does not create or change lore text. The
registry's `firstTimeDescription` remains the separate first-look text shown by
`EnvironmentalExaminationModal`.

## 4. Add conditionally available shop item

1. Add the id to `ItemId` and a definition to `ItemRegistry` (name, price,
   image, description, effects). Prices and labels always come from the
   registry.
2. Add a listing to `SEBASTIAN_SHOP_ITEMS` in
   `src/game/data/shopInventory.ts`.

Always available:

```ts
{
  itemId: "potion",
  condition: { type: "always" }
}
```

Conditionally available:

```ts
{
  itemId: "revive",
  condition: OUTSKIRTS_REVIVAL_CONDITION
}
```

Revive's name, artwork, price, and 25% HP restoration are defined in
`ItemRegistry`. `OUTSKIRTS_REVIVAL_CONDITION` is exported as
`{ type: "storyFlag", flag: "outskirtsVisited" }`. Any other typed flag or an
`encounterComplete` condition can be used for future listings.

`LocationModal` renders `ItemRegistry[itemId].name` and `.price` for every
available listing and keeps the existing `purchase(itemId, price)` transaction.
Button ids follow `twell-${itemId}`; add a CSS rule only if the new item needs
a fixed position. No weapon or armor equipment system is introduced.

Revival mechanics are implemented in combat and in the field; see the
"Revive — implemented" section in `Design/items.md`.
