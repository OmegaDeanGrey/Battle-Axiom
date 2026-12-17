import type { SaveSlot } from "./saveSchema"

export type SaveStorageFailureReason =
  | "storage-failure"
  | "not-found"

export type SaveStorageResult<T> =
  | { ok: true; value: T }
  | {
      ok: false
      reason: SaveStorageFailureReason
      message: string
    }

export interface SaveRecordStore {
  get(slot: SaveSlot): Promise<unknown | null>
  put(slot: SaveSlot, record: unknown): Promise<void>
  delete(slot: SaveSlot): Promise<void>
  list(): Promise<readonly unknown[]>
  clear(): Promise<void>
}

export type InMemoryStoreOptions = {
  failReads?: boolean
  failWrites?: boolean
  failDeletes?: boolean
  failLists?: boolean
  failClear?: boolean
}

export class InMemorySaveStore
  implements SaveRecordStore {
  private readonly records = new Map<
    SaveSlot,
    unknown
  >()

  private readonly options: InMemoryStoreOptions

  constructor(
    options: InMemoryStoreOptions = {}
  ) {
    this.options = options
  }

  async get(
    slot: SaveSlot
  ): Promise<unknown | null> {
    if (this.options.failReads) {
      throw new Error("Simulated read failure")
    }

    const record = this.records.get(slot)

    return record === undefined
      ? null
      : structuredClone(record)
  }

  async put(
    slot: SaveSlot,
    record: unknown
  ): Promise<void> {
    if (this.options.failWrites) {
      throw new Error("Simulated write failure")
    }

    this.records.set(
      slot,
      structuredClone(record)
    )
  }

  async delete(
    slot: SaveSlot
  ): Promise<void> {
    if (this.options.failDeletes) {
      throw new Error("Simulated delete failure")
    }

    this.records.delete(slot)
  }

  async list(): Promise<readonly unknown[]> {
    if (this.options.failLists) {
      throw new Error("Simulated list failure")
    }

    return [...this.records.values()].map(
      record => structuredClone(record)
    )
  }

  async clear(): Promise<void> {
    if (this.options.failClear) {
      throw new Error("Simulated clear failure")
    }

    this.records.clear()
  }
}
