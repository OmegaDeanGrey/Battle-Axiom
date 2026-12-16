import test from "node:test"
import assert from "node:assert/strict"

import {
  completeDialogueEntry,
  createDialogueContext,
  selectDialogue
} from "../../game/dialogue/conditionalDialogue"
import {
  GATE_GUARD_DIALOGUES,
  GATE_GUARD_DIALOGUE_IDS,
  gateGuardRepeatDialogue
} from "../../game/dialogue/twell/gateGuardConditional"
import { gateGuardDialogue } from "../../game/dialogue/twell/gateGuard"
import {
  INNKEEPER_DIALOGUES,
  INNKEEPER_DIALOGUE_IDS,
  innKeeperRepeatDialogue
} from "../../game/dialogue/twell/innKeeperConditional"
import {
  innDialogue,
  innMorningGreeting,
  innMorningGreetingRepeat,
  selectInnMorningGreeting
} from "../../game/dialogue/twell/innKeeper"
import {
  GARRICK_DIALOGUES,
  GARRICK_DIALOGUE_IDS,
  garrickRewardDialogue
} from "../../game/dialogue/twell/windmillMillerConditional"
import { windmillMillerDialogue } from "../../game/dialogue/twell/windmillMiller"
import {
  addCompletedScriptedEncounter
} from "../encounters/encounterProgress"
import { createStoryFlags } from "../../game/state/storyFlags"

function makeContext(overrides: Record<string, unknown> = {}) {
  return createDialogueContext({
    storyFlags: createStoryFlags(),
    deliveredDialogueIds: [],
    completedScriptedEncounters: {},
    examinedObjects: [],
    ...overrides
  })
}

test("gate guard shows intro once then repeat greeting", () => {
  const first = selectDialogue(GATE_GUARD_DIALOGUES, makeContext())
  assert.ok(first)
  assert.equal(first.id, GATE_GUARD_DIALOGUE_IDS.intro)
  assert.deepEqual(first.lines, gateGuardDialogue)

  const delivered = completeDialogueEntry([], first)
  const repeat = selectDialogue(
    GATE_GUARD_DIALOGUES,
    makeContext({ deliveredDialogueIds: delivered })
  )
  assert.ok(repeat)
  assert.equal(repeat.id, GATE_GUARD_DIALOGUE_IDS.repeat)
  assert.deepEqual(repeat.lines, gateGuardRepeatDialogue)
  assert.equal(repeat.lines[0]?.text, "Welcome back travelers")
})

test("innkeeper shows intro once then repeat greeting and intro is preserved", () => {
  const first = selectDialogue(INNKEEPER_DIALOGUES, makeContext())
  assert.ok(first)
  assert.equal(first.id, INNKEEPER_DIALOGUE_IDS.intro)
  assert.deepEqual(first.lines, innDialogue)

  const delivered = completeDialogueEntry([], first)
  const repeat = selectDialogue(
    INNKEEPER_DIALOGUES,
    makeContext({ deliveredDialogueIds: delivered })
  )
  assert.ok(repeat)
  assert.equal(repeat.id, INNKEEPER_DIALOGUE_IDS.repeat)
  assert.deepEqual(repeat.lines, innKeeperRepeatDialogue)
  assert.equal(
    repeat.lines[0]?.text,
    "Welcome Back friends, take a seat anywhere"
  )
})

test("innkeeper morning greeting invites the party on the first stay only", () => {
  const firstStay = selectInnMorningGreeting({
    firstOvernightStay: true,
    hasSpokenWithMayor: false
  })

  assert.deepEqual(firstStay, innMorningGreeting)
  assert.equal(
    firstStay[0]?.text,
    "Good morning...the Mayor sends word he wants to speak with ye"
  )

  const secondStay = selectInnMorningGreeting({
    firstOvernightStay: false,
    hasSpokenWithMayor: false
  })

  assert.deepEqual(
    secondStay,
    innMorningGreetingRepeat
  )
  assert.notDeepEqual(
    secondStay,
    innMorningGreeting
  )
})

test("innkeeper morning greeting is friendly when the Mayor was already met", () => {
  const firstStayAfterMayor =
    selectInnMorningGreeting({
      firstOvernightStay: true,
      hasSpokenWithMayor: true
    })

  assert.deepEqual(
    firstStayAfterMayor,
    innMorningGreetingRepeat
  )

  const laterStayAfterMayor =
    selectInnMorningGreeting({
      firstOvernightStay: false,
      hasSpokenWithMayor: true
    })

  assert.deepEqual(
    laterStayAfterMayor,
    innMorningGreetingRepeat
  )

  assert.equal(
    innMorningGreetingRepeat[0]?.text,
    "Good morning to ye, friends. I hope ye slept well."
  )
})

