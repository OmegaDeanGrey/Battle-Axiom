import type { HeroClass } from "./heroClasses"

export type CompanionPhase =
  | "settling"
  | "journey"
  | "motivation"
  | "combat"
  | "belonging"
  | "goodnight"

export type ClassPhaseLines =
  Readonly<
    Record<CompanionPhase, readonly string[]>
  >

export const CLASS_LINES: Readonly<
  Record<HeroClass, ClassPhaseLines>
> = {
  Knight: {
    settling: [
      "The floorboards creak like old soldiers. I'll take the first watch, even indoors.",
      "I've slept in worse. At least this roof doesn't move when the wind blows.",
      "Habit says check the latch twice. Company says trust the innkeeper. I'll split the difference."
    ],
    journey: [
      "The road to Twell was quiet. Too quiet for a place with so many stories.",
      "We fell into step on the road without meaning to. Old training dies hard.",
      "I counted the villages by their empty windows. You noticed the silence too, didn't you?"
    ],
    motivation: [
      "I want to keep everyone standing tomorrow. That is enough to aim for.",
      "I'd rather be the shield no one has to thank than the hero no one can rely on.",
      "And I'd rather we all come home than any one of us be remembered."
    ],
    combat: [
      "If it comes to steel, stay behind my shield.",
      "Then I'll hold the line beside you. One shield is a wall; two is a promise.",
      "Good. You take the first opening. I'll make sure there's a second."
    ],
    belonging: [
      "A company is more than the sum of its swords. I'm beginning to believe that.",
      "I've guarded strangers before. It's different when they start feeling like comrades.",
      "We've already learned each other's rhythms. That's the beginning of a proper company."
    ],
    goodnight: [
      "Rest. I'll be here when the candle dies.",
      "I'll take the watch after you. Sleep while the room is quiet.",
      "Dream of easy roads. Tomorrow can wait until morning."
    ]
  },

  Priest: {
    settling: [
      "I set a small prayer by the window. The words felt heavier than usual.",
      "I lit a second candle. One for rest, one for whatever is listening.",
      "You both pray in your own ways. I'm learning to recognize the quiet kind."
    ],
    journey: [
      "Every village we passed seemed to be holding its breath.",
      "I kept count of the shrines we passed. There were fewer than there should have been.",
      "Perhaps that's why the villages held their breath. Faith had gone quiet."
    ],
    motivation: [
      "I want to understand what is stirring before fear makes us act blindly.",
      "I want to offer comfort without needing to explain the mystery first.",
      "And I want us to ask questions without letting fear write the answers."
    ],
    combat: [
      "Keep breathing. I will do what I can for the rest.",
      "Then stay where I can reach you. Healing is easier than grief.",
      "I'll keep the light steady. You keep the line steady."
    ],
    belonging: [
      "Faith is easier alone. Trust is the harder prayer.",
      "I've prayed for strangers before. It's different when they start feeling like comrades.",
      "Then let's practice trust together. Quietly. Without sermons."
    ],
    goodnight: [
      "Sleep gently. Morning will ask for courage.",
      "I'll leave the candle burning a while. Sleep is a kind of grace too.",
      "Rest easy. Courage can wait until the sun is up."
    ]
  },

  Rogue: {
    settling: [
      "I checked the locks twice. The second time was for me.",
      "I checked the window too. It sticks. Good. Noise gives a man warning.",
      "You two can keep watch. I'll keep an eye on the watch. Professional habit."
    ],
    journey: [
      "Three roads crossed at Twell. None of them looked honest.",
      "I counted three roads and four ways to leave each one. Old habit.",
      "And I noticed which of us kept looking back. That tells you more than any road sign."
    ],
    motivation: [
      "I want to know who benefits from all this quiet.",
      "I want the truth, not a pretty version with the sharp edges filed off.",
      "Same truth. I just plan to leave before it decides to keep us."
    ],
    combat: [
      "Give me an opening. I'll make the rest count.",
      "Then make me one. I'll take the high side and see who flinches.",
      "And if the plan goes wrong, follow my whistle. Or my swearing. Either works."
    ],
    belonging: [
      "I've worked with worse. This lot might actually be worth watching.",
      "Careful. Say that twice and I'll start thinking we're friends.",
      "Too late. I already started. Don't make it weird."
    ],
    goodnight: [
      "Wake me if the shadows move.",
      "I'll sleep light. Someone in this room should.",
      "If the innkeeper charges for breakfast, wake me before dawn."
    ]
  },

  Mage: {
    settling: [
      "The air in this room hums at a pitch I almost recognize.",
      "The hum is louder near the window. Either the wards are old or the night is curious.",
      "I'll stop pretending I can't hear it if you'll stop pretending you're not listening."
    ],
    journey: [
      "Each mile changed the shape of my spells. Subtle, but wrong.",
      "My spells bent the wrong way at the river. I've been trying to unlearn the feeling.",
      "Then help me test it tomorrow. Two sets of eyes are better than one stubborn theory."
    ],
    motivation: [
      "I want to name what I can feel beneath the world.",
      "I want to understand it, not simply survive it. There's a difference.",
      "And I want us to be careful enough to keep asking. Discovery shouldn't cost the company."
    ],
    combat: [
      "Keep them off me while I finish the casting.",
      "Then keep them at arm's length. I'll need a breath between castings.",
      "I'll cover the gap. If my hands shake, pretend you didn't notice."
    ],
    belonging: [
      "Knowledge shared is a different kind of power.",
      "I've studied alone for years. This is a better kind of quiet.",
      "Then consider this the first page of a very strange shared text."
    ],
    goodnight: [
      "I'll stop reading soon. Probably.",
      "I'll close the book at the next chapter. That's a promise, not a prediction.",
      "If I'm still reading at dawn, take the candle away. Gently."
    ]
  },

  "Elven Ranger": {
    settling: [
      "The wind through the shutters carries a scent I don't know.",
      "It isn't hostile. Not yet. But it's curious, and curiosity has teeth.",
      "Then we keep our voices low and our eyes open. The room can be curious back."
    ],
    journey: [
      "The birds left this valley long before we arrived.",
      "The old trails agree with them. Something changed the pattern of the woods.",
      "Then we follow the pattern carefully. The wild dislikes being rushed."
    ],
    motivation: [
      "I want to hear what the wild is trying to warn us about.",
      "I want to listen long enough to hear what the wild isn't saying.",
      "And I want us to leave the trail better than we found it."
    ],
    combat: [
      "Mark the loud ones. I'll handle the rest.",
      "I'll take the high ground. You keep them from scattering into the trees.",
      "Good. Choose your shots carefully. I'll tell you when the wind changes."
    ],
    belonging: [
      "The forest trusts few. I am deciding whether to.",
      "I've hunted beside strangers before. This already feels less lonely.",
      "Then decide slowly. Trust that grows too fast has shallow roots."
    ],
    goodnight: [
      "The night is listening. Keep your voices low.",
      "I'll take the window side. The night speaks more clearly there.",
      "Sleep. I'll listen for both of us."
    ]
  },

  Fairy: {
    settling: [
      "The candle flame keeps leaning toward the window.",
      "Draft or curiosity? I can't decide, and the flame won't say.",
      "I vote curiosity. Drafts don't usually look so pleased with themselves."
    ],
    journey: [
      "The flowers near Twell have gone very still.",
      "Not asleep. Listening. There's a difference, and I don't like it.",
      "Then we listen too. Quietly. The flowers might tell us more than the roads."
    ],
    motivation: [
      "I want to help whatever is hurting out there.",
      "I want to help even if it can't say thank you.",
      "And I want us to remember to laugh. Fear gets heavy if you carry it too straight."
    ],
    combat: [
      "Stay close. I can mend what breaks, but not what's gone.",
      "Then stay where I can see you. Healing is easier than guessing.",
      "I'll glow brighter when you need me. Try not to stare. It's embarrassing."
    ],
    belonging: [
      "Being small doesn't mean standing alone.",
      "I've fluttered beside strangers before. This feels more like a flock.",
      "Good. Then I'll be small beside you, and we'll be less alone together."
    ],
    goodnight: [
      "Sweet dreams. I'll keep the light warm.",
      "Sleep well. The dark feels friendlier when someone keeps a light.",
      "If you dream of flowers, say hello for me. They gossip terribly."
    ]
  },

  Witch: {
    settling: [
      "The room has a memory. It doesn't like being noticed.",
      "Noticed or not, it's listening. At least we're interesting enough to keep its attention.",
      "Then let's be interesting quietly. Some memories bite when startled."
    ],
    journey: [
      "My bones ached in a rhythm the whole way here.",
      "I know the rhythm. It's the one old warnings use when they're trying not to frighten you.",
      "Then we'll walk quietly and let the warnings finish. Interrupting them is rude."
    ],
    motivation: [
      "I want to read the omen before it reads us.",
      "I want the omen read before it reads us. That's not the same as wanting to be right.",
      "And I want us to leave a few doors unopened. Some knowledge charges interest."
    ],
    combat: [
      "Don't break my circle. Whatever you do.",
      "Then keep them out of the circle. I can work around noise, not interruptions.",
      "If the hex falters, cover me. And don't say I told you so until morning."
    ],
    belonging: [
      "I've trusted fewer people than I've cursed. This is new.",
      "I've read omens about strangers before. They rarely end this warmly.",
      "New is not bad. It's just louder. Give it time to settle."
    ],
    goodnight: [
      "Sleep with one eye open. Or don't. Your choice.",
      "I'll keep the other eye open for you. Don't make it a habit.",
      "Dream well. If the room objects, I'll have words with it."
    ]
  },

  Summoner: {
    settling: [
      "The spirits won't come near the hearth. That worries me.",
      "Mine won't either. Whatever is in this room, it's older than the fire.",
      "Then we keep the fire company. Old things dislike being ignored."
    ],
    journey: [
      "Something followed us to Twell, but it kept its distance.",
      "Distance is a courtesy. I'd like to keep it that way.",
      "Then we don't invite it in. Courtesy should run both ways."
    ],
    motivation: [
      "I want to know what walks beside us that I cannot call.",
      "I want to understand it without pretending I can command it.",
      "And I want to be ready if it ever decides to answer."
    ],
    combat: [
      "My companions are eager. Keep the line steady.",
      "I'll send them wide. You keep the center from breaking.",
      "Then we close the circle together. Nothing leaves until we say so."
    ],
    belonging: [
      "A bond can be summoned as surely as anything else.",
      "I've called companions before. This is the first time the company called back.",
      "Then let's not rush the summoning. Good bonds need good footing."
    ],
    goodnight: [
      "Rest. I'll keep the quiet company.",
      "I'll keep the quiet company. You keep the blanket.",
      "If the spirits wander in, I'll ask them to knock first."
    ]
  },

  "Baby Dragon": {
    settling: [
      "*sniff... snort...* A small puff of smoke curls from its nose.",
      "*chirps and nudges the nearest boot, then settles with a huff*",
      "*turns in a tight circle before flopping down between the others*"
    ],
    journey: [
      "*chirps at the window, tail thumping once against the floor*",
      "*scratches at the floorboards, then looks up as if asking a question*",
      "*puffs a tiny ring of smoke at the curtain and looks very pleased*"
    ],
    motivation: [
      "*claws the floorboards, then looks up with bright eyes*",
      "*stretches up on its hind legs, trying to see over the windowsill*",
      "*grabs a loose blanket corner and drags it toward the group*"
    ],
    combat: [
      "*bares tiny teeth and plants its feet*",
      "*crouches low, wings half-spread, ready to pounce*",
      "*lets out a small, fierce squeak and bumps its head against a shield*"
    ],
    belonging: [
      "*curls up between the others without being asked*",
      "*rests its chin on the nearest pair of boots and sighs*",
      "*tries to fit on everyone's lap at once and fails contentedly*"
    ],
    goodnight: [
      "*yawns, smoke drifting sleepily from its jaws*",
      "*blinks slowly, already half asleep against a warm shoulder*",
      "*snorts once, then snores in tiny rumbling puffs*"
    ]
  }
}

export const FALLBACK_CLASS_LINES: ClassPhaseLines = {
  settling: [
    "Something about this room makes sleep feel very far away.",
    "Then we can keep each other company until it comes back.",
    "I suppose that's what company is for."
  ],
  journey: [
    "The road here was long, and it left questions behind.",
    "Mine too. Mostly about who was watching us.",
    "Then we agree on the important parts."
  ],
  motivation: [
    "I want to see what tomorrow looks like before it arrives.",
    "I'd settle for arriving at all.",
    "Both sound reasonable from here."
  ],
  combat: [
    "Whatever comes, we meet it together.",
    "Then let's make sure together means something.",
    "It will. Give us a chance."
  ],
  belonging: [
    "I did not expect to find a place among strangers so quickly.",
    "Neither did I. Yet here we are.",
    "Here we are. That's enough for tonight."
  ],
  goodnight: [
    "Goodnight. Try to rest.",
    "You too. One of us should.",
    "I'll aim for both."
  ]
}

export function getClassPhaseLines(
  heroClass: string
): ClassPhaseLines {
  return (
    CLASS_LINES[
      heroClass as HeroClass
    ] ?? FALLBACK_CLASS_LINES
  )
}
