export type KeyItemId =
  | "goblinKingCrown"

export interface KeyItem {
  id: KeyItemId
  name: string
  description: string
  image: string
}

export const KeyItemRegistry: Record<KeyItemId, KeyItem> = {
  goblinKingCrown: {
    id: "goblinKingCrown",
    name: "Goblin King's Crown",
    description:
      "The battered crown taken from the Goblin King. It is proof of the trouble stirring beyond Twell's fields.",
    image: "/GoblinKingCrown.png"
  }
}

export function isKeyItemId(
  value: string
): value is KeyItemId {
  return Object.prototype.hasOwnProperty.call(
    KeyItemRegistry,
    value
  )
}
