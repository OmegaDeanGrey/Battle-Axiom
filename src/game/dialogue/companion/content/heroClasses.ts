export const HERO_CLASSES = [
  "Knight",
  "Priest",
  "Rogue",
  "Mage",
  "Elven Ranger",
  "Fairy",
  "Witch",
  "Summoner",
  "Baby Dragon"
] as const

export type HeroClass = (typeof HERO_CLASSES)[number]

const HERO_CLASS_RANK = new Map<string, number>(
  HERO_CLASSES.map((heroClass, index) => [
    heroClass,
    index
  ])
)

export function isHeroClass(
  value: string
): value is HeroClass {
  return HERO_CLASS_RANK.has(value)
}

export function getHeroClassRank(
  value: string
): number {
  return HERO_CLASS_RANK.get(value) ?? HERO_CLASSES.length
}

export function compareHeroClasses(
  a: string,
  b: string
): number {
  return getHeroClassRank(a) - getHeroClassRank(b)
}
