import test from "node:test"
import assert from "node:assert/strict"

import type { Unit } from "../models/unit"
import {
  createFirstNightCompanionScene
} from "../../game/dialogue/companion/companionDialogue"
import {
  CLASS_LINES,
  FALLBACK_CLASS_LINES,
  getClassPhaseLines
} from "../../game/dialogue/companion/content/classLines"
import {
  HERO_CLASSES,
  compareHeroClasses,
  type HeroClass
} from "../../game/dialogue/companion/content/heroClasses"
import {
  INTERCLASS_EXCHANGES,
  createInterclassKey,
  getInterclassExchange
} from "../../game/dialogue/companion/content/interclass"
import {
  SAME_CLASS_EXCHANGES,
  getSameClassExchange
} from "../../game/dialogue/companion/content/sameClass"
import {
  SAME_CLASS_ENSEMBLE_EXCHANGES,
  INCLUSION_LINES,
  getSameClassEnsembleExchange,
  getInclusionLines
} from "../../game/dialogue/companion/content/camaraderie"
import {
  CLOSING_WHISPER,
  DREAM_PORTRAIT,
  DREAM_SPEAKER,
  OPENING_WHISPERS
} from "../../game/dialogue/companion/content/universal"
import { createSleepDialogue } from "../../game/dialogue/createSleepDialogue"
import {
  createStoryFlags
} from "../../game/state/storyFlags"

function makeHero(
  heroClass: string,
  index: number
): Unit {
  return {
    id: `${heroClass}-${index}`,
    name: `${heroClass} ${index}`,
    heroClass,
    team: "player",
    hp: 1,
    maxHp: 1,
    attack: 1,
    defense: 1,
    critChance: 0,
    critMultiplier: 1,
    damageVariance: 0,
    speed: 1,
    ap: 99,
    maxAp: 99,
    timeline: 0,
    level: 1,
    xp: 0,
    skillPoints: 0,
    skillTree: [],
    abilities: [],
    statuses: [],
    passives: [],
    description: "",
    portrait: `/${heroClass.replace(/\s/g, "")}-${index}.png`,
    tags: []
  } as Unit
}

function allCompositions(): HeroClass[][] {
  const compositions: HeroClass[][] = []

  for (let i = 0; i < HERO_CLASSES.length; i += 1) {
    for (
      let j = i;
      j < HERO_CLASSES.length;
      j += 1
    ) {
      for (
        let k = j;
        k < HERO_CLASSES.length;
        k += 1
      ) {
        compositions.push([
          HERO_CLASSES[i],
          HERO_CLASSES[j],
          HERO_CLASSES[k]
        ])
      }
    }
  }

  return compositions
}

function createParty(
  composition: readonly HeroClass[]
): Unit[] {
  return composition.map(
    (heroClass, index) =>
      makeHero(heroClass, index)
  )
}

function normalize(text: string): string {
  return text.trim().replace(/\s+/g, " ")
}

