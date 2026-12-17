import type { SaveData } from "./saveSchema"
import {
  SAVE_SCHEMA_VERSION,
  isSaveSlot
} from "./saveSchema"
import type { StoryFlag } from "../state/storyFlags"
import { createStoryFlags } from "../state/storyFlags"

export type SaveValidationReason =
  | "invalid-save"
  | "unsupported-version"
  | "missing-migration"

export type SaveValidationIssue = {
  path: string
  reason: string
  expected?: string
  actual?: unknown
}

export type SaveValidationResult<T> =
  | { ok: true; value: T }
  | {
      ok: false
      reason: SaveValidationReason
      message: string
      issues: SaveValidationIssue[]
    }

type SaveMigration = (
  raw: Record<string, unknown>
) => Record<string, unknown>

type NumberExpectation = {
  label?: string
  min?: number
  minExclusive?: number
  max?: number
  integer?: boolean
}

const SAVE_MIGRATIONS:
  Record<number, SaveMigration> = {}

function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  )
}

function isFiniteNumber(
  value: unknown
): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value)
  )
}

function isStringArray(
  value: unknown
): value is string[] {
  return (
    Array.isArray(value) &&
    value.every(item => typeof item === "string")
  )
}

function isValidTimestamp(
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    !Number.isNaN(Date.parse(value))
  )
}

function invalid<T>(
  reason: SaveValidationReason,
  message: string,
  issues: SaveValidationIssue[]
): SaveValidationResult<T> {
  return {
    ok: false,
    reason,
    message,
    issues
  }
}

function addIssue(
  issues: SaveValidationIssue[],
  path: string,
  reason: string,
  expected?: string,
  actual?: unknown
): void {
  issues.push({ path, reason, expected, actual })
}

function requireRecord(
  value: unknown,
  path: string,
  issues: SaveValidationIssue[],
  expected = "an object"
): value is Record<string, unknown> {
  if (isRecord(value)) return true

  addIssue(
    issues,
    path,
    "must be an object",
    expected,
    value
  )
  return false
}

function requireArray(
  value: unknown,
  path: string,
  issues: SaveValidationIssue[],
  expected = "an array"
): value is unknown[] {
  if (Array.isArray(value)) return true

  addIssue(
    issues,
    path,
    "must be an array",
    expected,
    value
  )
  return false
}

function requireString(
  value: unknown,
  path: string,
  issues: SaveValidationIssue[],
  options: {
    allowEmpty?: boolean
    expected?: string
  } = {}
): value is string {
  const valid =
    typeof value === "string" &&
    (options.allowEmpty || value.length > 0)

  if (valid) return true

  addIssue(
    issues,
    path,
    "must be a string",
    options.expected ??
      (options.allowEmpty
        ? "a string"
        : "a non-empty string"),
    value
  )
  return false
}

function describeNumberExpectation(
  options: NumberExpectation
): string {
  if (options.label) return options.label

  let description = "a finite number"

  if (options.integer) {
    description = "a finite integer"
  }

  if (
    options.min !== undefined &&
    options.min === 0
  ) {
    description = `a non-negative ${description}`
  } else if (options.min !== undefined) {
    description = `${description} >= ${options.min}`
  } else if (
    options.minExclusive !== undefined
  ) {
    description = `${description} > ${options.minExclusive}`
  }

  if (options.max !== undefined) {
    description = `${description} <= ${options.max}`
  }

  return description
}

function requireNumber(
  value: unknown,
  path: string,
  issues: SaveValidationIssue[],
  options: NumberExpectation = {}
): value is number {
  let valid = isFiniteNumber(value)

  if (valid && options.min !== undefined) {
    valid = (value as number) >= options.min
  }

  if (
    valid &&
    options.minExclusive !== undefined
  ) {
    valid =
      (value as number) > options.minExclusive
  }

  if (valid && options.max !== undefined) {
    valid = (value as number) <= options.max
  }

  if (valid && options.integer) {
    valid = Number.isInteger(value)
  }

  if (valid) return true

  addIssue(
    issues,
    path,
    "must be a finite number with the expected bounds",
    describeNumberExpectation(options),
    value
  )
  return false
}

