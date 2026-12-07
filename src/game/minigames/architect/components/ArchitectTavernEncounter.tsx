import { useState } from "react"
import "../Architect.css"
import ArchitectGame from "./ArchitectGame"
import ArchitectOpponentPortrait from "./ArchitectOpponentPortrait"
import ArchitectRules from "./ArchitectRules"

type View = "dialogue" | "rules" | "game"

type Props = {
  firstTime?: boolean
  description?: string
  firstTimeDescription?: string
  onClose: () => void
}

export default function ArchitectTavernEncounter({
  firstTime = false,
  description,
  firstTimeDescription,
  onClose
}: Props) {
  const [view, setView] =
    useState<View>("dialogue")

  const hint =
    firstTime && firstTimeDescription
      ? firstTimeDescription
      : description ??
        (firstTime
          ? "He studies you for a moment, then smiles and shuffles a worn deck."
          : "The old traveler looks up from a game already spread before him.")

  if (view === "game") {
    return (
      <ArchitectGame
        onReturnToConversation={() =>
          setView("dialogue")
        }
        onExit={onClose}
      />
    )
  }

  return (
    <div className="architect-overlay architect-overlay--dialogue">
      <div className="architect-shell architect-shell--dialogue">
        <div className="architect-encounter">
          <div className="architect-encounter__portrait">
            <ArchitectOpponentPortrait />
          </div>

          <span className="architect-encounter__eyebrow">
            The Kind Old Traveler
          </span>
          <h2>The Architect</h2>

          <p className="architect-encounter__hint">
            {hint}
          </p>

          <blockquote className="architect-encounter__quote">
            “You can learn a great deal about a
            man by watching where he places his
            cards. Sit awhile, traveler. Have you
            ever played the Architect?”
          </blockquote>

          <div className="architect-encounter__actions">
            <button
              type="button"
              className="architect-button architect-button--secondary"
              onClick={() => setView("rules")}
            >
              Teach me how to play
            </button>
            <button
              type="button"
              className="architect-button architect-button--primary"
              onClick={() => setView("game")}
            >
              Let's play
            </button>
            <button
              type="button"
              className="architect-button architect-button--ghost"
              onClick={onClose}
            >
              Perhaps another time
            </button>
          </div>
        </div>
      </div>

      {view === "rules" && (
        <ArchitectRules
          onClose={() => setView("dialogue")}
          onPlay={() => setView("game")}
        />
      )}
    </div>
  )
}
