import type { Unit } from "../models/unit"
import { getAbilityApCost } from "../abilities/abilityRegistry"


type Props = {
  actor: Unit

  selectedAbilityId: string | null

  onSelectAbility: (
    abilityId: string
  ) => void

  disabled?: boolean
}


export default function AbilityBar({
  actor,
  selectedAbilityId,
  onSelectAbility,
  disabled
}: Props) {


  return (

    <div style={{ marginTop: 20 }}>


      <h2>
        {actor.name}'s Turn
      </h2>


      {
        actor.abilities.map(
          ability => {
            const apCost = getAbilityApCost(ability)
            const insufficientAp = (actor.ap ?? 0) < apCost

            return (

            <button

              key={ability.id}

              onClick={() =>
                onSelectAbility(
                  ability.id
                )
              }

              disabled={disabled || insufficientAp}

              style={{

                marginRight: 10,

                padding: "8px 12px",

                border:
                  selectedAbilityId === ability.id
                    ? "2px solid yellow"
                    : undefined

              }}

            >

              {ability.name} ({apCost} AP)

            </button>

            )
          }
        )

      }


      {
        selectedAbilityId && (

          <div style={{ marginTop: 10 }}>

            Select a target (healing abilities target allies)

          </div>

        )

      }


    </div>

  )
}