function requireStringArray(
  value: unknown,
  path: string,
  issues: SaveValidationIssue[]
): value is string[] {
  if (isStringArray(value)) return true

  addIssue(
    issues,
    path,
    "must be an array of strings",
    "string[]",
    value
  )
  return false
}

function requireTimestamp(
  value: unknown,
  path: string,
  issues: SaveValidationIssue[]
): value is string {
  if (isValidTimestamp(value)) return true

  addIssue(
    issues,
    path,
    "must be a valid ISO timestamp",
    "ISO date string",
    value
  )
  return false
}

function collectSavedUnitIssues(
  value: unknown,
  path: string
): SaveValidationIssue[] {
  const issues: SaveValidationIssue[] = []

  if (
    !requireRecord(
      value,
      path,
      issues,
      "a saved hero object"
    )
  ) {
    return issues
  }

  requireString(value.id, `${path}.id`, issues)
  requireString(
    value.name,
    `${path}.name`,
    issues,
    { allowEmpty: true }
  )
  requireString(
    value.heroClass,
    `${path}.heroClass`,
    issues,
    { allowEmpty: true }
  )

  if (
    value.team !== "player" &&
    value.team !== "enemy"
  ) {
    addIssue(
      issues,
      `${path}.team`,
      "must be a valid team",
      "player | enemy",
      value.team
    )
  }

  requireNumber(value.hp, `${path}.hp`, issues, {
    min: 0
  })
  requireNumber(
    value.maxHp,
    `${path}.maxHp`,
    issues,
    { minExclusive: 0 }
  )

  if (
    isFiniteNumber(value.hp) &&
    isFiniteNumber(value.maxHp) &&
    value.hp > value.maxHp
  ) {
    addIssue(
      issues,
      `${path}.hp`,
      "cannot exceed maxHp",
      "<= maxHp",
      value.hp
    )
  }

  requireNumber(
    value.attack,
    `${path}.attack`,
    issues,
    { label: "a finite number" }
  )
  requireNumber(
    value.defense,
    `${path}.defense`,
    issues,
    { min: 0 }
  )
  requireNumber(
    value.critChance,
    `${path}.critChance`,
    issues,
    { min: 0 }
  )
  requireNumber(
    value.critMultiplier,
    `${path}.critMultiplier`,
    issues,
    { min: 0 }
  )
  requireNumber(
    value.damageVariance,
    `${path}.damageVariance`,
    issues,
    { min: 0 }
  )
  requireNumber(
    value.speed,
    `${path}.speed`,
    issues
  )
  requireNumber(value.ap, `${path}.ap`, issues, {
    min: 0
  })
  requireNumber(
    value.maxAp,
    `${path}.maxAp`,
    issues,
    { minExclusive: 0 }
  )

  if (
    isFiniteNumber(value.ap) &&
    isFiniteNumber(value.maxAp) &&
    value.ap > value.maxAp
  ) {
    addIssue(
      issues,
      `${path}.ap`,
      "cannot exceed maxAp",
      "<= maxAp",
      value.ap
    )
  }

  requireNumber(
    value.level,
    `${path}.level`,
    issues,
    { min: 1, integer: true }
  )
  requireNumber(value.xp, `${path}.xp`, issues, {
    min: 0
  })
  requireNumber(
    value.skillPoints,
    `${path}.skillPoints`,
    issues,
    { min: 0 }
  )

  requireArray(
    value.skillTree,
    `${path}.skillTree`,
    issues
  )
  requireArray(
    value.abilities,
    `${path}.abilities`,
    issues
  )
  requireStringArray(
    value.tags,
    `${path}.tags`,
    issues
  )

  if (value.equippedRelics !== undefined) {
    requireStringArray(
      value.equippedRelics,
      `${path}.equippedRelics`,
      issues
    )
  }

  requireString(
    value.description,
    `${path}.description`,
    issues,
    { allowEmpty: true }
  )
  requireString(
    value.portrait,
    `${path}.portrait`,
    issues,
    { allowEmpty: true }
  )

  if (value.definitionId !== undefined) {
    requireString(
      value.definitionId,
      `${path}.definitionId`,
      issues,
      { allowEmpty: true }
    )
  }

  if (
    value.isPlayer !== undefined &&
    typeof value.isPlayer !== "boolean"
  ) {
    addIssue(
      issues,
      `${path}.isPlayer`,
      "must be a boolean",
      "boolean",
      value.isPlayer
    )
  }

  return issues
}

