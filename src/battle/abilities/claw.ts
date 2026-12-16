import type { Ability } from "../models/ability"

export const Claw: Ability = {
  id: "claw",
  name: "Claw",
  apCost: 3,
  target: "enemy",
  effects: [
    {
      type: "damage",
      amount: 15,
      multiplier: 0.9,
      pierceChance: 0.35,
      pierceDefPercent: 0.5
    }
  ]
}
