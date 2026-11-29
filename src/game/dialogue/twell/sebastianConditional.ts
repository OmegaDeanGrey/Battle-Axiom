import type {
  ConditionalDialogueEntry
} from "../conditionalDialogue"
import {
  sebastianDialogue
} from "./sebastian"

export const SEBASTIAN_CONVERSATION_ID =
  "sebastian"

export const SEBASTIAN_DIALOGUE_IDS = {
  outskirts: "sebastian.outskirts",
  intro: "sebastian.intro",
  repeat: "sebastian.repeat"
} as const

export const SEBASTIAN_DIALOGUES:
  readonly ConditionalDialogueEntry[] = [
  {
    id: SEBASTIAN_DIALOGUE_IDS.outskirts,
    conversationId: SEBASTIAN_CONVERSATION_ID,
    priority: 100,
    when: [
      {
        type: "storyFlag",
        flag: "outskirtsVisited"
      },
      {
        type: "dialogueNotDelivered",
        dialogueId:
          SEBASTIAN_DIALOGUE_IDS.outskirts
      }
    ],
    lines: [
      {
        speaker: "Sebastian",
        portrait: "/Sebastian.png",
        text:
          "By the Axiom, you lot look rough, I have added an item to the shelves...have a look."
      }
    ]
  },
  {
    id: SEBASTIAN_DIALOGUE_IDS.intro,
    conversationId: SEBASTIAN_CONVERSATION_ID,
    priority: 10,
    when: [
      {
        type: "firstConversation",
        conversationId:
          SEBASTIAN_CONVERSATION_ID
      }
    ],
    lines: sebastianDialogue
  },
  {
    id: SEBASTIAN_DIALOGUE_IDS.repeat,
    conversationId: SEBASTIAN_CONVERSATION_ID,
    priority: 0,
    when: [
      {
        type: "repeatConversation",
        conversationId:
          SEBASTIAN_CONVERSATION_ID
      }
    ],
    lines: sebastianDialogue
  }
]
