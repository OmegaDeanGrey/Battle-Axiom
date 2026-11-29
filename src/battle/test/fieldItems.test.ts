import test from "node:test"
import assert from "node:assert/strict"

import type { Unit } from "../models/unit"
import {
  createBattle
} from "../engine/battleEngine"
import {
  createKnight
} from "../units/heroes/knight"
import {
  createPriest
} from "../units/heroes/priest"
import {
  Poison
} from "../status/poison"

import type {
  ItemDefinition
} from "../../game/data/ItemRegistry"
import {
  applyFieldItemUse,
  beginFieldItemUse,
  endFieldItemUse,
  getFieldTargetEligibility,
  isFieldUsableDefinition,
  isFieldUsableItem,
  type FieldItemState,
  type FieldItemUseResult
} from "../../game/items/fieldItemUse"

function makeHero(
  factory: () => Unit,
  id: string,
  hp: number
): Unit {
  const hero =
    factory()

  hero.id = id
  hero.hp = hp

  return hero
}

function makeState(
  hero: Unit,
  inventory: Partial<
    Record<string, number>
  >
): FieldItemState {
  return {
    party: [hero],
    recruitedHeroes: [
      structuredClone(hero)
    ],
    inventory
  }
}

function expectSuccess(
  result: FieldItemUseResult
): Extract<
  FieldItemUseResult,
  { ok: true }
> {
  if (!result.ok) {
    assert.fail(result.message)
  }

  return result
}

function expectFailure(
  result: FieldItemUseResult
): Extract<
  FieldItemUseResult,
  { ok: false }
> {
  if (result.ok) {
    assert.fail(
      "Expected item use to fail"
    )
  }

  return result
}

test("a potion heals an injured hero and deducts one item", () => {
  const hero = makeHero(
    createKnight,
    "knight-1",
    60
  )

  const state = makeState(
    hero,
    { potion: 2 }
  )

  const result = expectSuccess(
    applyFieldItemUse(
      state,
      hero.id,
      "potion"
    )
  )

  assert.equal(
    result.state.party[0]?.hp,
    110
  )
  assert.equal(
    result.state
      .recruitedHeroes[0]?.hp,
    110
  )
  assert.deepEqual(
    result.state.inventory,
    { potion: 1 }
  )
  assert.equal(hero.hp, 60)
  assert.equal(
    state.inventory.potion,
    2
  )
})

test("healing never exceeds maximum HP", () => {
  const hero = makeHero(
    createKnight,
    "knight-1",
    100
  )

  const result = expectSuccess(
    applyFieldItemUse(
      makeState(hero, {
        hiPotion: 1
      }),
      hero.id,
      "hiPotion"
    )
  )

  assert.equal(
    result.state.party[0]?.hp,
    hero.maxHp
  )
  assert.deepEqual(
    result.state.inventory,
    {}
  )
  assert.match(
    result.message,
    /recovered 20 HP/
  )
})

test("a potion is not consumed when the hero is at full HP", () => {
  const hero = makeHero(
    createKnight,
    "knight-1",
    120
  )

  assert.deepEqual(
    getFieldTargetEligibility(
      hero,
      "potion"
    ),
    {
      eligible: false,
      reason: "full-hp"
    }
  )

  const result = expectFailure(
    applyFieldItemUse(
      makeState(hero, {
        potion: 3
      }),
      hero.id,
      "potion"
    )
  )

  assert.equal(
    result.reason,
    "invalid-target"
  )
  assert.equal(hero.hp, 120)
})

test("a potion cannot resurrect a defeated hero", () => {
  const hero = makeHero(
    createKnight,
    "knight-1",
    0
  )

  const result = expectFailure(
    applyFieldItemUse(
      makeState(hero, {
        potion: 1
      }),
      hero.id,
      "potion"
    )
  )

  assert.equal(
    result.reason,
    "invalid-target"
  )
  assert.equal(hero.hp, 0)
})

test("an item absent from the inventory cannot be used", () => {
  const hero = makeHero(
    createKnight,
    "knight-1",
    50
  )

  const result = expectFailure(
    applyFieldItemUse(
      makeState(hero, {}),
      hero.id,
      "potion"
    )
  )

  assert.equal(
    result.reason,
    "unavailable"
  )
})

