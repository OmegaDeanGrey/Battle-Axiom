import type { HeroClass } from "./heroClasses"
import type { CompanionExchange } from "./interclass"

function sameClassExchange(
  heroClass: HeroClass,
  firstText: string,
  secondText: string
): CompanionExchange {
  return {
    id: `same:${heroClass}`,
    lines: [
      {
        speakerClass: heroClass,
        text: firstText
      },
      {
        speakerClass: heroClass,
        text: secondText
      }
    ]
  }
}

export const SAME_CLASS_EXCHANGES: Readonly<
  Record<HeroClass, CompanionExchange>
> = {
  Knight: sameClassExchange(
    "Knight",
    "You take the door. I'll take the window.",
    "And if either one opens, we both wake. That's the agreement."
  ),

  Priest: sameClassExchange(
    "Priest",
    "Did your prayer feel answered tonight?",
    "No. But yours steadied me, and that counts."
  ),

  Rogue: sameClassExchange(
    "Rogue",
    "You counted the coins wrong.",
    "I counted them exactly right. That's why I'm sleeping with one eye open."
  ),

  Mage: sameClassExchange(
    "Mage",
    "The same spell won't work twice.",
    "Then we'll learn two. I'll take the theory; you take the reckless part."
  ),

  "Elven Ranger": sameClassExchange(
    "Elven Ranger",
    "The wind changed.",
    "I know. I heard it first—but I'm glad you heard it too."
  ),

  Fairy: sameClassExchange(
    "Fairy",
    "You glow when you're worried.",
    "Then stand closer. Between us, the dark has less room."
  ),

  Witch: sameClassExchange(
    "Witch",
    "Don't read my cards.",
    "Then stop leaving them face up. Or deal me in next time."
  ),

  Summoner: sameClassExchange(
    "Summoner",
    "Your spirit keeps following mine.",
    "Maybe it likes the company. Mine does."
  ),

  "Baby Dragon": sameClassExchange(
    "Baby Dragon",
    "*two small heads bump together*",
    "*a sleepy, satisfied rumble, then both curl up at once*"
  )
}

export const FALLBACK_SAME_CLASS_EXCHANGE: CompanionExchange = {
  id: "same:fallback",
  lines: [
    {
      speakerClass: "Knight",
      text: "You noticed it too."
    },
    {
      speakerClass: "Knight",
      text: "I noticed. I just didn't want to say it first."
    }
  ]
}

export function getSameClassExchange(
  heroClass: string
): CompanionExchange | undefined {
  return SAME_CLASS_EXCHANGES[
    heroClass as HeroClass
  ]
}
