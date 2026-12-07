import type { Card, PlayerId } from "../types"
import ArchitectCard from "./ArchitectCard"

type Props = {
  cards: readonly Card[]
  owner: PlayerId
  selectedCardId?: string | null
  onSelect?: (cardId: string) => void
  disabled?: boolean
  reveal?: boolean
  label?: string
  compact?: boolean
}

export default function ArchitectHand({
  cards,
  owner,
  selectedCardId = null,
  onSelect,
  disabled = false,
  reveal = false,
  label,
  compact = false
}: Props) {
  const isPlayer = owner === "player"
  const showFaces = isPlayer || reveal

  return (
    <div
      className={[
        "architect-hand",
        isPlayer
          ? "architect-hand--player"
          : "architect-hand--opponent",
        compact ? "architect-hand--compact" : ""
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label={
        label ??
        (isPlayer
          ? "Your hand"
          : "The Architect's hand")
      }
    >
      {cards.map((card, index) => {
        const selected =
          isPlayer &&
          selectedCardId === card.id

        return (
          <div
            key={card.id}
            className="architect-hand__slot"
            style={{
              animationDelay: `${index * 90}ms`
            }}
          >
            <ArchitectCard
              card={
                showFaces ? card : undefined
              }
              faceDown={!showFaces}
              selected={selected}
              disabled={disabled && isPlayer}
              variant={
                compact
                  ? "mini"
                  : isPlayer
                    ? "hand"
                    : "opponent"
              }
              onClick={
                isPlayer && onSelect
                  ? () => onSelect(card.id)
                  : undefined
              }
              ariaLabel={
                showFaces
                  ? undefined
                  : "Face-down Architect card"
              }
            />
          </div>
        )
      })}

      {cards.length === 0 && (
        <div className="architect-hand__empty">
          No cards remain.
        </div>
      )}
    </div>
  )
}
