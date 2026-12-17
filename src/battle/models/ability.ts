import type { StatusEffect } from "./statusEffect"

export type AbilityTarget =
  | "enemy"
  | "ally"
  | "self"

export type AbilityEffect =
  | {
      type: "damage"
      amount: number
      multiplier?: number
      /** Chance to bypass portion of target DEF for this hit (0-1). */
      pierceChance?: number
      /** Portion of target DEF ignored when pierce triggers (0-1). */
      pierceDefPercent?: number
      /** Apply status only when this damage hit lands. */
      onHitStatus?: StatusEffect
      onHitStatusChance?: number
      /** Apply status to source on successful hit. */
      onHitSelfStatus?: StatusEffect
    }
  | {
      type: "applyStatus"
      status: StatusEffect
    }
  | {
      type: "heal"
      amount: number
    }
  | {
      type: "restoreAp"
      amount: number
    }
  | {
      type: "removeStatus"
      statusId: string
    }
  | {
      type: "revive"
      hpPercent: number
    }

export type Ability = {
  id: string
  name: string

  apCost?: number
  target?: AbilityTarget
  accuracy?: number

  effects: AbilityEffect[]
}
