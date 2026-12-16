export const DREAM_SPEAKER = "???"

export const DREAM_PORTRAIT = "/DreamVoice.png"

export const OPENING_WHISPERS = [
  "Pssst... you awake?",
  "The inn settles. The candle gutters. Somewhere between waking and dreaming, the room fills with voices."
] as const

export const AMBIENT_LINES = {
  settling:
    "The floorboards answer with a long, slow creak.",
  journey:
    "Outside, the wind changes direction.",
  combat:
    "For a moment, the room feels smaller. Safer.",
  belonging:
    "The candle burns lower. No one moves to put it out."
} as const

export const CLOSING_WHISPER =
  "Goodnight, fellows."
