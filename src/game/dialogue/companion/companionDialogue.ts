import type { Unit } from "../../../battle/models/unit"
import type { DialogueLine } from "../conditionalDialogue"
import {
  getClassPhaseLines,
  type CompanionPhase
} from "./content/classLines"
import {
  FALLBACK_SAME_CLASS_ENSEMBLE_EXCHANGE,
  getInclusionLines,
  getSameClassEnsembleExchange
} from "./content/camaraderie"
import {
  FALLBACK_SAME_CLASS_EXCHANGE,
  getSameClassExchange
} from "./content/sameClass"
import {
  createInterclassKey,
  getInterclassExchange,
  type CompanionExchange
} from "./content/interclass"
import {
  AMBIENT_LINES,
  CLOSING_WHISPER,
  DREAM_PORTRAIT,
  DREAM_SPEAKER,
  OPENING_WHISPERS
} from "./content/universal"

export type CompanionScene = {
  lines: DialogueLine[]
  exchangeIds: string[]
}

function normalizeDialogueText(
  text: string
): string {
  return text.trim().replace(/\s+/g, " ")
}

function isTextUsed(
  usage: ReadonlySet<string>,
  text: string
): boolean {
  return usage.has(
    normalizeDialogueText(text)
  )
}

function markTextUsed(
  usage: Set<string>,
  text: string
): void {
  usage.add(normalizeDialogueText(text))
}

function chooseUnusedText(
  variants: readonly string[],
  usage: ReadonlySet<string>
): string {
  for (const text of variants) {
    if (!isTextUsed(usage, text)) {
      return text
    }
  }

  return variants[variants.length - 1] ?? ""
}

function pushHeroLine(
  lines: DialogueLine[],
  usage: Set<string>,
  hero: Unit,
  text: string
): void {
  markTextUsed(usage, text)

  lines.push({
    speaker: hero.name,
    portrait: hero.portrait,
    text
  })
}

function pushNarration(
  lines: DialogueLine[],
  usage: Set<string>,
  text: string
): void {
  markTextUsed(usage, text)

  lines.push({
    speaker: DREAM_SPEAKER,
    portrait: DREAM_PORTRAIT,
    text
  })
}

function pushPhaseLine(
  lines: DialogueLine[],
  usage: Set<string>,
  hero: Unit,
  phase: CompanionPhase
): void {
  const variants =
    getClassPhaseLines(hero.heroClass)[phase]

  pushHeroLine(
    lines,
    usage,
    hero,
    chooseUnusedText(variants, usage)
  )
}

function pushExchange(
  lines: DialogueLine[],
  usage: Set<string>,
  exchange: CompanionExchange,
  participants: readonly Unit[]
): void {
  if (participants.length === 0) {
    return
  }

  const sameClass =
    participants.every(
      hero =>
        hero.heroClass ===
        participants[0].heroClass
    )

  if (sameClass) {
    exchange.lines.forEach(
      (line, index) => {
        const hero =
          participants[index] ??
          participants[0]

        pushHeroLine(
          lines,
          usage,
          hero,
          line.text
        )
      }
    )

    return
  }

  const available = [...participants]
  const used = new Set<Unit>()

  for (const line of exchange.lines) {
    const match =
      available.find(
        hero =>
          !used.has(hero) &&
          hero.heroClass ===
            line.speakerClass
      ) ??
      available.find(
        hero => !used.has(hero)
      ) ??
      available[0]

    used.add(match)

    pushHeroLine(
      lines,
      usage,
      match,
      line.text
    )
  }
}

function findDuplicatePair(
  heroes: readonly Unit[]
): readonly [Unit, Unit] | undefined {
  for (let i = 0; i < heroes.length; i += 1) {
    for (
      let j = i + 1;
      j < heroes.length;
      j += 1
    ) {
      if (
        heroes[i].heroClass ===
        heroes[j].heroClass
      ) {
        return [heroes[i], heroes[j]]
      }
    }
  }

  return undefined
}

function exchangeIdFor(
  prefix: string,
  heroes: readonly Unit[]
): string {
  return [
    prefix,
    ...heroes.map(hero => hero.heroClass)
  ].join(":")
}

