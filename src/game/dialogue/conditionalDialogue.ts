import {
  hasCompletedScriptedEncounter,
  type CompletedScriptedEncounters
} from "../../battle/encounters/encounterProgress"
import type {
  EnvironmentalObjectId
} from "../data/EnvironmentalObjectRegistry"
import {
  getStoryFlagValue,
  type StoryFlag,
  type StoryFlags
} from "../state/storyFlags"

export type DialogueLine = {
  speaker: string
  portrait: string
  text: string
}

export type DialogueContext = {
  storyFlags: Readonly<StoryFlags>
  deliveredDialogueIds: readonly string[]
  completedScriptedEncounters:
    Readonly<CompletedScriptedEncounters>
  examinedObjects: readonly string[]
}

export type DialogueCondition =
  | {
      type: "firstConversation"
      conversationId: string
    }
  | {
      type: "repeatConversation"
      conversationId: string
    }
  | {
      type: "storyFlag"
      flag: StoryFlag
    }
  | {
      type: "dialogueDelivered"
      dialogueId: string
    }
  | {
      type: "dialogueNotDelivered"
      dialogueId: string
    }
  | {
      type: "encounterComplete"
      locationId: string
      encounterId: string
    }
  | {
      type: "objectExamined"
      objectId: EnvironmentalObjectId
    }

export type ConditionalDialogueEntry = {
  id: string
  conversationId?: string
  priority: number
  when: readonly DialogueCondition[]
  lines: readonly DialogueLine[]
}

export function createDialogueContext(
  input: DialogueContext
): DialogueContext {
  return input
}

export function hasStoryFlag(
  context: Readonly<DialogueContext>,
  flag: StoryFlag
): boolean {
  return getStoryFlagValue(context.storyFlags, flag)
}

export function hasDeliveredDialogue(
  context: Readonly<DialogueContext>,
  dialogueId: string
): boolean {
  return context.deliveredDialogueIds.includes(
    dialogueId
  )
}

export function hasCompletedEncounter(
  context: Readonly<DialogueContext>,
  locationId: string,
  encounterId: string
): boolean {
  return hasCompletedScriptedEncounter(
    context.completedScriptedEncounters,
    locationId,
    encounterId
  )
}

export function hasExaminedObject(
  context: Readonly<DialogueContext>,
  objectId: EnvironmentalObjectId
): boolean {
  return context.examinedObjects.includes(objectId)
}

export function isFirstConversation(
  context: Readonly<DialogueContext>,
  conversationId: string
): boolean {
  return !hasDeliveredDialogue(
    context,
    conversationId
  )
}

export function isRepeatConversation(
  context: Readonly<DialogueContext>,
  conversationId: string
): boolean {
  return hasDeliveredDialogue(
    context,
    conversationId
  )
}

export function matchesDialogueCondition(
  condition: DialogueCondition,
  context: Readonly<DialogueContext>
): boolean {
  switch (condition.type) {
    case "firstConversation":
      return isFirstConversation(
        context,
        condition.conversationId
      )

    case "repeatConversation":
      return isRepeatConversation(
        context,
        condition.conversationId
      )

    case "storyFlag":
      return hasStoryFlag(
        context,
        condition.flag
      )

    case "dialogueDelivered":
      return hasDeliveredDialogue(
        context,
        condition.dialogueId
      )

    case "dialogueNotDelivered":
      return !hasDeliveredDialogue(
        context,
        condition.dialogueId
      )

    case "encounterComplete":
      return hasCompletedEncounter(
        context,
        condition.locationId,
        condition.encounterId
      )

    case "objectExamined":
      return hasExaminedObject(
        context,
        condition.objectId
      )
  }
}

export function selectDialogue(
  entries: readonly ConditionalDialogueEntry[],
  context: Readonly<DialogueContext>
): ConditionalDialogueEntry | undefined {
  return [...entries]
    .sort((a, b) => b.priority - a.priority)
    .find(entry =>
      entry.when.every(condition =>
        matchesDialogueCondition(
          condition,
          context
        )
      )
    )
}

export function completeDialogueEntry(
  delivered: readonly string[],
  entry: Pick<
    ConditionalDialogueEntry,
    "id" | "conversationId"
  >
): string[] {
  return completeDialogueIds(
    delivered,
    [entry.id, entry.conversationId ?? entry.id]
  )
}

export function completeDialogueIds(
  delivered: readonly string[],
  dialogueIds: readonly string[]
): string[] {
  const next = [...delivered]

  for (const id of dialogueIds) {
    if (!next.includes(id)) {
      next.push(id)
    }
  }

  return next
}
