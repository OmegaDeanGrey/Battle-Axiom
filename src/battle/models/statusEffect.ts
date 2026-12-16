export type StatusEffectModifiers = {
  attackPercent?: number
  defensePercent?: number
  speedPercent?: number
}

export type StatusEffect = {
  id: string
  name: string

  duration: number

  /** When true, the unit's current turn does not decrement duration. */
  skipNextTurnDecrement?: boolean

  modifiers?: StatusEffectModifiers

  onTurnStart?: {
    type: "damage"
    amount: number
  }
}