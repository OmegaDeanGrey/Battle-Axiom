import type { Ability } from "../models/ability"

export const BasicAttack: Ability = {
  id: "basic_attack",
  name: "Basic Attack",
  apCost: 0,

  effects: [
    {
      type: "damage",
      amount: 15,
      multiplier: 1
    }
  ]
}