test("content registries cover every class, phase, and class pairing", () => {
  assert.equal(HERO_CLASSES.length, 9)
  assert.equal(
    allCompositions().length,
    165
  )

  for (const heroClass of HERO_CLASSES) {
    const lines = CLASS_LINES[heroClass]
    const phases = Object.values(lines)

    assert.ok(lines, `missing lines for ${heroClass}`)
    assert.equal(phases.length, 6)

    for (const variants of phases) {
      assert.ok(Array.isArray(variants))
      assert.ok(
        variants.length >= 3,
        `${heroClass} needs at least three variants per phase`
      )
      assert.ok(
        variants.every(
          line =>
            typeof line === "string" &&
            line.trim().length > 0
        )
      )
    }
  }

  for (
    const variants of
    Object.values(FALLBACK_CLASS_LINES)
  ) {
    assert.ok(variants.length >= 3)
    assert.ok(
      variants.every(
        line => line.trim().length > 0
      )
    )
  }

  let pairCount = 0

  for (let i = 0; i < HERO_CLASSES.length; i += 1) {
    for (
      let j = i + 1;
      j < HERO_CLASSES.length;
      j += 1
    ) {
      pairCount += 1

      const first = HERO_CLASSES[i]
      const second = HERO_CLASSES[j]
      const key = createInterclassKey(
        first,
        second
      )

      assert.equal(key, `${first}|${second}`)

      const exchange =
        INTERCLASS_EXCHANGES[key]

      assert.ok(
        exchange,
        `missing interclass exchange ${key}`
      )
      assert.equal(exchange.id, key)
      assert.equal(exchange.lines.length, 2)
      assert.equal(
        exchange.lines[0].speakerClass,
        first
      )
      assert.equal(
        exchange.lines[1].speakerClass,
        second
      )
      assert.ok(
        exchange.lines.every(
          line => line.text.trim().length > 0
        )
      )
    }
  }

  assert.equal(pairCount, 36)
  assert.equal(
    Object.keys(INTERCLASS_EXCHANGES).length,
    36
  )

  assert.equal(
    Object.keys(SAME_CLASS_EXCHANGES).length,
    HERO_CLASSES.length
  )
  assert.equal(
    Object.keys(
      SAME_CLASS_ENSEMBLE_EXCHANGES
    ).length,
    HERO_CLASSES.length
  )
  assert.equal(
    Object.keys(INCLUSION_LINES).length,
    HERO_CLASSES.length
  )

  for (const heroClass of HERO_CLASSES) {
    const exchange =
      getSameClassExchange(heroClass)

    assert.ok(exchange)
    assert.equal(exchange.id, `same:${heroClass}`)
    assert.equal(exchange.lines.length, 2)

    assert.ok(
      exchange.lines.every(
        line =>
          line.speakerClass === heroClass &&
          line.text.trim().length > 0
      )
    )

    const ensemble =
      getSameClassEnsembleExchange(heroClass)

    assert.ok(ensemble)
    assert.equal(
      ensemble.id,
      `same-ensemble:${heroClass}`
    )
    assert.equal(ensemble.lines.length, 3)
    assert.ok(
      ensemble.lines.every(
        line =>
          line.speakerClass === heroClass &&
          line.text.trim().length > 0
      )
    )

    const inclusion =
      getInclusionLines(heroClass)

    assert.ok(inclusion.length >= 1)
    assert.ok(
      inclusion.every(
        line => line.trim().length > 0
      )
    )
  }

  const reversedKey = createInterclassKey(
    "Priest",
    "Knight"
  )

  assert.equal(reversedKey, "Knight|Priest")
  assert.equal(
    getInterclassExchange(
      "Priest",
      "Knight"
    ).id,
    "Knight|Priest"
  )

  assert.equal(
    compareHeroClasses("Knight", "Priest") < 0,
    true
  )
  assert.equal(
    getClassPhaseLines("Unknown Class"),
    FALLBACK_CLASS_LINES
  )
})

