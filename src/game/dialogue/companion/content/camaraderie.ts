import type { HeroClass } from "./heroClasses"
import type { CompanionExchange } from "./interclass"

function ensembleExchange(
  heroClass: HeroClass,
  lines: readonly [
    string,
    string,
    string
  ]
): CompanionExchange {
  return {
    id: `same-ensemble:${heroClass}`,
    lines: lines.map(text => ({
      speakerClass: heroClass,
      text
    }))
  }
}

export const SAME_CLASS_ENSEMBLE_EXCHANGES: Readonly<
  Record<HeroClass, CompanionExchange>
> = {
  Knight: ensembleExchange(
    "Knight",
    [
      "Two shields is a wall. Three is a proper formation.",
      "And three tired knights is still a formation, as long as we don't fall over.",
      "Then we hold the room together. First watch shared, none of us alone."
    ]
  ),

  Priest: ensembleExchange(
    "Priest",
    [
      "Did either of you feel the prayer catch tonight?",
      "Mine caught on something. I don't know what.",
      "Then we'll keep praying until the words find their way through."
    ]
  ),

  Rogue: ensembleExchange(
    "Rogue",
    [
      "Three sets of eyes on one inn room. Feels excessive.",
      "Feels professional. There's a difference.",
      "Fine. I'll take the door, you take the window, and whoever's left takes the shadows."
    ]
  ),

  Mage: ensembleExchange(
    "Mage",
    [
      "The hum is different when we're all listening.",
      "Louder. Or maybe clearer. I can't decide.",
      "Then we'll test it in the morning. Carefully. With notes."
    ]
  ),

  "Elven Ranger": ensembleExchange(
    "Elven Ranger",
    [
      "The wind has been circling this room all night.",
      "Circling, not entering. It's waiting for something.",
      "Then we wait too. Quietly. The forest will speak when it's ready."
    ]
  ),

  Fairy: ensembleExchange(
    "Fairy",
    [
      "Three of us, and the candle still won't sit still.",
      "It's excited. We're exciting.",
      "Then let's not disappoint it. I'll keep the light warm."
    ]
  ),

  Witch: ensembleExchange(
    "Witch",
    [
      "Three witches under one roof. The omens must be laughing.",
      "Let them. Laughter is better than the alternative.",
      "Agreed. We'll read the cards together in the morning, and no one reads alone."
    ]
  ),

  Summoner: ensembleExchange(
    "Summoner",
    [
      "The spirits are crowding the doorway now.",
      "They're curious. We're a strange little circle.",
      "Then let them watch. A circle this small should be proud of its company."
    ]
  ),

  "Baby Dragon": ensembleExchange(
    "Baby Dragon",
    [
      "*two small heads bump together, then turn to the third*",
      "*a chorus of chirps, each trying to outdo the other*",
      "*three tails thump the floor in an uneven, satisfied rhythm*"
    ]
  )
}

export const FALLBACK_SAME_CLASS_ENSEMBLE_EXCHANGE: CompanionExchange = {
  id: "same-ensemble:fallback",
  lines: [
    {
      speakerClass: "Knight",
      text: "We've all noticed the same thing, haven't we."
    },
    {
      speakerClass: "Knight",
      text: "And we've all been polite enough not to say it first."
    },
    {
      speakerClass: "Knight",
      text: "Then let's be impolite together. It's warmer that way."
    }
  ]
}

export const INCLUSION_LINES: Readonly<
  Record<HeroClass, readonly string[]>
> = {
  Knight: [
    "I don't share your discipline, but I know what it looks like when two people trust each other's training. Count me in the line."
  ],
  Priest: [
    "There's a kind of faith in that exchange. I'll keep a light for all three of us."
  ],
  Rogue: [
    "You two already have your own language. Good. I'll learn the parts that keep us alive."
  ],
  Mage: [
    "You two sound like two halves of the same argument. I'd like to hear the rest."
  ],
  "Elven Ranger": [
    "Your bond has roots. I can respect that. Just leave room for one more in the shade."
  ],
  Fairy: [
    "You two glow when you agree. It's nice. I'll help keep it bright."
  ],
  Witch: [
    "Shared craft is a rare thing. I'll try not to curse it."
  ],
  Summoner: [
    "Two voices calling the same name is stronger than one. I'll add mine."
  ],
  "Baby Dragon": [
    "*wriggles between the pair, tail wagging, and refuses to be left out*"
  ]
}

export const FALLBACK_INCLUSION_LINES = [
  "I may not share your discipline, but I know good company when I see it. Count me in."
] as const

export function getSameClassEnsembleExchange(
  heroClass: string
): CompanionExchange | undefined {
  return SAME_CLASS_ENSEMBLE_EXCHANGES[
    heroClass as HeroClass
  ]
}

export function getInclusionLines(
  heroClass: string
): readonly string[] {
  return (
    INCLUSION_LINES[
      heroClass as HeroClass
    ] ?? FALLBACK_INCLUSION_LINES
  )
}
