import type { SaveSlot } from "./saveSchema"
import type { SaveRecordStore } from "./saveStorage"

const DEFAULT_DATABASE_NAME =
  "battle-axiom-saves"
const SAVE_STORE_NAME = "slots"
const DATABASE_VERSION = 1

function requestToPromise<T>(
  request: IDBRequest<T>
): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () =>
      resolve(request.result)
    request.onerror = () =>
      reject(
        new Error(
          request.error?.message ??
            "IndexedDB request failed"
        )
      )
  })
}

function transactionToPromise(
  transaction: IDBTransaction
): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve()
    transaction.onerror = () =>
      reject(
        new Error(
          transaction.error?.message ??
            "IndexedDB transaction failed"
        )
      )
    transaction.onabort = () =>
      reject(
        new Error(
          transaction.error?.message ??
            "IndexedDB transaction aborted"
        )
      )
  })
}

export class IndexedDbSaveStore
  implements SaveRecordStore {
  private readonly databaseName: string

  private databasePromise:
    | Promise<IDBDatabase>
    | null = null

  constructor(
    databaseName: string = DEFAULT_DATABASE_NAME
  ) {
    this.databaseName = databaseName
  }

  private openDatabase(): Promise<IDBDatabase> {
    if (this.databasePromise) {
      return this.databasePromise
    }

    const promise =
      new Promise<IDBDatabase>((resolve, reject) => {
        if (
          typeof indexedDB === "undefined"
        ) {
          reject(
            new Error(
              "IndexedDB is not available"
            )
          )
          return
        }

        const request = indexedDB.open(
          this.databaseName,
          DATABASE_VERSION
        )

        request.onupgradeneeded = () => {
          const database = request.result

          if (
            !database.objectStoreNames.contains(
              SAVE_STORE_NAME
            )
          ) {
            database.createObjectStore(
              SAVE_STORE_NAME
            )
          }
        }

        request.onsuccess = () =>
          resolve(request.result)

        request.onerror = () =>
          reject(
            new Error(
              request.error?.message ??
                "Could not open IndexedDB"
            )
          )

        request.onblocked = () =>
          reject(
            new Error(
              "IndexedDB upgrade was blocked"
            )
          )
      })

    this.databasePromise = promise
    promise.catch(() => {
      this.databasePromise = null
    })

    return promise
  }

  async get(
    slot: SaveSlot
  ): Promise<unknown | null> {
    const database = await this.openDatabase()
    const transaction = database.transaction(
      SAVE_STORE_NAME,
      "readonly"
    )
    const request = transaction
      .objectStore(SAVE_STORE_NAME)
      .get(slot)
    const record = await requestToPromise(request)

    return record ?? null
  }

  async put(
    slot: SaveSlot,
    record: unknown
  ): Promise<void> {
    const database = await this.openDatabase()
    const transaction = database.transaction(
      SAVE_STORE_NAME,
      "readwrite"
    )

    transaction
      .objectStore(SAVE_STORE_NAME)
      .put(structuredClone(record), slot)

    await transactionToPromise(transaction)
  }

  async delete(
    slot: SaveSlot
  ): Promise<void> {
    const database = await this.openDatabase()
    const transaction = database.transaction(
      SAVE_STORE_NAME,
      "readwrite"
    )

    transaction
      .objectStore(SAVE_STORE_NAME)
      .delete(slot)

    await transactionToPromise(transaction)
  }

  async list(): Promise<readonly unknown[]> {
    const database = await this.openDatabase()
    const transaction = database.transaction(
      SAVE_STORE_NAME,
      "readonly"
    )
    const request = transaction
      .objectStore(SAVE_STORE_NAME)
      .getAll()

    return await requestToPromise(request)
  }

  async clear(): Promise<void> {
    const database = await this.openDatabase()
    const transaction = database.transaction(
      SAVE_STORE_NAME,
      "readwrite"
    )

    transaction
      .objectStore(SAVE_STORE_NAME)
      .clear()

    await transactionToPromise(transaction)
  }
}