function collectRelationshipIssues(
  value: unknown,
  path: string
): SaveValidationIssue[] {
  const issues: SaveValidationIssue[] = []

  if (
    !requireRecord(
      value,
      path,
      issues,
      "a relationship object"
    )
  ) {
    return issues
  }

  requireString(value.id, `${path}.id`, issues)
  requireNumber(
    value.points,
    `${path}.points`,
    issues
  )

  const members = value.members

  if (
    requireArray(
      members,
      `${path}.members`,
      issues
    )
  ) {
    members.forEach((member, index) => {
      const memberPath =
        `${path}.members[${index}]`

      if (
        !requireRecord(
          member,
          memberPath,
          issues,
          "a relationship member object"
        )
      ) {
        return
      }

      requireString(
        member.heroId,
        `${memberPath}.heroId`,
        issues,
        { allowEmpty: true }
      )
      requireString(
        member.name,
        `${memberPath}.name`,
        issues,
        { allowEmpty: true }
      )
      requireString(
        member.heroClass,
        `${memberPath}.heroClass`,
        issues,
        { allowEmpty: true }
      )
      requireString(
        member.portrait,
        `${memberPath}.portrait`,
        issues,
        { allowEmpty: true }
      )
    })
  }

  return issues
}

function collectGameStateIssues(
  value: unknown
): SaveValidationIssue[] {
  const issues: SaveValidationIssue[] = []

  if (
    !requireRecord(
      value,
      "game",
      issues,
      "a game state object"
    )
  ) {
    return issues
  }

  const party = value.party

  if (
    requireArray(party, "game.party", issues)
  ) {
    party.forEach((hero, index) => {
      issues.push(
        ...collectSavedUnitIssues(
          hero,
          `game.party[${index}]`
        )
      )
    })
  }

  const recruitedHeroes =
    value.recruitedHeroes

  if (
    requireArray(
      recruitedHeroes,
      "game.recruitedHeroes",
      issues
    )
  ) {
    recruitedHeroes.forEach((hero, index) => {
      issues.push(
        ...collectSavedUnitIssues(
          hero,
          `game.recruitedHeroes[${index}]`
        )
      )
    })
  }

  const relationships = value.relationships

  if (
    requireArray(
      relationships,
      "game.relationships",
      issues
    )
  ) {
    relationships.forEach((relationship, index) => {
      issues.push(
        ...collectRelationshipIssues(
          relationship,
          `game.relationships[${index}]`
        )
      )
    })
  }

  requireNumber(value.gold, "game.gold", issues, {
    min: 0
  })

  const inventory = value.inventory

  if (
    requireRecord(
      inventory,
      "game.inventory",
      issues,
      "an item quantity map"
    )
  ) {
    for (const [itemId, quantity] of Object.entries(
      inventory
    )) {
      if (
        !isFiniteNumber(quantity) ||
        quantity <= 0
      ) {
        addIssue(
          issues,
          `game.inventory.${itemId}`,
          "must be a positive finite number",
          "quantity > 0",
          quantity
        )
      }
    }
  }

  const storyFlagKeys = Object.keys(
    createStoryFlags()
  ) as StoryFlag[]
  const savedStoryFlags = value.storyFlags

  if (
    requireRecord(
      savedStoryFlags,
      "game.storyFlags",
      issues,
      "a story flag map"
    )
  ) {
    for (const flag of storyFlagKeys) {
      if (
        typeof savedStoryFlags[flag] !== "boolean"
      ) {
        addIssue(
          issues,
          `game.storyFlags.${flag}`,
          "must be a boolean",
          "boolean",
          savedStoryFlags[flag]
        )
      }
    }
  }

  const completed =
    value.completedScriptedEncounters

  if (
    requireRecord(
      completed,
      "game.completedScriptedEncounters",
      issues,
      "a completed encounter map"
    )
  ) {
    for (const [locationId, encounterIds] of Object.entries(
      completed
    )) {
      requireStringArray(
        encounterIds,
        `game.completedScriptedEncounters.${locationId}`,
        issues
      )
    }
  }

  requireStringArray(
    value.deliveredDialogueIds,
    "game.deliveredDialogueIds",
    issues
  )
  requireStringArray(
    value.examinedObjects,
    "game.examinedObjects",
    issues
  )
  requireString(
    value.currentLocation,
    "game.currentLocation",
    issues
  )
  requireNumber(
    value.playtimeSeconds,
    "game.playtimeSeconds",
    issues,
    { min: 0 }
  )

  return issues
}

