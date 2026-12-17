import type {
  GameStateSnapshot,
  SaveData,
  SaveSlot
} from "./saveSchema"
import {
  SAVE_SCHEMA_VERSION,
  createSaveId,
  getPartyLevels,
  isSaveSlot
} from "./saveSchema"
import {
  formatSaveValidationIssues,
  migrateSaveRecord,
  validateSaveData,
  type SaveValidationResult
} from "./saveValidation"
import type { SaveRecordStore } from "./saveStorage"

export type SaveFailureReason =
  | "missing-save"
  | "slot-occupied"
  | "invalid-save"
  | "unsupported-version"
  | "missing-migration"
  | "save-not-allowed"
  | "storage-failure"

export type SaveResult =
  | { ok: true; data: SaveData }
  | {
      ok: false
      reason: SaveFailureReason
      message: string
    }

export type VoidSaveResult =
  | { ok: true }
  | {
      ok: false
      reason: SaveFailureReason
      message: string
    }

export type SaveListEntry = {
  slot: SaveSlot
  data: SaveData
}

function failure(
  reason: SaveFailureReason,
  message: string
): SaveResult {
  return { ok: false, reason, message }
}

function voidFailure(
  reason: SaveFailureReason,
  message: string
): VoidSaveResult {
  return { ok: false, reason, message }
}

function isDevelopment(): boolean {
  const meta = import.meta as ImportMeta & {
    env?: { DEV?: boolean }
  }

  return Boolean(meta.env?.DEV)
}

function logValidationFailure(
  context: string,
  result: Extract<
    SaveValidationResult<SaveData>,
    { ok: false }
  >
): void {
  if (
    !isDevelopment() ||
    result.issues.length === 0
  ) {
    return
  }

  console.error(
    `[SaveManager] ${context}: ${result.message}`,
    {
      issues: result.issues,
      formatted: formatSaveValidationIssues(result)
    }
  )
}

function validationFailure(
  result: Extract<
    SaveValidationResult<SaveData>,
    { ok: false }
  >,
  context: string
): SaveResult {
  logValidationFailure(context, result)

  return {
    ok: false,
    reason: result.reason,
    message: result.message
  }
}

export class SaveManager {
  private readonly store: SaveRecordStore

  constructor(store: SaveRecordStore) {
    this.store = store
  }

  async save(
    slot: SaveSlot,
    game: GameStateSnapshot,
    options: { overwrite?: boolean } = {}
  ): Promise<SaveResult> {
    if (!isSaveSlot(slot)) {
      return failure(
        "invalid-save",
        "That save slot does not exist."
      )
    }

    let existingRaw: unknown

    try {
      existingRaw = await this.store.get(slot)
    } catch (error) {
      return failure(
        "storage-failure",
        error instanceof Error
          ? error.message
          : "Could not read the save slot."
      )
    }

    if (
      existingRaw !== null &&
      !options.overwrite
    ) {
      return failure(
        "slot-occupied",
        "That save slot already contains a save."
      )
    }

    const existingValid =
      existingRaw === null
        ? null
        : migrateSaveRecord(existingRaw)

    const previous =
      existingValid?.ok
        ? existingValid.value
        : null

    const now = new Date().toISOString()

    const data: SaveData = {
      id:
        previous?.id ?? createSaveId(slot),
      schemaVersion: SAVE_SCHEMA_VERSION,
      slot,
      createdAt: previous?.createdAt ?? now,
      updatedAt: now,
      currentLocation: game.currentLocation,
      partyLevels: getPartyLevels(game.party),
      playtimeSeconds: game.playtimeSeconds,
      game: structuredClone(game)
    }

    const validation = validateSaveData(data)

    if (!validation.ok) {
      return validationFailure(
        validation,
        `Could not save slot ${slot}`
      )
    }

    try {
      await this.store.put(slot, data)
    } catch (error) {
      return failure(
        "storage-failure",
        error instanceof Error
          ? error.message
          : "Could not write the save."
      )
    }

    return { ok: true, data }
  }

  async load(
    slot: SaveSlot
  ): Promise<SaveResult> {
    if (!isSaveSlot(slot)) {
      return failure(
        "invalid-save",
        "That save slot does not exist."
      )
    }

    let raw: unknown

    try {
      raw = await this.store.get(slot)
    } catch (error) {
      return failure(
        "storage-failure",
        error instanceof Error
          ? error.message
          : "Could not read the save."
      )
    }

    if (raw === null) {
      return failure(
        "missing-save",
        "That save slot is empty."
      )
    }

    const result = migrateSaveRecord(raw)

    return result.ok
      ? { ok: true, data: result.value }
      : validationFailure(
          result,
          `Could not load slot ${slot}`
        )
  }

  async list(): Promise<SaveListEntry[]> {
    let records: readonly unknown[]

    try {
      records = await this.store.list()
    } catch {
      return []
    }

    const entries: SaveListEntry[] = []

    for (const record of records) {
      const result = migrateSaveRecord(record)

      if (result.ok) {
        entries.push({
          slot: result.value.slot,
          data: result.value
        })
      }
    }

    return entries.sort(
      (a, b) =>
        Date.parse(b.data.updatedAt) -
        Date.parse(a.data.updatedAt)
    )
  }

  async getMostRecent(): Promise<SaveListEntry | null> {
    const saves = await this.list()

    return saves[0] ?? null
  }

  async hasSave(
    slot: SaveSlot
  ): Promise<boolean> {
    try {
      const raw = await this.store.get(slot)

      return raw !== null
    } catch {
      return false
    }
  }

  async hasValidSave(
    slot: SaveSlot
  ): Promise<boolean> {
    const result = await this.load(slot)

    return result.ok
  }

  async delete(
    slot: SaveSlot
  ): Promise<VoidSaveResult> {
    try {
      await this.store.delete(slot)
    } catch (error) {
      return voidFailure(
        "storage-failure",
        error instanceof Error
          ? error.message
          : "Could not delete the save."
      )
    }

    return { ok: true }
  }

  async clearAll(): Promise<VoidSaveResult> {
    try {
      await this.store.clear()
    } catch (error) {
      return voidFailure(
        "storage-failure",
        error instanceof Error
          ? error.message
          : "Could not clear saved games."
      )
    }

    return { ok: true }
  }
}
