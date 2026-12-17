import { useEffect, useState } from "react"
import { useGame } from "../context/GameContext"
import type {
  SaveListEntry,
  VoidSaveResult
} from "../save/saveManager"
import type { SaveSlot } from "../save/saveSchema"
import {
  AUTOSAVE_SLOT,
  MANUAL_SAVE_SLOTS,
  getSaveSlotLabel
} from "../save/saveSchema"
import ConfirmDialog from "./ConfirmDialog"
import "./SaveSlotModal.css"

type SaveSlotModalProps = {
  mode: "save" | "load"
  onClose: () => void
  onLoaded?: (location: string) => void
  requireDiscardConfirmation?: boolean
}

type PendingAction =
  | {
      kind: "load"
      slot: SaveSlot
    }
  | {
      kind: "delete"
      slot: SaveSlot
    }
  | {
      kind: "save"
      slot: SaveSlot
      overwrite: boolean
    }

function formatPlaytime(
  seconds: number
): string {
  const totalMinutes =
    Math.floor(seconds / 60)
  const hours =
    Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  if (hours === 0) {
    return `${minutes}m`
  }

  return `${hours}h ${minutes}m`
}

function formatDate(value: string): string {
  return new Date(value).toLocaleString()
}

export default function SaveSlotModal({
  mode,
  onClose,
  onLoaded,
  requireDiscardConfirmation = false
}: SaveSlotModalProps) {
  const {
    canSave,
    saveGame,
    loadGame,
    listSaves,
    deleteSave
  } = useGame()

  const [entries, setEntries] =
    useState<SaveListEntry[]>([])
  const [busySlot, setBusySlot] =
    useState<SaveSlot | null>(null)
  const [feedback, setFeedback] =
    useState<string | null>(null)
  const [pendingAction, setPendingAction] =
    useState<PendingAction | null>(null)

  useEffect(() => {
    let active = true

    listSaves()
      .then(saves => {
        if (active) {
          setEntries(saves)
        }
      })
      .catch(() => {
        if (active) {
          setFeedback(
            "Saved games could not be loaded."
          )
        }
      })

    return () => {
      active = false
    }
  }, [listSaves])

  function findEntry(
    slot: SaveSlot
  ): SaveListEntry | undefined {
    return entries.find(
      entry => entry.slot === slot
    )
  }

  async function performSave(
    slot: SaveSlot,
    overwrite: boolean
  ) {
    setBusySlot(slot)
    setFeedback(null)

    const result = await saveGame(
      slot,
      { overwrite }
    )

    if (!result.ok) {
      setFeedback(result.message)
      setBusySlot(null)
      return
    }

    const saves = await listSaves()
    setEntries(saves)
    setFeedback(
      `Saved to ${getSaveSlotLabel(slot)}.`
    )
    setBusySlot(null)
  }

  async function performLoad(
    slot: SaveSlot
  ) {
    setBusySlot(slot)
    setFeedback(null)

    const result = await loadGame(slot)

    if (!result.ok) {
      setFeedback(result.message)
      setBusySlot(null)
      return
    }

    onLoaded?.(result.location)
    onClose()
  }

  async function performDelete(
    slot: SaveSlot
  ) {
    setBusySlot(slot)
    setFeedback(null)

    const result: VoidSaveResult =
      await deleteSave(slot)

    if (!result.ok) {
      setFeedback(result.message)
      setBusySlot(null)
      return
    }

    const saves = await listSaves()
    setEntries(saves)
    setFeedback(
      `${getSaveSlotLabel(slot)} deleted.`
    )
    setBusySlot(null)
  }

  function requestLoad(slot: SaveSlot) {
    if (requireDiscardConfirmation) {
      setPendingAction({
        kind: "load",
        slot
      })
      return
    }

    void performLoad(slot)
  }

  function requestDelete(slot: SaveSlot) {
    setPendingAction({
      kind: "delete",
      slot
    })
  }

  function requestSave(slot: SaveSlot) {
    if (!canSave) {
      setFeedback(
        "Saving is unavailable during battles, dialogue, or transitions."
      )
      return
    }

    const existing = findEntry(slot)

    if (existing) {
      setPendingAction({
        kind: "save",
        slot,
        overwrite: true
      })
      return
    }

    void performSave(slot, false)
  }

  function handleConfirm() {
    if (!pendingAction) return

    const action = pendingAction
    setPendingAction(null)

    if (action.kind === "load") {
      void performLoad(action.slot)
      return
    }

    if (action.kind === "delete") {
      void performDelete(action.slot)
      return
    }

    void performSave(
      action.slot,
      action.overwrite
    )
  }

  function confirmationCopy() {
    if (!pendingAction) {
      return {
        title: "",
        message: "",
        confirmLabel: "Confirm",
        danger: false
      }
    }

    if (pendingAction.kind === "load") {
      return {
        title: "Load this save?",
        message:
          "Your current progress will be replaced with the saved game.",
        confirmLabel: "Load Game",
        danger: true
      }
    }

    if (pendingAction.kind === "delete") {
      return {
        title: "Delete this save?",
        message:
          "This save will be permanently removed.",
        confirmLabel: "Delete",
        danger: true
      }
    }

    return {
      title: "Overwrite this save?",
      message:
        "The existing save in this slot will be permanently replaced.",
      confirmLabel: "Overwrite",
      danger: true
    }
  }

  const confirmation = confirmationCopy()
  const busy = busySlot !== null
  const autosave = findEntry(AUTOSAVE_SLOT)

  return (
    <div
      className="save-modal-backdrop"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="save-modal"
        role="dialog"
        aria-modal="true"
        aria-label={
          mode === "save"
            ? "Save Game"
            : "Load Game"
        }
        onClick={event =>
          event.stopPropagation()
        }
      >
        <header className="save-modal-header">
          <h2>
            {mode === "save"
              ? "Save Game"
              : "Load Game"}
          </h2>
          <button
            type="button"
            className="save-close-button"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </header>

        {!canSave && mode === "save" && (
          <p className="save-warning">
            Saving is unavailable while combat,
            dialogue, or a transition is active.
          </p>
        )}

        <div className="save-slot-list">
          {MANUAL_SAVE_SLOTS.map(slot => {
            const entry = findEntry(slot)
            const data = entry?.data

            return (
              <section
                key={slot}
                className="save-slot"
              >
                <div className="save-slot-details">
                  <h3>
                    {getSaveSlotLabel(slot)}
                  </h3>

                  {data ? (
                    <>
                      <p>
                        {data.partyLevels
                          .map(
                            hero =>
                              `${hero.name} Lv ${hero.level}`
                          )
                          .join(" · ") ||
                          "No party recorded"}
                      </p>
                      <p>
                        {data.currentLocation} ·{" "}
                        {formatPlaytime(
                          data.playtimeSeconds
                        )}
                      </p>
                      <small>
                        {formatDate(
                          data.updatedAt
                        )}
                      </small>
                    </>
                  ) : (
                    <p className="save-empty">
                      Empty slot
                    </p>
                  )}
                </div>

                <div className="save-slot-actions">
                  {mode === "save" && (
                    <button
                      type="button"
                      onClick={() =>
                        requestSave(slot)
                      }
                      disabled={busy || !canSave}
                    >
                      {data
                        ? "Overwrite"
                        : "Save Here"}
                    </button>
                  )}

                  {data && (
                    <button
                      type="button"
                      onClick={() =>
                        requestLoad(slot)
                      }
                      disabled={busy}
                    >
                      Load
                    </button>
                  )}

                  {data && (
                    <button
                      type="button"
                      className="save-delete"
                      onClick={() =>
                        requestDelete(slot)
                      }
                      disabled={busy}
                    >
                      Delete
                    </button>
                  )}
                </div>
              </section>
            )
          })}

          {autosave && (
            <section className="save-slot save-autosave">
              <div className="save-slot-details">
                <h3>Autosave</h3>
                <p>
                  {autosave.data.partyLevels
                    .map(
                      hero =>
                        `${hero.name} Lv ${hero.level}`
                    )
                    .join(" · ") ||
                    "No party recorded"}
                </p>
                <p>
                  {autosave.data.currentLocation} ·{" "}
                  {formatPlaytime(
                    autosave.data.playtimeSeconds
                  )}
                </p>
                <small>
                  {formatDate(
                    autosave.data.updatedAt
                  )}
                </small>
              </div>

              <div className="save-slot-actions">
                <button
                  type="button"
                  onClick={() =>
                    requestLoad(autosave.slot)
                  }
                  disabled={busy}
                >
                  Load
                </button>
              </div>
            </section>
          )}
        </div>

        {feedback && (
          <p
            className="save-feedback"
            aria-live="polite"
          >
            {feedback}
          </p>
        )}

        {busy && (
          <p className="save-feedback">Working…</p>
        )}
      </div>

      {pendingAction && (
        <ConfirmDialog
          title={confirmation.title}
          message={confirmation.message}
          confirmLabel={
            confirmation.confirmLabel
          }
          danger={confirmation.danger}
          onConfirm={handleConfirm}
          onCancel={() =>
            setPendingAction(null)
          }
        />
      )}
    </div>
  )
}
