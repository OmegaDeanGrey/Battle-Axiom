export type StoryFlag =
  | "sleepingQuartersUnlocked"
  | "itemShopUnlocked"
  | "mayorUnlocked"
  | "mayorRewardClaimed"
  | "weaponShopUnlocked"
  | "questBoardUnlocked"
  | "windmillRowUnlocked"
  | "townOutskirtsUnlocked"
  | "tavernUnlocked"
  | "outskirtsVisited"
  | "garrickRewardClaimed"
  | "goblinKingCrownClaimed"
  | "firstNightCompanionDialogueSeen"

export type StoryFlags =
  Readonly<Record<StoryFlag, boolean>>

const INITIAL_STORY_FLAGS: StoryFlags = {
  sleepingQuartersUnlocked: false,
  itemShopUnlocked: false,
  mayorUnlocked: false,
  mayorRewardClaimed: false,
  weaponShopUnlocked: false,
  questBoardUnlocked: false,
  windmillRowUnlocked: false,
  townOutskirtsUnlocked: false,
  tavernUnlocked: false,
  outskirtsVisited: false,
  garrickRewardClaimed: false,
  goblinKingCrownClaimed: false,
  firstNightCompanionDialogueSeen: false
}

export function createStoryFlags(
  saved?: Readonly<Partial<StoryFlags>> | null
): StoryFlags {
  return {
    ...INITIAL_STORY_FLAGS,
    sleepingQuartersUnlocked:
      saved?.sleepingQuartersUnlocked ??
      INITIAL_STORY_FLAGS.sleepingQuartersUnlocked,
    itemShopUnlocked:
      saved?.itemShopUnlocked ??
      INITIAL_STORY_FLAGS.itemShopUnlocked,
    mayorUnlocked:
      saved?.mayorUnlocked ??
      INITIAL_STORY_FLAGS.mayorUnlocked,
    mayorRewardClaimed:
      saved?.mayorRewardClaimed ??
      INITIAL_STORY_FLAGS.mayorRewardClaimed,
    weaponShopUnlocked:
      saved?.weaponShopUnlocked ??
      INITIAL_STORY_FLAGS.weaponShopUnlocked,
    questBoardUnlocked:
      saved?.questBoardUnlocked ??
      INITIAL_STORY_FLAGS.questBoardUnlocked,
    windmillRowUnlocked:
      saved?.windmillRowUnlocked ??
      INITIAL_STORY_FLAGS.windmillRowUnlocked,
    townOutskirtsUnlocked:
      saved?.townOutskirtsUnlocked ??
      INITIAL_STORY_FLAGS.townOutskirtsUnlocked,
    tavernUnlocked:
      saved?.tavernUnlocked ??
      INITIAL_STORY_FLAGS.tavernUnlocked,
    outskirtsVisited:
      saved?.outskirtsVisited ??
      INITIAL_STORY_FLAGS.outskirtsVisited,
    garrickRewardClaimed:
      saved?.garrickRewardClaimed ??
      INITIAL_STORY_FLAGS.garrickRewardClaimed,
    goblinKingCrownClaimed:
      saved?.goblinKingCrownClaimed ??
      INITIAL_STORY_FLAGS.goblinKingCrownClaimed,
    firstNightCompanionDialogueSeen:
      saved?.firstNightCompanionDialogueSeen ??
      INITIAL_STORY_FLAGS
        .firstNightCompanionDialogueSeen
  }
}

export function getStoryFlagValue(
  flags: Readonly<StoryFlags>,
  flag: StoryFlag
): boolean {
  return flags[flag]
}

export function setStoryFlagValue(
  flags: Readonly<StoryFlags>,
  flag: StoryFlag,
  value: boolean
): StoryFlags {
  if (flags[flag] === value) {
    return flags
  }

  return {
    ...flags,
    [flag]: value
  }
}

export function visitOutskirts(
  flags: Readonly<StoryFlags>
): StoryFlags {
  return setStoryFlagValue(
    flags,
    "outskirtsVisited",
    true
  )
}

export function unlockTavern(
  flags: Readonly<StoryFlags>
): StoryFlags {
  return setStoryFlagValue(
    flags,
    "tavernUnlocked",
    true
  )
}

export function unlockTavernForEncounter(
  flags: Readonly<StoryFlags>,
  locationId: string,
  encounterId: string
): StoryFlags {
  if (
    locationId !== "twell-outskirts" ||
    encounterId !== "king-goblin-ambush"
  ) {
    return flags
  }

  return unlockTavern(flags)
}
