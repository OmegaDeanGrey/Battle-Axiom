import test from "node:test"
import assert from "node:assert/strict"

import type { Unit } from "../models/unit"
import {
  createFirstNightCompanionScene,
  type CompanionScene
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

function findSceneLine(
  scene: CompanionScene,
  text: string
) {
  return scene.lines.find(
    line =>
      normalize(line.text) ===
      normalize(text)
  )
}

function assertHeroSays(
  scene: CompanionScene,
  hero: Unit,
  text: string,
  context: string
) {
  const matches = scene.lines.filter(
    line =>
      normalize(line.text) ===
      normalize(text)
  )

  assert.equal(
    matches.length,
    1,
    `${context}: unexpected repeat or missing dialogue: ${text}`
  )

  const line = matches[0]

  assert.equal(
    line.speaker,
    hero.name,
    `${context}: wrong speaker for ${text}`
  )
  assert.equal(
    line.portrait,
    hero.portrait,
    `${context}: wrong portrait for ${text}`
  )
}

function assertInterclassExchange(
  scene: CompanionScene,
  party: readonly Unit[],
  firstClass: string,
  secondClass: string
) {
  const exchange = getInterclassExchange(
    firstClass,
    secondClass
  )
  exchange.lines.forEach((line, index) => {
    const context =
      `interclass ${exchange.id} line ${index + 1}`
    const hero = party.find(
      candidate =>
        candidate.heroClass ===
        line.speakerClass
    )

    assert.ok(
      hero,
      `${context}: missing ${line.speakerClass} speaker`
    )

    assertHeroSays(
      scene,
      hero,
      line.text,
      context
    )
  })

  return exchange
}

function findDuplicateClass(
  composition: readonly string[]
): string | undefined {
  return composition.find(
    (heroClass, index) =>
      composition.findIndex(
        candidate => candidate === heroClass
      ) !== index
  )
}

function pairExchangeId(
  firstClass: string,
  secondClass: string
): string {
  return `pair:${createInterclassKey(
    firstClass,
    secondClass
  )}`
}

function permutations<T>(
  values: readonly T[]
): T[][] {
  if (values.length <= 1) {
    return [[...values]]
  }

  return values.flatMap((value, index) =>
    permutations(
      values.filter(
        (_, candidateIndex) =>
          candidateIndex !== index
      )
    ).map(rest => [value, ...rest])
  )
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
      distinctClasses === 3
        ? 31
        : distinctClasses === 2
          ? 30
          : 28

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

    assert.equal(
      scene.exchangeIds.length,
      distinctClasses === 3
        ? 5
        : distinctClasses === 2
          ? 4
          : 3,
      `unexpected exchange count in ${composition.join("|")}`
    )

    const observationId =
      scene.exchangeIds[0]

    if (distinctClasses === 3) {
      sawAllDifferent = true
      assert.ok(
        observationId.startsWith("pair:")
      )

      const classes = [
        ...new Set(composition)
      ]

      for (
        let first = 0;
        first < classes.length;
        first += 1
      ) {
        for (
          let second = first + 1;
          second < classes.length;
          second += 1
        ) {
          const firstClass = classes[first]
          const secondClass =
            classes[second]

          assertInterclassExchange(
            scene,
            party,
            firstClass,
            secondClass
          )

          assert.ok(
            scene.exchangeIds.includes(
              pairExchangeId(
                firstClass,
                secondClass
              )
            ),
            `missing pair exchange id for ${firstClass}|${secondClass}`
          )
        }
      }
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
      const duplicateClass =
        findDuplicateClass(composition)

      assert.ok(thirdClass)
      assert.ok(duplicateClass)

      const thirdHero = party.find(
        hero => hero.heroClass === thirdClass
      )
      const duplicateHeroes = party.filter(
        hero => hero.heroClass === duplicateClass
      )
      const sameExchange =
        getSameClassExchange(duplicateClass)

      assert.ok(thirdHero)
      assert.equal(duplicateHeroes.length, 2)
      assert.ok(sameExchange)

      sameExchange.lines.forEach(
        (line, index) =>
          assertHeroSays(
            scene,
            duplicateHeroes[index],
            line.text,
            `same-class ${duplicateClass}`
          )
      )

      assert.ok(
        getInclusionLines(thirdClass).some(
          text => {
            const line = findSceneLine(
              scene,
              text
            )

            return (
              line !== undefined &&
              line.speaker === thirdHero.name &&
              line.portrait ===
                thirdHero.portrait
            )
          }
        ),
        `third hero was not included in ${composition.join("|")}`
      )

      const interclassExchange =
        assertInterclassExchange(
          scene,
          party,
          thirdClass,
          duplicateClass
        )

      assert.ok(
        scene.exchangeIds.includes(
          pairExchangeId(
            thirdClass,
            duplicateClass
          )
        ),
        `missing interclass exchange id in ${composition.join("|")}`
      )

      const interclassSpeakers =
        interclassExchange.lines.map(
          line => {
            const spoken = findSceneLine(
              scene,
              line.text
            )

            assert.ok(spoken)
            return spoken.speaker
          }
        )

      assert.equal(
        new Set(interclassSpeakers).size,
        2
      )
      assert.equal(
        interclassSpeakers.filter(
          speaker =>
            duplicateHeroes.some(
              hero => hero.name === speaker
            )
        ).length,
        1,
        `interclass exchange was repeated for both matching heroes in ${composition.join("|")}`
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
      ensemble.lines.forEach(
        (line, index) =>
          assertHeroSays(
            scene,
            party[index],
            line.text,
            `same-class ensemble ${composition[0]}`
          )
      )

      const interclassTexts = new Set(
        Object.values(INTERCLASS_EXCHANGES).flatMap(
          exchange =>
            exchange.lines.map(line =>
              normalize(line.text)
            )
        )
      )

      assert.equal(
        scene.lines.filter(line =>
          interclassTexts.has(
            normalize(line.text)
          )
        ).length,
        0,
        `unexpected interclass dialogue in ${composition.join("|")}`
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

  assert.equal(mageLines.length, 15)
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

  const interclassExchange =
    assertInterclassExchange(
      scene,
      party,
      "Mage",
      "Knight"
    )

  assert.ok(
    scene.exchangeIds.includes(
      pairExchangeId("Mage", "Knight")
    )
  )
  assert.equal(
    interclassExchange.lines.filter(
      line => {
        const spoken = findSceneLine(
          scene,
          line.text
        )

        return (
          spoken !== undefined &&
          spoken.speaker.startsWith("Mage")
        )
      }
    ).length,
    1
  )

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

test("three different classes receive all three interclass exchanges with correct speakers", () => {
  for (const composition of [
    ["Knight", "Priest", "Mage"],
    ["Rogue", "Witch", "Fairy"]
  ] as const) {
    const party = createParty(composition)
    const scene =
      createFirstNightCompanionScene(party)

    const expectedPairIds = [
      pairExchangeId(
        party[0].heroClass,
        party[1].heroClass
      ),
      pairExchangeId(
        party[1].heroClass,
        party[2].heroClass
      ),
      pairExchangeId(
        party[0].heroClass,
        party[2].heroClass
      )
    ]

    assert.equal(scene.lines.length, 31)
    assert.deepEqual(
      scene.exchangeIds.filter(id =>
        id.startsWith("pair:")
      ),
      expectedPairIds
    )
    assert.equal(
      scene.exchangeIds.length,
      new Set(scene.exchangeIds).size
    )

    for (
      let first = 0;
      first < party.length;
      first += 1
    ) {
      for (
        let second = first + 1;
        second < party.length;
        second += 1
      ) {
        assertInterclassExchange(
          scene,
          party,
          party[first].heroClass,
          party[second].heroClass
        )
      }
    }

    const interclassTexts = new Set(
      Object.values(INTERCLASS_EXCHANGES).flatMap(
        exchange =>
          exchange.lines.map(line =>
            normalize(line.text)
          )
      )
    )

    for (const hero of party) {
      assert.equal(
        scene.lines.filter(
          line =>
            line.speaker === hero.name &&
            interclassTexts.has(
              normalize(line.text)
            )
        ).length,
        2,
        `${hero.name} did not speak with both companions`
      )
    }
  }
})

test("two matching classes and one different class include one attributed interclass exchange", () => {
  const party = createParty([
    "Knight",
    "Knight",
    "Mage"
  ])
  const scene =
    createFirstNightCompanionScene(party)

  const sameExchange =
    getSameClassExchange("Knight")

  assert.ok(sameExchange)

  sameExchange.lines.forEach(
    (line, index) =>
      assertHeroSays(
        scene,
        party[index],
        line.text,
        "Knight same-class exchange"
      )
  )

  assertHeroSays(
    scene,
    party[2],
    getInclusionLines("Mage")[0],
    "Mage inclusion"
  )

  const interclassExchange =
    assertInterclassExchange(
      scene,
      party,
      "Mage",
      "Knight"
    )

  const interclassSpeakers =
    interclassExchange.lines.map(
      line => {
        const spoken = findSceneLine(
          scene,
          line.text
        )

        assert.ok(spoken)
        return spoken.speaker
      }
    )

  assert.deepEqual(
    interclassSpeakers,
    ["Knight 0", "Mage 2"]
  )
  assert.equal(
    scene.exchangeIds.filter(id =>
      id.startsWith("pair:")
    ).length,
    1
  )
  assert.ok(
    scene.exchangeIds.includes(
      pairExchangeId("Mage", "Knight")
    )
  )
})

test("Baby Dragon parties include attributed interclass and ensemble dialogue", () => {
  const distinctParty = createParty([
    "Baby Dragon",
    "Knight",
    "Mage"
  ])
  const distinctScene =
    createFirstNightCompanionScene(
      distinctParty
    )

  assertInterclassExchange(
    distinctScene,
    distinctParty,
    "Baby Dragon",
    "Knight"
  )
  assertInterclassExchange(
    distinctScene,
    distinctParty,
    "Baby Dragon",
    "Mage"
  )
  assertInterclassExchange(
    distinctScene,
    distinctParty,
    "Knight",
    "Mage"
  )

  const duplicateParty = createParty([
    "Baby Dragon",
    "Fairy",
    "Baby Dragon"
  ])
  const duplicateScene =
    createFirstNightCompanionScene(
      duplicateParty
    )

  assertHeroSays(
    duplicateScene,
    duplicateParty[1],
    getInclusionLines("Fairy")[0],
    "Fairy inclusion"
  )

  const dragonExchange =
    assertInterclassExchange(
      duplicateScene,
      duplicateParty,
      "Fairy",
      "Baby Dragon"
    )

  assert.equal(
    dragonExchange.lines.filter(
      line => {
        const spoken = findSceneLine(
          duplicateScene,
          line.text
        )

        return (
          spoken !== undefined &&
          spoken.speaker ===
            duplicateParty[0].name
        )
      }
    ).length,
    1
  )

  const tripleParty = createParty([
    "Baby Dragon",
    "Baby Dragon",
    "Baby Dragon"
  ])
  const tripleScene =
    createFirstNightCompanionScene(
      tripleParty
    )
  const ensemble =
    getSameClassEnsembleExchange(
      "Baby Dragon"
    )

  assert.ok(ensemble)
  ensemble.lines.forEach(
    (line, index) =>
      assertHeroSays(
        tripleScene,
        tripleParty[index],
        line.text,
        "Baby Dragon ensemble"
      )
  )
})

test("different orderings of the same composition preserve every exchange and speaker", () => {
  for (const composition of [
    ["Knight", "Priest", "Mage"],
    ["Knight", "Knight", "Mage"]
  ] as const) {
    const distinctClasses =
      new Set(composition).size
    const classes =
      distinctClasses === 3
        ? [...new Set(composition)].sort(
          compareHeroClasses
        )
        : undefined
    const duplicateClass =
      findDuplicateClass(composition)
    const thirdClass =
      distinctClasses === 2
        ? composition.find(
          heroClass =>
            heroClass !== duplicateClass
        )
        : undefined

    const expectedPairIds =
      new Set<string>()

    if (classes) {
      for (
        let first = 0;
        first < classes.length;
        first += 1
      ) {
        for (
          let second = first + 1;
          second < classes.length;
          second += 1
        ) {
          expectedPairIds.add(
            pairExchangeId(
              classes[first],
              classes[second]
            )
          )
        }
      }
    } else if (duplicateClass && thirdClass) {
      expectedPairIds.add(
        pairExchangeId(
          thirdClass,
          duplicateClass
        )
      )
    }

    for (const ordering of permutations([
      ...composition
    ])) {
      const party = createParty(ordering)
      const scene =
        createFirstNightCompanionScene(
          party
        )

      assert.equal(
        scene.lines.length,
        distinctClasses === 3 ? 31 : 30
      )
      assert.deepEqual(
        new Set(
          scene.exchangeIds.filter(id =>
            id.startsWith("pair:")
          )
        ),
        expectedPairIds
      )

      if (classes) {
        for (
          let first = 0;
          first < classes.length;
          first += 1
        ) {
          for (
            let second = first + 1;
            second < classes.length;
            second += 1
          ) {
            assertInterclassExchange(
              scene,
              party,
              classes[first],
              classes[second]
            )
          }
        }
      } else if (
        duplicateClass &&
        thirdClass
      ) {
        const sameExchange =
          getSameClassExchange(
            duplicateClass
          )
        const duplicateHeroes = party.filter(
          hero =>
            hero.heroClass ===
            duplicateClass
        )
        const thirdHero = party.find(
          hero =>
            hero.heroClass ===
            thirdClass
        )

        assert.ok(sameExchange)
        assert.ok(thirdHero)
        assert.equal(duplicateHeroes.length, 2)

        sameExchange.lines.forEach(
          (line, index) =>
            assertHeroSays(
              scene,
              duplicateHeroes[index],
              line.text,
              `${duplicateClass} ordering`
            )
        )

        assert.ok(
          getInclusionLines(thirdClass).some(
            text => {
              const line = findSceneLine(
                scene,
                text
              )

              return (
                line !== undefined &&
                line.speaker ===
                  thirdHero.name
              )
            }
          )
        )

        assertInterclassExchange(
          scene,
          party,
          thirdClass,
          duplicateClass
        )
      }
    }
  }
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
