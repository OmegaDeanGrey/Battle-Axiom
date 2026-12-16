import { useState } from "react"
import { useNavigate } from "react-router-dom"
import type { Unit } from "../../battle/models/unit"

import HeroInfoPanel
from "./HeroInfoPanel"

import PartySynergyPanel
from "./PartySynergyPanel"

import HeroNamingModal
from "./HeroNamingModal"

import { HeroRoster } from "../roster/heroRoster"

import { useGame } 
from "../context/GameContext"

import "./PartySelection.css"



export default function PartySelection() {


  const navigate = useNavigate()


  const {
    setParty,
    registerHeroes
  } = useGame()



  const [heroNameInput, setHeroNameInput] =
    useState("")


  const [pendingHero, setPendingHero] =
    useState<Unit | null>(null)


  const [heroToRemove, setHeroToRemove] =
    useState<Unit | null>(null)


  const [showNameModal, setShowNameModal] =
    useState(false)


  const [selectedHeroes, setSelectedHeroes] =
    useState<Unit[]>([])


  const [previewHero, setPreviewHero] =
    useState<Unit | null>(null)



  function removeHero(heroId: string) {


    setSelectedHeroes(
      selectedHeroes.filter(
        hero =>
          hero.id !== heroId
      )
    )


    if (
      previewHero?.id === heroId
    ) {

      setPreviewHero(null)

    }

  }




  return (

    <div

      style={{
        padding: 30
      }}

      id="partyselectscreen"

    >


      <h1>
        Choose 3 Heroes
      </h1>



      <h2 className="available-heroes-heading">
        Available Heroes
      </h2>



      <div className="available-heroes-row">


      {
        HeroRoster.map(
          createHero => {


            const preview =
              createHero()


            const selectedCount =
              selectedHeroes.filter(
                hero =>
                  hero.heroClass === preview.heroClass
              ).length



            return (

              <button


                key={preview.name}


                onClick={() => {

                  const hero =
                    createHero()

                  setPreviewHero(hero)

                }}


                className="partybuttons"


                style={{


                  backgroundImage:
                    `url(${preview.portrait})`,


                  backgroundSize:
                    "cover",


                  backgroundPosition:
                    "center",


                  backgroundRepeat:
                    "no-repeat",



                  border:

                    selectedCount === 3

                      ? "8px solid gold"

                    : selectedCount === 2

                      ? "6px solid yellow"

                    : selectedCount === 1

                      ? "4px solid white"

                    : "2px solid darkblue"


                }}


              >

                <div className="hero-name">

                  {preview.name}

                </div>


              </button>

            )

          }

        )

      }


      </div>

      <div className="party-selection-lower">
        <div className="party-selection-info-slot">
          {previewHero ? (
            <HeroInfoPanel
              hero={previewHero}
              partyFull={selectedHeroes.length >= 3}
              onAddToParty={() => {
                if (!previewHero) {
                  return
                }

                if (selectedHeroes.length >= 3) {
                  return
                }

                setPendingHero(previewHero)
                setHeroNameInput(previewHero.heroClass)
                setShowNameModal(true)
              }}
            />
          ) : (
            <div className="hero-info-panel hero-info-panel--placeholder">
              <div className="hero-info-panel-content">
                <h2>Select a Hero</h2>
                <p className="hero-description">
                  Choose a hero card above to review their stats, traits, and class.
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="party-selection-side">
          <h2 className="selected-party-heading">Selected Party</h2>

          <div id="selectedheroes">
            {[0, 1, 2].map((slotIndex) => {
              const hero = selectedHeroes[slotIndex]

              if (!hero) {
                return (
                  <div
                    key={`empty-slot-${slotIndex}`}
                    className="party-slot-empty"
                    aria-hidden="true"
                  >
                    <span>Empty Slot</span>
                  </div>
                )
              }

              return (
                <div
                  key={hero.id}
                  onClick={() => setHeroToRemove(hero)}
                  className="partybuttons party-slot-card"
                  style={{
                    backgroundImage: `url(${hero.portrait})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                    border: "2px solid darkblue",
                    color: "white"
                  }}
                >
                  <div className="hero-name">{hero.name}</div>
                </div>
              )
            })}
          </div>

          <PartySynergyPanel
            party={selectedHeroes}
          />

          <div className="party-selection-begin">
            <button
              disabled={selectedHeroes.length !== 3}
              onClick={() => {
                setParty(selectedHeroes)
                registerHeroes(selectedHeroes)
                navigate("/world")
              }}
              className="buttons begin-button"
              style={{
                color:
                  selectedHeroes.length === 3
                    ? "yellow"
                    : "white"
              }}
            >
              Begin
            </button>
          </div>
        </div>
      </div>






      {
        showNameModal &&
        pendingHero && (


          <HeroNamingModal


            heroClass={
              pendingHero.heroClass
            }


            heroNameInput={
              heroNameInput
            }


            onNameChange={
              setHeroNameInput
            }



            onConfirm={() => {


              if (!pendingHero) {
                return
              }



              const namedHero = {


                ...pendingHero,


                name:

                  heroNameInput.trim()

                    ||

                  pendingHero.heroClass


              }



              setSelectedHeroes([

                ...selectedHeroes,


                {

                  ...namedHero,

                  id:
                    crypto.randomUUID()

                }


              ])



              setShowNameModal(false)

              setPendingHero(null)

              setHeroNameInput("")


            }}



            onCancel={() => {


              setShowNameModal(false)


              setPendingHero(null)


            }}


          />


        )

      }






      {

        heroToRemove && (


          <div className="modal-overlay">


            <div className="hero-naming-modal">


              <h2>

                Remove {heroToRemove.name}?

              </h2>



              <button
                className="HNMButtons"
                onClick={() => {


                  removeHero(
                    heroToRemove.id
                  )


                  setHeroToRemove(null)


                }}

              >

                Remove

              </button>




              <button
                className="HNMButtons"
                onClick={() =>
                  setHeroToRemove(null)
                }

              >

                Cancel

              </button>



            </div>


          </div>


        )

      }




    </div>

  )

}