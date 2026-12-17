import { IndexedDbSaveStore } from "./indexedDbSaveStore"
import { SaveManager } from "./saveManager"

export const defaultSaveManager =
  new SaveManager(
    new IndexedDbSaveStore()
  )
