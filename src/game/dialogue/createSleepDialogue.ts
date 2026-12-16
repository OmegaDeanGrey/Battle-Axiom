import type { Unit } from "../../battle/models/unit"
import type { DialogueLine } from "./conditionalDialogue"
import {
  createFirstNightCompanionScene
} from "./companion/companionDialogue"

export function createSleepDialogue(
  party: readonly Unit[]
): DialogueLine[] {
  return createFirstNightCompanionScene(
    party
  ).lines
}
