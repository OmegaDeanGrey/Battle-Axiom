import {
  compareHeroClasses,
  type HeroClass
} from "./heroClasses"

export type ExchangeLine = {
  speakerClass: HeroClass
  text: string
}

export type CompanionExchange = {
  id: string
  lines: readonly ExchangeLine[]
}

function exchange(
  first: HeroClass,
  second: HeroClass,
  firstText: string,
  secondText: string
): CompanionExchange {
  return {
    id: `${first}|${second}`,
    lines: [
      {
        speakerClass: first,
        text: firstText
      },
      {
        speakerClass: second,
        text: secondText
      }
    ]
  }
}

export const INTERCLASS_EXCHANGES: Readonly<
  Record<string, CompanionExchange>
> = {
  "Knight|Priest": exchange(
    "Knight",
    "Priest",
    "You barely ate tonight. Even faith needs bread.",
    "I was praying for the ones we haven't met yet. I'll eat now."
  ),

  "Knight|Rogue": exchange(
    "Knight",
    "Rogue",
    "You checked the door three times.",
    "And you counted my checks. One of us should sleep."
  ),

  "Knight|Mage": exchange(
    "Knight",
    "Mage",
    "That humming in the walls. Can you hear it?",
    "I can. I've been pretending I can't."
  ),

  "Knight|Elven Ranger": exchange(
    "Knight",
    "Elven Ranger",
    "You keep watching the window.",
    "Something out there keeps watching back."
  ),

  "Knight|Fairy": exchange(
    "Knight",
    "Fairy",
    "You're trembling.",
    "The candle is. I'm just keeping it company."
  ),

  "Knight|Witch": exchange(
    "Knight",
    "Witch",
    "You've been muttering since we arrived.",
    "Counting. I don't like the number."
  ),

  "Knight|Summoner": exchange(
    "Knight",
    "Summoner",
    "Your spirits are quiet.",
    "That's what worries me."
  ),

  "Knight|Baby Dragon": exchange(
    "Knight",
    "Baby Dragon",
    "It keeps staring at my sword.",
    "*rumbles, then nudges the scabbard with its snout*"
  ),

  "Priest|Rogue": exchange(
    "Priest",
    "Rogue",
    "You don't trust the innkeeper.",
    "I don't trust anyone who smiles before the coin."
  ),

  "Priest|Mage": exchange(
    "Priest",
    "Mage",
    "Your books won't answer tonight.",
    "No. But something else might."
  ),

  "Priest|Elven Ranger": exchange(
    "Priest",
    "Elven Ranger",
    "The forest has been silent.",
    "Silence is how the wild prays."
  ),

  "Priest|Fairy": exchange(
    "Priest",
    "Fairy",
    "You've been very still.",
    "I'm listening for the flowers. They're asleep."
  ),

  "Priest|Witch": exchange(
    "Priest",
    "Witch",
    "Do your omens say anything about us?",
    "Only that you keep asking."
  ),

  "Priest|Summoner": exchange(
    "Priest",
    "Summoner",
    "Do spirits fear the Axiom?",
    "Fear it? They won't say its name."
  ),

  "Priest|Baby Dragon": exchange(
    "Priest",
    "Baby Dragon",
    "You're not frightened, are you?",
    "*chirps, then hides behind a chair*"
  ),

  "Rogue|Mage": exchange(
    "Rogue",
    "Mage",
    "That light under the door was you.",
    "It was a test. I failed it."
  ),

  "Rogue|Elven Ranger": exchange(
    "Rogue",
    "Elven Ranger",
    "You heard something.",
    "Footsteps that stopped when I listened."
  ),

  "Rogue|Fairy": exchange(
    "Rogue",
    "Fairy",
    "You left petals on the stairs.",
    "So we can find our way back."
  ),

  "Rogue|Witch": exchange(
    "Rogue",
    "Witch",
    "What did the cards say?",
    "That I should stop asking questions after midnight."
  ),

  "Rogue|Summoner": exchange(
    "Rogue",
    "Summoner",
    "Your friends invisible tonight?",
    "They don't like being counted."
  ),

  "Rogue|Baby Dragon": exchange(
    "Rogue",
    "Baby Dragon",
    "It's using my boot as a pillow.",
    "*grumbles and curls tighter*"
  ),

  "Mage|Elven Ranger": exchange(
    "Mage",
    "Elven Ranger",
    "The stars are wrong.",
    "They've been wrong since we crossed the river."
  ),

  "Mage|Fairy": exchange(
    "Mage",
    "Fairy",
    "Your wings are glowing.",
    "They do that when magic is near."
  ),

  "Mage|Witch": exchange(
    "Mage",
    "Witch",
    "Your craft and mine don't agree.",
    "They agree more than you'd like."
  ),

  "Mage|Summoner": exchange(
    "Mage",
    "Summoner",
    "You call. I command. There's a difference.",
    "Then why do we both answer the same voice?"
  ),

  "Mage|Baby Dragon": exchange(
    "Mage",
    "Baby Dragon",
    "Its breath smells like embers.",
    "*sneezes a spark onto the rug*"
  ),

  "Elven Ranger|Fairy": exchange(
    "Elven Ranger",
    "Fairy",
    "The trees remember you.",
    "I remember them too. They were taller."
  ),

  "Elven Ranger|Witch": exchange(
    "Elven Ranger",
    "Witch",
    "You don't belong in a forest.",
    "Neither do roads, but they keep being built."
  ),

  "Elven Ranger|Summoner": exchange(
    "Elven Ranger",
    "Summoner",
    "Your spirits step softly.",
    "They learned that from the trees."
  ),

  "Elven Ranger|Baby Dragon": exchange(
    "Elven Ranger",
    "Baby Dragon",
    "It watches birds like prey.",
    "*coos at the window, wings twitching*"
  ),

  "Fairy|Witch": exchange(
    "Fairy",
    "Witch",
    "Your shadow has a shadow.",
    "Don't stare at it. It's shy."
  ),

  "Fairy|Summoner": exchange(
    "Fairy",
    "Summoner",
    "Your spirits are lonely.",
    "Most things that go unseen are."
  ),

  "Fairy|Baby Dragon": exchange(
    "Fairy",
    "Baby Dragon",
    "You're warm.",
    "*huffs, then presses against the nearest leg*"
  ),

  "Witch|Summoner": exchange(
    "Witch",
    "Summoner",
    "Something answers when you call.",
    "Something answers when you don't."
  ),

  "Witch|Baby Dragon": exchange(
    "Witch",
    "Baby Dragon",
    "That creature is older than it looks.",
    "*stares back without blinking*"
  ),

  "Summoner|Baby Dragon": exchange(
    "Summoner",
    "Baby Dragon",
    "The spirits bow to it.",
    "*tilts its head, confused*"
  )
}

export const FALLBACK_INTERCLASS_EXCHANGE: CompanionExchange = {
  id: "fallback",
  lines: [
    {
      speakerClass: "Knight",
      text: "I don't know what we're walking into."
    },
    {
      speakerClass: "Priest",
      text: "Then we walk into it together."
    }
  ]
}

export function createInterclassKey(
  first: string,
  second: string
): string {
  const [a, b] =
    compareHeroClasses(first, second) <= 0
      ? [first, second]
      : [second, first]

  return `${a}|${b}`
}

export function getInterclassExchange(
  first: string,
  second: string
): CompanionExchange {
  return (
    INTERCLASS_EXCHANGES[
      createInterclassKey(first, second)
    ] ?? FALLBACK_INTERCLASS_EXCHANGE
  )
}
