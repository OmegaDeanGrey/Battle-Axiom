import type { ConditionalDialogueEntry } from "../conditionalDialogue"
import { windmillMillerDialogue } from "./windmillMiller"

export const GARRICK_CONVERSATION_ID = "windmillMiller"

export const GARRICK_DIALOGUE_IDS = {
  reward: "garrick.reward",
  intro: "garrick.intro",
  repeat: "garrick.repeat"
} as const

export const garrickRewardDialogue = [
  {
    speaker: "Miller Garrick",
    portrait: "/MillerGarrick.png",
    text: "Oh, is that the Goblin King's Crown??"
  },
  {
    speaker: "Miller Garrick",
    portrait: "/MillerGarrick.png",
    text: "Yes I was aware of the vile creature"
  },
  {
    speaker: "Miller Garrick",
    portrait: "/MillerGarrick.png",
    text: "For helping out village in such a way you deserve a reward."
  },
  {
    speaker: "Miller Garrick",
    portrait: "/MillerGarrick.png",
    text: "In my house you will find something you may indeed enjoy"
  }
] as const

export const GARRICK_DIALOGUES: readonly ConditionalDialogueEntry[] = [
  {
    id: GARRICK_DIALOGUE_IDS.reward,
    conversationId: GARRICK_CONVERSATION_ID,
    priority: 100,
    when: [
      {
        type: "encounterComplete",
        locationId: "twell-outskirts",
        encounterId: "king-goblin-ambush"
      },
      {
        type: "objectExamined",
        objectId: "inn-crest"
      },
      {
        type: "dialogueNotDelivered",
        dialogueId: GARRICK_DIALOGUE_IDS.reward
      }
    ],
    lines: garrickRewardDialogue
  },
  {
    id: GARRICK_DIALOGUE_IDS.intro,
    conversationId: GARRICK_CONVERSATION_ID,
    priority: 10,
    when: [
      {
        type: "firstConversation",
        conversationId: GARRICK_CONVERSATION_ID
      }
    ],
    lines: windmillMillerDialogue
  },
  {
    id: GARRICK_DIALOGUE_IDS.repeat,
    conversationId: GARRICK_CONVERSATION_ID,
    priority: 0,
    when: [
      {
        type: "repeatConversation",
        conversationId: GARRICK_CONVERSATION_ID
      }
    ],
    lines: windmillMillerDialogue
  }
]
