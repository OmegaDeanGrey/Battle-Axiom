import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useGame } from "../game/context/GameContext"
import SaveSlotModal from "../game/components/SaveSlotModal"
import ConfirmDialog from "../game/components/ConfirmDialog"
import "../pages/MainMenu.css"

export default function MainMenu() {
  const navigate = useNavigate()
  const {
    continueGame,
    listSaves,
    startNewGame
  } = useGame()

  const [hasSaves, setHasSaves] =
    useState(false)
  const [hasAutosave, setHasAutosave] =
    useState(false)
  const [busy, setBusy] = useState(false)
  const [loadOpen, setLoadOpen] =
    useState(false)
  const [confirmNewGame, setConfirmNewGame] =
    useState(false)
  const [feedback, setFeedback] =
    useState<string | null>(null)

  useEffect(() => {
    let active = true

    listSaves()
      .then(saves => {
        if (active) {
          setHasSaves(saves.length > 0)
          setHasAutosave(
            saves.some(
              save =>
                save.slot === "autosave"
            )
          )
        }
      })
      .catch(() => {
        if (active) {
          setFeedback(
            "Saved games could not be checked."
          )
        }
      })

    return () => {
      active = false
    }
  }, [listSaves])

  function startFreshGame() {
    startNewGame()
    navigate("/party")
  }

  function requestNewGame() {
    if (hasAutosave) {
      setConfirmNewGame(true)
      return
    }

    startFreshGame()
  }

  async function handleContinue() {
    setBusy(true)
    setFeedback(null)

    const result = await continueGame()

    if (!result.ok) {
      setFeedback(result.message)
      setBusy(false)
      return
    }

    navigate(result.location)
  }

  return (
    <div id="mainmenu">
      <h1 id="MMTitle">
        Battle Axiom
      </h1>

      <div className="MMMenuButtons">
        <button
          onClick={handleContinue}
          id="MMButton"
          disabled={!hasSaves || busy}
        >
          Continue
        </button>

        <button
          onClick={() =>
            setLoadOpen(true)
          }
          id="MMLoadButton"
          disabled={!hasSaves || busy}
        >
          Load Game
        </button>

        <button
          onClick={requestNewGame}
          id="MMNewButton"
          disabled={busy}
        >
          New Game
        </button>
      </div>

      {feedback && (
        <p
          className="MMFeedback"
          aria-live="polite"
        >
          {feedback}
        </p>
      )}

      {loadOpen && (
        <SaveSlotModal
          mode="load"
          onLoaded={path =>
            navigate(path)
          }
          onClose={() =>
            setLoadOpen(false)
          }
        />
      )}

      {confirmNewGame && (
        <ConfirmDialog
          title="Start a new game?"
          message="Your autosave will be left untouched, but the next autosave checkpoint will replace it."
          confirmLabel="New Game"
          danger
          onConfirm={() => {
            setConfirmNewGame(false)
            startFreshGame()
          }}
          onCancel={() =>
            setConfirmNewGame(false)
          }
        />
      )}
    </div>
  )
}
