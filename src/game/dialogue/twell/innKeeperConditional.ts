import type { ConditionalDialogueEntry } from "../conditionalDialogue"
import { innDialogue } from "./innKeeper"

export const INNKEEPER_CONVERSATION_ID = "innkeeper"

export const INNKEEPER_DIALOGUE_IDS = {
  intro: "innkeeper.intro",
  repeat: "innkeeper.repeat"
} as const

export const innKeeperRepeatDialogue = [
  {
    speaker: "InnKeeper",
    portrait: "/TwellInnkeeper.png",
    text: "Welcome Back friends, take a seat anywhere"
  }
] as const

export const INNKEEPER_DIALOGUES: readonly ConditionalDialogueEntry[] = [
  {
    id: INNKEEPER_DIALOGUE_IDS.intro,
    conversationId: INNKEEPER_CONVERSATION_ID,
    priority: 10,
    when: [
      {
        type: "firstConversation",
        conversationId: INNKEEPER_CONVERSATION_ID
      }
    ],
    lines: innDialogue
  },
  {
    id: INNKEEPER_DIALOGUE_IDS.repeat,
    conversationId: INNKEEPER_CONVERSATION_ID,
    priority: 0,
    when: [
      {
        type: "repeatConversation",
        conversationId: INNKEEPER_CONVERSATION_ID
      }
    ],
    lines: innKeeperRepeatDialogue
  }
]
