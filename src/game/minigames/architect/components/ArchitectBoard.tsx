import {
  SCORING_LINES
} from "../scoring"
import type {
  Card,
  MatchState
} from "../types"
import ArchitectCard from "./ArchitectCard"

type Props = {
  match: MatchState
  selectedCard: Card | null
  canPlace: boolean
  onPlace: (position: number) => void
  highlightedLineIds: readonly string[]
}

function lastPlacementPosition(
  match: MatchState
): number | null {
  for (
    let index = match.board.events.length - 1;
    index >= 0;
    index -= 1
  ) {
    const event = match.board.events[index]

    if (
      event.position !== undefined &&
      event.actor !== null
    ) {
      return event.position
    }
  }

  return null
}

export default function ArchitectBoard({
  match,
  selectedCard,
  canPlace,
  onPlace,
  highlightedLineIds
}: Props) {
  const highlightPositions = new Set<number>()

  for (const lineId of highlightedLineIds) {
    const line = SCORING_LINES.find(
      item => item.id === lineId
    )

    if (line) {
      for (const position of line.positions) {
        highlightPositions.add(position)
      }
    }
  }

  const lastPlaced = lastPlacementPosition(match)

  const highlightLines = highlightedLineIds
    .map(lineId =>
      SCORING_LINES.find(
        line => line.id === lineId
      )
    )
    .filter(
      (
        line
      ): line is (typeof SCORING_LINES)[number] =>
        Boolean(line)
    )

  return (
    <div className="architect-board-wrap">
      <div className="architect-board-wrap__ornament architect-board-wrap__ornament--tl" />
      <div className="architect-board-wrap__ornament architect-board-wrap__ornament--tr" />
      <div className="architect-board-wrap__ornament architect-board-wrap__ornament--bl" />
      <div className="architect-board-wrap__ornament architect-board-wrap__ornament--br" />

      <div
        className="architect-board"
        role="grid"
        aria-label={`Board ${match.board.boardNumber}, three by three`}
      >
        {match.board.board.map((slot, position) => {
          const highlighted =
            highlightPositions.has(position)

          return (
            <div
              key={position}
              className={[
                "architect-board__slot",
                slot
                  ? "has-card"
                  : "is-empty",
                highlighted
                  ? "is-scored"
                  : "",
                lastPlaced === position
                  ? "is-just-placed"
                  : ""
              ]
                .filter(Boolean)
                .join(" ")}
              role="gridcell"
            >
              {slot ? (
                <>
                  <ArchitectCard
                    card={slot.card}
                    owner={slot.owner}
                    variant="board"
                  />
                  <span
                    className={[
                      "architect-board__owner",
                      `architect-board__owner--${slot.owner}`
                    ].join(" ")}
                    title={
                      slot.owner === "player"
                        ? "Placed by you"
                        : "Placed by the Architect"
                    }
                  >
                    {slot.owner === "player"
                      ? "◆"
                      : "▲"}
                  </span>
                </>
              ) : (
                <button
                  type="button"
                  className={[
                    "architect-board__empty",
                    canPlace && selectedCard
                      ? "is-available"
                      : ""
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() =>
                    onPlace(position)
                  }
                  disabled={
                    !canPlace || !selectedCard
                  }
                  aria-label={
                    selectedCard
                      ? `Place ${selectedCard.rank} of ${selectedCard.suit} here`
                      : "Empty board position. Select a card first."
                  }
                >
                  <span className="architect-board__empty-mark">
                    ✦
                  </span>
                  <span className="architect-board__empty-label">
                    {selectedCard
                      ? "Place here"
                      : "Open"}
                  </span>
                </button>
              )}
            </div>
          )
        })}

        {highlightLines.map(line => (
          <span
            key={line.id}
            className={[
              "architect-board__beam",
              `architect-board__beam--${line.id}`
            ].join(" ")}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  )
}
