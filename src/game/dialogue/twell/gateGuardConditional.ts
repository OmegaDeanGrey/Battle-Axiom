import type { ConditionalDialogueEntry } from "../conditionalDialogue"
import { gateGuardDialogue } from "./gateGuard"

export const GATE_GUARD_CONVERSATION_ID = "gateGuard"

export const GATE_GUARD_DIALOGUE_IDS = {
  intro: "gate-guard.intro",
  repeat: "gate-guard.repeat"
} as const

export const gateGuardRepeatDialogue = [
  {
    speaker: "Gate Guard",
    portrait: "/TwellGateGuard.png",
    text: "Welcome back travelers"
  }
] as const

export const GATE_GUARD_DIALOGUES: readonly ConditionalDialogueEntry[] = [
  {
    id: GATE_GUARD_DIALOGUE_IDS.intro,
    conversationId: GATE_GUARD_CONVERSATION_ID,
    priority: 10,
    when: [
      {
        type: "firstConversation",
        conversationId: GATE_GUARD_CONVERSATION_ID
      }
    ],
    lines: gateGuardDialogue
  },
  {
    id: GATE_GUARD_DIALOGUE_IDS.repeat,
    conversationId: GATE_GUARD_CONVERSATION_ID,
    priority: 0,
    when: [
      {
        type: "repeatConversation",
        conversationId: GATE_GUARD_CONVERSATION_ID
      }
    ],
    lines: gateGuardRepeatDialogue
  }
]
