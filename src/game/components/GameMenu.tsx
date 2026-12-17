import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useGame } from "../context/GameContext"
import PartyScreenModal from "./PartyScreenModal"
import SaveSlotModal from "./SaveSlotModal"
import ConfirmDialog from "./ConfirmDialog"
import "./GameMenu.css"

type SaveMode = "save" | "load"

export default function GameMenu() {
  const location = useLocation()
  const navigate = useNavigate()
  const {
    canSave,
    startNewGame,
    clearAllSaves,
    autosaveError
  } = useGame()

  const [menuOpen, setMenuOpen] = useState(false)
  const [partyOpen, setPartyOpen] = useState(false)
  const [saveMode, setSaveMode] =
    useState<SaveMode | null>(null)
  const [confirmReturn, setConfirmReturn] =
    useState(false)
  const [confirmReset, setConfirmReset] =
    useState(false)
  const [confirmClear, setConfirmClear] =
    useState(false)
  const [feedback, setFeedback] =
    useState<string | null>(null)

  if (
    location.pathname === "/" ||
    location.pathname === "/party"
  ) {
    return null
  }

  function openSave(mode: SaveMode) {
    setSaveMode(mode)
    setMenuOpen(false)
  }

  async function handleClearSaves() {
    const result = await clearAllSaves()

    setFeedback(
      result.ok
        ? "All saved games were cleared."
        : result.message
    )
  }

  return (
    <>
      <button
        type="button"
        className="game-menu-button"
        onClick={() =>
          setMenuOpen(open => !open)
        }
        aria-label="Open game menu"
        aria-expanded={menuOpen}
      >
        <span className="game-menu-icon">☰</span>
        <span className="game-menu-label">
          Menu
        </span>
      </button>

      {menuOpen && (
        <>
          <div
            className="game-menu-dismiss"
            onClick={() =>
              setMenuOpen(false)
            }
          />

          <nav
            className="game-menu-panel"
            aria-label="Game menu"
          >
            <button
              type="button"
              onClick={() => {
                setPartyOpen(true)
                setMenuOpen(false)
              }}
            >
              Party
            </button>

            <button
              type="button"
              onClick={() =>
                openSave("save")
              }
            >
              Save Game
            </button>

            <button
              type="button"
              onClick={() =>
                openSave("load")
              }
            >
              Load Game
            </button>

            <button
              type="button"
              onClick={() => {
                setConfirmReturn(true)
                setMenuOpen(false)
              }}
            >
              Return to Main Menu
            </button>

            {!canSave && (
              <p className="game-menu-note">
                Saving is unavailable in the current state.
              </p>
            )}

            {import.meta.env.DEV && (
              <div className="game-menu-dev">
                <h3>Development</h3>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmReset(true)
                    setMenuOpen(false)
                  }}
                >
                  Reset Game
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmClear(true)
                    setMenuOpen(false)
                  }}
                >
                  Clear All Saves
                </button>
              </div>
            )}
          </nav>
        </>
      )}

      {partyOpen && (
        <PartyScreenModal
          onClose={() =>
            setPartyOpen(false)
          }
        />
      )}

      {saveMode && (
        <SaveSlotModal
          mode={saveMode}
          requireDiscardConfirmation={
            saveMode === "load"
          }
          onLoaded={path =>
            navigate(path)
          }
          onClose={() =>
            setSaveMode(null)
          }
        />
      )}

      {(autosaveError || feedback) && (
        <div
          className="game-menu-feedback"
          aria-live="polite"
        >
          {feedback ?? autosaveError}
        </div>
      )}

      {confirmReturn && (
        <ConfirmDialog
          title="Return to Main Menu?"
          message="Your current playthrough will remain in memory, but unsaved progress may be lost when the page reloads."
          confirmLabel="Return"
          onConfirm={() => {
            setConfirmReturn(false)
            navigate("/")
          }}
          onCancel={() =>
            setConfirmReturn(false)
          }
        />
      )}

      {confirmReset && (
        <ConfirmDialog
          title="Reset the current game?"
          message="This clears all in-memory progress and starts a new game. Saved games are not deleted."
          confirmLabel="Reset Game"
          danger
          onConfirm={() => {
            startNewGame()
            setConfirmReset(false)
            navigate("/party")
          }}
          onCancel={() =>
            setConfirmReset(false)
          }
        />
      )}

      {confirmClear && (
        <ConfirmDialog
          title="Clear all saved games?"
          message="This permanently deletes every manual save and the autosave. Your current playthrough is not reset."
          confirmLabel="Clear Saves"
          danger
          onConfirm={() => {
            setConfirmClear(false)
            void handleClearSaves()
          }}
          onCancel={() =>
            setConfirmClear(false)
          }
        />
      )}
    </>
  )
}
