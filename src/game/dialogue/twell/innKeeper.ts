export const innDialogue = [

  {
    speaker: "InnKeeper",

    portrait:
     "/TwellInnkeeper.png",

    text:
      "Welcome home, travelers."

  },

  {
    speaker: "InnKeeper",

    portrait:
     "/TwellInnkeeper.png",

    text:
      "Twell has been peaceful for many years."

  },

  {
    speaker: "InnKeeper",

    portrait:
      "/TwellInnkeeper.png",

    text:
      "But strange events have begun to trouble the outskirts."

  },

  {
    speaker: "InnKeeper",

    portrait:
      "/TwellInnkeeper.png",

    text:
      "Ye look Exhausted. Ye should get some rest."

  },

    {
    speaker: "InnKeeper",

    portrait:
      "/TwellInnkeeper.png",

    text:
      "The room at the top of the stairs is yers."

  }

]

export const innMorningGreeting = [
  {
    speaker: "InnKeeper",
    portrait: "/TwellInnkeeper.png",
    text: "Good morning...the Mayor sends word he wants to speak with ye",
  },
]

export const innMorningGreetingRepeat = [
  {
    speaker: "InnKeeper",
    portrait: "/TwellInnkeeper.png",
    text: "Good morning to ye, friends. I hope ye slept well.",
  },
]

export type InnMorningGreetingOptions = {
  firstOvernightStay: boolean
  hasSpokenWithMayor: boolean
}

export function selectInnMorningGreeting({
  firstOvernightStay,
  hasSpokenWithMayor,
}: InnMorningGreetingOptions) {
  if (firstOvernightStay && !hasSpokenWithMayor) {
    return innMorningGreeting
  }

  return innMorningGreetingRepeat
}