test("all 165 party compositions produce unique dialogue and meaningful participation", () => {
  const compositions = allCompositions()

  let sawAllDifferent = false
  let sawDuplicate = false
  let sawTriple = false

  for (const composition of compositions) {
    const party = createParty(composition)
    const scene =
      createFirstNightCompanionScene(
        party
      )

    const distinctClasses =
      new Set(composition).size
    const expectedLines =
      distinctClasses === 3 ? 27 : 28

    assert.equal(
      scene.lines.length,
      expectedLines,
      `unexpected line count for ${composition.join("|")}`
    )

    assert.ok(
      scene.lines.length >= 25 &&
        scene.lines.length <= 40
    )

    const normalizedTexts =
      scene.lines.map(
        line => normalize(line.text)
      )

    assert.equal(
      new Set(normalizedTexts).size,
      scene.lines.length,
      `duplicate spoken dialogue in ${composition.join("|")}`
    )

    for (const line of scene.lines) {
      assert.ok(
        line.speaker.trim().length > 0
      )
      assert.ok(
        line.portrait.trim().length > 0
      )
      assert.ok(
        line.text.trim().length > 0
      )

      if (line.speaker === DREAM_SPEAKER) {
        assert.equal(
          line.portrait,
          DREAM_PORTRAIT
        )
      } else {
        const hero = party.find(
          candidate =>
            candidate.name === line.speaker
        )

        assert.ok(
          hero,
          `unknown speaker ${line.speaker} in ${composition.join("|")}`
        )
        assert.equal(
          line.portrait,
          hero.portrait
        )
      }
    }

    for (const hero of party) {
      const heroLines = scene.lines.filter(
        line => line.speaker === hero.name
      )

      assert.ok(
        heroLines.length >= 6,
        `${hero.name} did not meaningfully participate in ${composition.join("|")}`
      )
    }

    assert.equal(
      scene.exchangeIds.length,
      new Set(scene.exchangeIds).size,
      `repeated exchange in ${composition.join("|")}`
    )

    assert.equal(scene.exchangeIds.length, 3)

    const observationId =
      scene.exchangeIds[0]

    if (distinctClasses === 3) {
      sawAllDifferent = true
      assert.ok(
        observationId.startsWith("pair:")
      )
    } else if (distinctClasses === 2) {
      sawDuplicate = true
      assert.ok(
        observationId.startsWith(
          "same-with-third:"
        ),
        `missing camaraderie exchange in ${composition.join("|")}`
      )

      const thirdClass =
        composition.find(
          heroClass =>
            composition.filter(
              candidate =>
                candidate === heroClass
            ).length === 1
        )

      assert.ok(thirdClass)

      assert.ok(
        getInclusionLines(thirdClass).some(
          text =>
            scene.lines.some(
              line => line.text === text
            )
        ),
        `third hero was not included in ${composition.join("|")}`
      )
    } else {
      sawTriple = true
      assert.ok(
        observationId.startsWith(
          "same-ensemble:"
        ),
        `missing ensemble camaraderie in ${composition.join("|")}`
      )

      const ensemble =
        getSameClassEnsembleExchange(
          composition[0]
        )

      assert.ok(ensemble)
      assert.ok(
        ensemble.lines.every(
          ensembleLine =>
            scene.lines.some(
              line =>
                line.text ===
                ensembleLine.text
            )
        ),
        `missing ensemble voice in ${composition.join("|")}`
      )
    }

    const firstWhisper = scene.lines[0]
    const lastLine =
      scene.lines[scene.lines.length - 1]

    assert.equal(
      firstWhisper.text,
      OPENING_WHISPERS[0]
    )
    assert.equal(
      firstWhisper.speaker,
      DREAM_SPEAKER
    )
    assert.equal(
      lastLine.text,
      CLOSING_WHISPER
    )
    assert.equal(
      lastLine.speaker,
      DREAM_SPEAKER
    )
  }

  assert.equal(compositions.length, 165)
  assert.equal(sawAllDifferent, true)
  assert.equal(sawDuplicate, true)
  assert.equal(sawTriple, true)
})

test("one Knight and two Mages keeps both Mages distinct and includes the Knight", () => {
  const party = createParty([
    "Knight",
    "Mage",
    "Mage"
  ])

  const scene =
    createFirstNightCompanionScene(party)

  assert.equal(
    scene.exchangeIds[0],
    "same-with-third:Mage|Knight"
  )

  const mageLines = scene.lines.filter(
    line => line.speaker.startsWith("Mage")
  )

  assert.equal(mageLines.length, 14)
  assert.equal(
    new Set(
      mageLines.map(line => normalize(line.text))
    ).size,
    mageLines.length
  )

  for (const text of [
    ...SAME_CLASS_EXCHANGES.Mage.lines.map(
      line => line.text
    ),
    ...INCLUSION_LINES.Knight
  ]) {
    assert.ok(
      scene.lines.some(
        line => line.text === text
      ),
      `missing expected line: ${text}`
    )
  }

  const inclusion =
    scene.lines.find(
      line =>
        line.text === INCLUSION_LINES.Knight[0]
    )

  assert.equal(inclusion?.speaker, "Knight 0")

  const knightLines = scene.lines.filter(
    line => line.speaker === "Knight 0"
  )

  assert.ok(knightLines.length >= 7)

  assert.equal(
    new Set(
      scene.lines.map(
        line => normalize(line.text)
      )
    ).size,
    scene.lines.length
  )
})