function collectPartyLevelIssues(
  value: unknown
): SaveValidationIssue[] {
  const issues: SaveValidationIssue[] = []

  if (
    !requireArray(
      value,
      "partyLevels",
      issues
    )
  ) {
    return issues
  }

  value.forEach((level, index) => {
    const path = `partyLevels[${index}]`

    if (
      !requireRecord(
        level,
        path,
        issues,
        "a party level summary object"
      )
    ) {
      return
    }

    requireString(
      level.id,
      `${path}.id`,
      issues,
      { allowEmpty: true }
    )
    requireString(
      level.name,
      `${path}.name`,
      issues,
      { allowEmpty: true }
    )
    requireNumber(
      level.level,
      `${path}.level`,
      issues,
      { min: 1 }
    )
  })

  return issues
}

function messageForIssues(
  issues: readonly SaveValidationIssue[]
): string {
  const firstPath = issues[0]?.path ?? ""

  if (firstPath === "id") {
    return "Save id is missing."
  }

  if (firstPath === "slot") {
    return "Save slot is invalid."
  }

  if (
    firstPath === "createdAt" ||
    firstPath === "updatedAt"
  ) {
    return "Save timestamps are invalid."
  }

  if (firstPath === "currentLocation") {
    return "Saved location does not match game state."
  }

  if (firstPath === "playtimeSeconds") {
    return "Saved playtime does not match game state."
  }

  if (firstPath.startsWith("game")) {
    return "Saved game state is invalid."
  }

  if (firstPath.startsWith("partyLevels")) {
    return "Saved party summary is invalid."
  }

  return "Save data is invalid."
}

function formatActual(value: unknown): string {
  let text: string

  if (typeof value === "string") {
    text = JSON.stringify(value)
  } else {
    try {
      text = JSON.stringify(value) ?? String(value)
    } catch {
      text = String(value)
    }
  }

  return text.length > 160
    ? `${text.slice(0, 157)}...`
    : text
}

export function formatSaveValidationIssues(
  result: SaveValidationResult<unknown>
): string[] {
  if (result.ok) return []

  return result.issues.map(issue => {
    const expected = issue.expected
      ? ` (expected ${issue.expected})`
      : ""
    const actual =
      issue.actual === undefined
        ? ""
        : ` (got ${formatActual(issue.actual)})`

    return `${issue.path}: ${issue.reason}${expected}${actual}`
  })
}