export function createFirstNightCompanionScene(
  party: readonly Unit[]
): CompanionScene {
  const heroes = party.slice(0, 3)
  const lines: DialogueLine[] = []
  const exchangeIds: string[] = []
  const usage = new Set<string>()
  const usedExchangeIds = new Set<string>()

  function addExchangeId(id: string) {
    const unique =
      usedExchangeIds.has(id)
        ? `${id}:${usedExchangeIds.size}`
        : id

    usedExchangeIds.add(unique)
    exchangeIds.push(unique)
  }

  function addInterclassPair(
    first: Unit,
    second: Unit
  ) {
    addExchangeId(
      `pair:${createInterclassKey(
        first.heroClass,
        second.heroClass
      )}`
    )

    pushExchange(
      lines,
      usage,
      getInterclassExchange(
        first.heroClass,
        second.heroClass
      ),
      [first, second]
    )
  }

  for (
    const whisper of OPENING_WHISPERS
  ) {
    pushNarration(
      lines,
      usage,
      whisper
    )
  }

  if (heroes.length === 0) {
    pushNarration(
      lines,
      usage,
      CLOSING_WHISPER
    )

    return { lines, exchangeIds }
  }

  const duplicatePair =
    findDuplicatePair(heroes)
  const allSameClass =
    heroes.length === 3 &&
    heroes.every(
      hero =>
        hero.heroClass ===
        heroes[0].heroClass
    )
  let thirdHero: Unit | undefined

  for (const hero of heroes) {
    pushPhaseLine(
      lines,
      usage,
      hero,
      "settling"
    )
  }

  pushNarration(
    lines,
    usage,
    AMBIENT_LINES.settling
  )

  for (const hero of heroes) {
    pushPhaseLine(
      lines,
      usage,
      hero,
      "journey"
    )
  }

  pushNarration(
    lines,
    usage,
    AMBIENT_LINES.journey
  )

  if (heroes.length >= 2) {
    if (allSameClass) {
      const ensemble =
        getSameClassEnsembleExchange(
          heroes[0].heroClass
        ) ??
        FALLBACK_SAME_CLASS_ENSEMBLE_EXCHANGE

      addExchangeId(ensemble.id)

      pushExchange(
        lines,
        usage,
        ensemble,
        heroes
      )
    } else if (duplicatePair) {
      thirdHero =
        heroes.find(
          hero =>
            hero !== duplicatePair[0] &&
            hero !== duplicatePair[1]
        )

      const exchange =
        getSameClassExchange(
          duplicatePair[0].heroClass
        ) ??
        FALLBACK_SAME_CLASS_EXCHANGE

      addExchangeId(
        `same-with-third:${
          duplicatePair[0].heroClass
        }|${thirdHero?.heroClass ?? "none"}`
      )

      pushExchange(
        lines,
        usage,
        exchange,
        duplicatePair
      )

      if (thirdHero) {
        pushHeroLine(
          lines,
          usage,
          thirdHero,
          chooseUnusedText(
            getInclusionLines(
              thirdHero.heroClass
            ),
            usage
          )
        )
      }
    } else {
      addInterclassPair(
        heroes[0],
        heroes[1]
      )
    }
  }

  for (const hero of heroes) {
    pushPhaseLine(
      lines,
      usage,
      hero,
      "motivation"
    )
  }

  if (thirdHero && duplicatePair) {
    addInterclassPair(
      thirdHero,
      duplicatePair[0]
    )
  } else if (
    !allSameClass &&
    !duplicatePair &&
    heroes.length === 3
  ) {
    addInterclassPair(
      heroes[1],
      heroes[2]
    )
  }

  for (const hero of heroes) {
    pushPhaseLine(
      lines,
      usage,
      hero,
      "combat"
    )
  }

  if (
    !allSameClass &&
    !duplicatePair &&
    heroes.length === 3
  ) {
    addInterclassPair(
      heroes[0],
      heroes[2]
    )
  }

  addExchangeId(
    exchangeIdFor(
      "combat",
      heroes
    )
  )

  pushNarration(
    lines,
    usage,
    AMBIENT_LINES.combat
  )

  for (const hero of heroes) {
    pushPhaseLine(
      lines,
      usage,
      hero,
      "belonging"
    )
  }

  addExchangeId(
    exchangeIdFor(
      "belonging",
      heroes
    )
  )

  pushNarration(
    lines,
    usage,
    AMBIENT_LINES.belonging
  )

  for (const hero of heroes) {
    pushPhaseLine(
      lines,
      usage,
      hero,
      "goodnight"
    )
  }

  pushNarration(
    lines,
    usage,
    CLOSING_WHISPER
  )

  return {
    lines,
    exchangeIds
  }
}