test("three Mages receive a three-voice camaraderie exchange", () => {
  const party = createParty([
    "Mage",
    "Mage",
    "Mage"
  ])

  const scene =
    createFirstNightCompanionScene(party)

  assert.equal(
    scene.exchangeIds[0],
    "same-ensemble:Mage"
  )

  const ensemble =
    SAME_CLASS_ENSEMBLE_EXCHANGES.Mage

  const ensembleLines =
    ensemble.lines.map(line => {
      const match = scene.lines.find(
        candidate =>
          candidate.text === line.text
      )

      assert.ok(match)
      return match
    })

  assert.equal(ensembleLines.length, 3)
  assert.equal(
    new Set(
      ensembleLines.map(line => line.speaker)
    ).size,
    3
  )

  for (const hero of party) {
    assert.ok(
      scene.lines.filter(
        line => line.speaker === hero.name
      ).length >= 7
    )
  }

  assert.equal(
    new Set(
      scene.lines.map(
        line => normalize(line.text)
      )
    ).size,
    scene.lines.length
  )
})

test("three Knights receive a three-voice camaraderie exchange", () => {
  const party = createParty([
    "Knight",
    "Knight",
    "Knight"
  ])

  const scene =
    createFirstNightCompanionScene(party)

  assert.equal(
    scene.exchangeIds[0],
    "same-ensemble:Knight"
  )

  const ensemble =
    SAME_CLASS_ENSEMBLE_EXCHANGES.Knight

  const ensembleLines =
    ensemble.lines.map(line =>
      scene.lines.find(
        candidate =>
          candidate.text === line.text
      )
    )

  assert.ok(
    ensembleLines.every(Boolean)
  )
  assert.equal(
    new Set(
      ensembleLines.map(
        line => line?.speaker
      )
    ).size,
    3
  )

  for (const hero of party) {
    assert.ok(
      scene.lines.filter(
        line => line.speaker === hero.name
      ).length >= 7
    )
  }

  assert.equal(
    new Set(
      scene.lines.map(
        line => normalize(line.text)
      )
    ).size,
    scene.lines.length
  )
})

test("interclass dialogue is selected with authored speaker order preserved", () => {
  const party = [
    makeHero("Priest", 0),
    makeHero("Knight", 1),
    makeHero("Fairy", 2)
  ]

  const scene =
    createFirstNightCompanionScene(party)

  const exchange =
    INTERCLASS_EXCHANGES["Knight|Priest"]

  const authored = exchange.lines.map(
    line => line.text
  )

  const observed = scene.lines
    .filter(
      line =>
        authored.includes(line.text)
    )
    .map(line => line.text)

  assert.deepEqual(
    observed,
    authored
  )

  assert.equal(
    scene.lines.find(
      line => line.text === authored[0]
    )?.speaker,
    "Knight 1"
  )
  assert.equal(
    scene.lines.find(
      line => line.text === authored[1]
    )?.speaker,
    "Priest 0"
  )
  assert.equal(
    scene.exchangeIds[0],
    "pair:Knight|Priest"
  )
})

test("scene generation is deterministic and createSleepDialogue delegates to it", () => {
  const party = createParty([
    "Witch",
    "Summoner",
    "Baby Dragon"
  ])

  const first =
    createFirstNightCompanionScene(party)
  const second =
    createFirstNightCompanionScene(party)

  assert.deepEqual(first, second)
  assert.deepEqual(
    createSleepDialogue(party),
    first.lines
  )
})

test("empty party fails safely and first-night flag defaults off", () => {
  const scene =
    createFirstNightCompanionScene([])

  assert.equal(scene.lines.length, 3)
  assert.equal(scene.exchangeIds.length, 0)

  const flags = createStoryFlags()

  assert.equal(
    flags.firstNightCompanionDialogueSeen,
    false
  )

  assert.equal(
    createStoryFlags({
      firstNightCompanionDialogueSeen: true
    }).firstNightCompanionDialogueSeen,
    true
  )
})