export function validateSaveData(
  raw: unknown
): SaveValidationResult<SaveData> {
  const issues: SaveValidationIssue[] = []

  if (
    !requireRecord(
      raw,
      "save",
      issues,
      "a save object"
    )
  ) {
    return invalid(
      "invalid-save",
      "Save data is not an object.",
      issues
    )
  }

  if (
    raw.schemaVersion !== SAVE_SCHEMA_VERSION
  ) {
    addIssue(
      issues,
      "schemaVersion",
      "must match the supported save version",
      String(SAVE_SCHEMA_VERSION),
      raw.schemaVersion
    )

    return invalid(
      "unsupported-version",
      `Expected save version ${SAVE_SCHEMA_VERSION}.`,
      issues
    )
  }

  requireString(raw.id, "id", issues)

  if (
    typeof raw.slot !== "string" ||
    !isSaveSlot(raw.slot)
  ) {
    addIssue(
      issues,
      "slot",
      "must be a valid save slot",
      "manual-1 | manual-2 | manual-3 | autosave",
      raw.slot
    )
  }

  requireTimestamp(
    raw.createdAt,
    "createdAt",
    issues
  )
  requireTimestamp(
    raw.updatedAt,
    "updatedAt",
    issues
  )

  issues.push(...collectGameStateIssues(raw.game))

  if (
    typeof raw.currentLocation === "string" &&
    isRecord(raw.game) &&
    typeof raw.game.currentLocation ===
      "string" &&
    raw.currentLocation !==
      raw.game.currentLocation
  ) {
    addIssue(
      issues,
      "currentLocation",
      "must match game.currentLocation",
      String(raw.game.currentLocation),
      raw.currentLocation
    )
    addIssue(
      issues,
      "game.currentLocation",
      "must match the save location",
      raw.currentLocation,
      raw.game.currentLocation
    )
  }

  if (
    isFiniteNumber(raw.playtimeSeconds) &&
    isRecord(raw.game) &&
    isFiniteNumber(
      raw.game.playtimeSeconds
    ) &&
    raw.playtimeSeconds !==
      raw.game.playtimeSeconds
  ) {
    addIssue(
      issues,
      "playtimeSeconds",
      "must match game.playtimeSeconds",
      String(raw.game.playtimeSeconds),
      raw.playtimeSeconds
    )
    addIssue(
      issues,
      "game.playtimeSeconds",
      "must match the save playtime",
      String(raw.playtimeSeconds),
      raw.game.playtimeSeconds
    )
  }

  issues.push(
    ...collectPartyLevelIssues(raw.partyLevels)
  )

  if (issues.length > 0) {
    return invalid(
      "invalid-save",
      messageForIssues(issues),
      issues
    )
  }

  return {
    ok: true,
    value: raw as unknown as SaveData
  }
}

export function migrateSaveRecord(
  raw: unknown
): SaveValidationResult<SaveData> {
  let cloned: unknown

  try {
    cloned = structuredClone(raw)
  } catch {
    return invalid(
      "invalid-save",
      "Save data could not be cloned.",
      [
        {
          path: "save",
          reason: "must be cloneable"
        }
      ]
    )
  }

  if (!isRecord(cloned)) {
    return invalid(
      "invalid-save",
      "Save data is not an object.",
      [
        {
          path: "save",
          reason: "must be an object",
          expected: "a save object",
          actual: cloned
        }
      ]
    )
  }

  let working = cloned
  const initialVersion = working.schemaVersion

  if (!isFiniteNumber(initialVersion)) {
    return invalid(
      "invalid-save",
      "Save version is missing.",
      [
        {
          path: "schemaVersion",
          reason: "must be a finite number",
          expected: String(SAVE_SCHEMA_VERSION),
          actual: initialVersion
        }
      ]
    )
  }

  if (initialVersion > SAVE_SCHEMA_VERSION) {
    return invalid(
      "unsupported-version",
      "This save was created by a newer game version.",
      [
        {
          path: "schemaVersion",
          reason:
            "is newer than the supported save version",
          expected: String(SAVE_SCHEMA_VERSION),
          actual: initialVersion
        }
      ]
    )
  }

  let version = initialVersion

  while (version < SAVE_SCHEMA_VERSION) {
    const migration = SAVE_MIGRATIONS[version]

    if (!migration) {
      return invalid(
        "missing-migration",
        `No migration is available from save version ${version}.`,
        [
          {
            path: "schemaVersion",
            reason:
              "has no migration path to the supported version",
            expected: String(SAVE_SCHEMA_VERSION),
            actual: version
          }
        ]
      )
    }

    const migrated = migration(working)
    const nextVersion = migrated.schemaVersion

    if (
      !isFiniteNumber(nextVersion) ||
      nextVersion <= version
    ) {
      return invalid(
        "missing-migration",
        `Migration from save version ${version} failed.`,
        [
          {
            path: "schemaVersion",
            reason:
              "was not advanced by the migration",
            expected:
              `a version greater than ${version}`,
            actual: nextVersion
          }
        ]
      )
    }

    working = migrated
    version = nextVersion
  }

  return validateSaveData(working)
}