test("relics and combat-only definitions are not field usable", () => {
  const hero = makeHero(
    createKnight,
    "knight-1",
    50
  )

  const result = expectFailure(
    applyFieldItemUse(
      makeState(hero, {
        twellianStone: 1
      }),
      hero.id,
      "twellianStone"
    )
  )

  assert.equal(
    result.reason,
    "not-usable"
  )
  assert.equal(
    isFieldUsableItem(
      "twellianStone"
    ),
    false
  )

  const combatOnly: ItemDefinition =
    {
      id: "probe",
      name: "Probe",
      price: 0,
      description:
        "Validation probe",
      combatOnly: true,
      combat: {
        targetMode: "ally",
        effects: [
          {
            type: "heal",
            amount: 10
          }
        ]
      }
    }

  assert.equal(
    isFieldUsableDefinition(
      combatOnly
    ),
    false
  )

  assert.equal(
    isFieldUsableDefinition({
      ...combatOnly,
      combatOnly: false,
      combat: {
        targetMode: "ally",
        effects: [
          {
            type: "damage",
            amount: 10
          }
        ]
      }
    }),
    false
  )
})

test("a hero outside the active party is an invalid target", () => {
  const partyHero = makeHero(
    createKnight,
    "knight-1",
    50
  )

  const reserveHero = makeHero(
    createPriest,
    "priest-1",
    50
  )

  const state: FieldItemState =
    {
      party: [partyHero],
      recruitedHeroes: [
        structuredClone(partyHero),
        reserveHero
      ],
      inventory: { potion: 1 }
    }

  const result = expectFailure(
    applyFieldItemUse(
      state,
      reserveHero.id,
      "potion"
    )
  )

  assert.equal(
    result.reason,
    "invalid-target"
  )
  assert.deepEqual(
    state.inventory,
    { potion: 1 }
  )
})

test("an active transaction blocks a second use", () => {
  const gate = {
    busy: false
  }

  assert.equal(
    beginFieldItemUse(gate),
    true
  )
  assert.equal(
    beginFieldItemUse(gate),
    false
  )

  endFieldItemUse(gate)

  assert.equal(
    beginFieldItemUse(gate),
    true
  )
})

test("replaying a completed use cannot consume a second item", () => {
  const hero = makeHero(
    createKnight,
    "knight-1",
    115
  )

  const first = expectSuccess(
    applyFieldItemUse(
      makeState(hero, {
        potion: 2
      }),
      hero.id,
      "potion"
    )
  )

  const replay = expectFailure(
    applyFieldItemUse(
      first.state,
      hero.id,
      "potion"
    )
  )

  assert.equal(
    replay.reason,
    "invalid-target"
  )
  assert.deepEqual(
    first.state.inventory,
    { potion: 1 }
  )
  assert.equal(
    first.state.party[0]?.hp,
    hero.maxHp
  )
})

test("an antidote removes poison only when poison is present", () => {
  const hero = makeHero(
    createKnight,
    "knight-1",
    120
  )

  hero.statuses.push(
    structuredClone(Poison)
  )

  const result = expectSuccess(
    applyFieldItemUse(
      makeState(hero, {
        antidote: 1
      }),
      hero.id,
      "antidote"
    )
  )

  assert.deepEqual(
    result.state.party[0]?.statuses,
    []
  )
  assert.deepEqual(
    result.state
      .recruitedHeroes[0]?.statuses,
    []
  )
  assert.deepEqual(
    result.state.inventory,
    {}
  )

  const noPoison = makeHero(
    createKnight,
    "knight-2",
    120
  )

  const failed = expectFailure(
    applyFieldItemUse(
      makeState(noPoison, {
        antidote: 1
      }),
      noPoison.id,
      "antidote"
    )
  )

  assert.equal(
    failed.reason,
    "invalid-target"
  )
  assert.deepEqual(
    noPoison.statuses,
    []
  )
})

test("field healing carries into the next battle", () => {
  const hero = makeHero(
    createKnight,
    "knight-1",
    40
  )

  const result = expectSuccess(
    applyFieldItemUse(
      makeState(hero, {
        potion: 1
      }),
      hero.id,
      "potion"
    )
  )

  const battle = createBattle([
    structuredClone(
      result.state.party[0]!
    )
  ])

  assert.equal(
    battle.units[0]?.hp,
    90
  )
  assert.equal(
    battle.units[0]?.maxHp,
    hero.maxHp
  )
  assert.equal(
    result.state
      .recruitedHeroes[0]?.hp,
    90
  )
})