test("Garrick reward dialogue requires goblin king defeat and inn crest clue", () => {
  const kingDefeated = addCompletedScriptedEncounter(
    {},
    "twell-outskirts",
    "king-goblin-ambush"
  )

  const onlyKing = selectDialogue(
    GARRICK_DIALOGUES,
    makeContext({ completedScriptedEncounters: kingDefeated })
  )
  assert.equal(onlyKing?.id, GARRICK_DIALOGUE_IDS.intro)

  const onlyClue = selectDialogue(
    GARRICK_DIALOGUES,
    makeContext({ examinedObjects: ["inn-crest"] })
  )
  assert.equal(onlyClue?.id, GARRICK_DIALOGUE_IDS.intro)

  const both = selectDialogue(
    GARRICK_DIALOGUES,
    makeContext({
      completedScriptedEncounters: kingDefeated,
      examinedObjects: ["inn-crest"]
    })
  )
  assert.ok(both)
  assert.equal(both.id, GARRICK_DIALOGUE_IDS.reward)
  assert.deepEqual(both.lines, garrickRewardDialogue)
})

test("Garrick reward dialogue unlocks regardless of condition order and is one-time", () => {
  const kingDefeated = addCompletedScriptedEncounter(
    {},
    "twell-outskirts",
    "king-goblin-ambush"
  )

  // clue then king (same resulting context)
  const clueThenKing = selectDialogue(
    GARRICK_DIALOGUES,
    makeContext({
      examinedObjects: ["inn-crest"],
      completedScriptedEncounters: kingDefeated
    })
  )
  assert.equal(clueThenKing?.id, GARRICK_DIALOGUE_IDS.reward)

  // king then clue
  const kingThenClue = selectDialogue(
    GARRICK_DIALOGUES,
    makeContext({
      completedScriptedEncounters: kingDefeated,
      examinedObjects: ["inn-crest"]
    })
  )
  assert.equal(kingThenClue?.id, GARRICK_DIALOGUE_IDS.reward)

  const delivered = completeDialogueEntry([], {
    id: GARRICK_DIALOGUE_IDS.reward,
    conversationId: "windmillMiller"
  })
  const after = selectDialogue(
    GARRICK_DIALOGUES,
    makeContext({
      completedScriptedEncounters: kingDefeated,
      examinedObjects: ["inn-crest"],
      deliveredDialogueIds: delivered
    })
  )
  assert.equal(after?.id, GARRICK_DIALOGUE_IDS.repeat)
  assert.deepEqual(after?.lines, windmillMillerDialogue)
})

import { isKeyItemId, KeyItemRegistry } from "../../game/data/KeyItemRegistry"
import { isItemId } from "../../game/data/ItemRegistry"
import { isRelicId } from "../../game/data/RelicRegistry"
import { resolveKeyItemRewards } from "../engine/keyItemRewards"

test("Goblin King's Crown is classified as a key item only", () => {
  assert.equal(isKeyItemId("goblinKingCrown"), true)
  assert.equal(isItemId("goblinKingCrown"), false)
  assert.equal(isRelicId("goblinKingCrown"), false)
  assert.equal(KeyItemRegistry.goblinKingCrown.image, "/GoblinKingCrown.png")
})

function crownContext(
  overrides: Partial<Parameters<typeof resolveKeyItemRewards>[0]> = {}
) {
  return {
    isScripted: true,
    locationId: "twell-outskirts",
    encounterId: "king-goblin-ambush",
    storyFlags: createStoryFlags(),
    inventory: {},
    ...overrides
  }
}

test("Goblin King's Crown is resolved as a new reward on first victory", () => {
  assert.deepEqual(resolveKeyItemRewards(crownContext()), [
    { itemId: "goblinKingCrown", quantity: 1 }
  ])
})

test("Goblin King's Crown is not a reward after it has been claimed", () => {
  const claimedFlags = {
    ...createStoryFlags(),
    goblinKingCrownClaimed: true
  }

  assert.deepEqual(
    resolveKeyItemRewards(
      crownContext({ storyFlags: claimedFlags })
    ),
    []
  )

  assert.deepEqual(
    resolveKeyItemRewards(
      crownContext({
        inventory: { goblinKingCrown: 1 }
      })
    ),
    []
  )
})

test("Goblin King's Crown is only a reward for the scripted ambush", () => {
  assert.deepEqual(
    resolveKeyItemRewards(
      crownContext({ isScripted: false })
    ),
    []
  )

  assert.deepEqual(
    resolveKeyItemRewards(
      crownContext({ locationId: "twell-town" })
    ),
    []
  )

  assert.deepEqual(
    resolveKeyItemRewards(
      crownContext({ encounterId: "goblin-road" })
    ),
    []
  )
})
