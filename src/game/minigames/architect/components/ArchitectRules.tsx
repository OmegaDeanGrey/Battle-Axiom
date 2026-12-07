import {
  SUITS,
  SUIT_LABELS
} from "../deck"
import {
  COMBINATION_LABELS,
  COMBINATION_POINTS
} from "../scoring"
import type { Combination } from "../types"
import { SuitEmblem } from "./SuitArtwork"

type Props = {
  onClose: () => void
  onPlay?: () => void
}

const SCORING_ROWS: readonly Combination[] = [
  "royalFlush",
  "straightFlush",
  "threeOfAKind",
  "straight",
  "flush",
  "pair",
  "none"
]

const SCORING_EXAMPLES: Record<
  Combination,
  string
> = {
  royalFlush: "Q, K, A of one suit",
  straightFlush: "Three consecutive ranks, one suit",
  threeOfAKind: "Three cards of one rank",
  straight: "Three consecutive ranks, any suit",
  flush: "Three cards of one suit",
  pair: "Two cards of one rank",
  none: "No combination"
}

export default function ArchitectRules({
  onClose,
  onPlay
}: Props) {
  return (
    <div
      className="architect-rules-overlay"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="architect-rules"
        role="dialog"
        aria-modal="true"
        aria-labelledby="architect-rules-title"
        onClick={event =>
          event.stopPropagation()
        }
      >
        <button
          type="button"
          className="architect-rules__close"
          onClick={onClose}
          aria-label="Close rules"
        >
          ×
        </button>

        <header className="architect-rules__header">
          <span className="architect-rules__eyebrow">
            The Architect · Rules of the Table
          </span>
          <h2 id="architect-rules-title">
            Build lines. Steal victories.
          </h2>
          <p>
            Two travelers. Two boards. Nine places
            for a card. The one who finishes a line
            claims everything it is worth.
          </p>
        </header>

        <div className="architect-rules__body">
          <section className="architect-rules__section">
            <h3>The deck</h3>
            <p>
              A traditional fifty-two card deck,
              divided into four suits of thirteen
              ranks. Every suit carries equal value.
            </p>
            <div className="architect-rules__suits">
              {SUITS.map(suit => (
                <div
                  key={suit}
                  className="architect-rules__suit"
                  data-suit={suit}
                >
                  <SuitEmblem
                    suit={suit}
                    className="architect-rules__suit-icon"
                  />
                  <span>{SUIT_LABELS[suit]}</span>
                </div>
              ))}
            </div>
            <p className="architect-rules__note">
              Windmills and Wheat are old Twell
              suits, and the deck itself is said to
              have been cut in the mill town.
            </p>
          </section>

          <section className="architect-rules__section">
            <h3>The board</h3>
            <p>
              Each board is a three-by-three grid.
              Place one card per turn on any
              unoccupied position. When a row,
              column or diagonal is filled, it
              scores immediately. A single card can
              finish several lines at once.
            </p>
            <div className="architect-rules__diagram">
              <div className="architect-rules__mini-grid">
                {Array.from(
                  { length: 9 },
                  (_, index) => (
                    <span key={index} />
                  )
                )}
              </div>
              <ul>
                <li>Three rows</li>
                <li>Three columns</li>
                <li>Two diagonals</li>
                <li>Eight scoring lines in all</li>
              </ul>
            </div>
          </section>

          <section className="architect-rules__section">
            <h3>The architect's edge</h3>
            <p>
              The card that completes a line wins
              the points for that line, no matter
              who placed the cards before it. Watch
              the board for lines your opponent is
              one card away from finishing, and take
              the last place for yourself.
            </p>
            <p className="architect-rules__note">
              The old man is fond of saying:
              <em>
                {" "}“Never build what another man
                can finish.”
              </em>
            </p>
          </section>

          <section className="architect-rules__section">
            <h3>Scoring</h3>
            <div className="architect-rules__table">
              {SCORING_ROWS.map(combination => (
                <div
                  key={combination}
                  className="architect-rules__row"
                >
                  <span>
                    {COMBINATION_LABELS[combination]}
                  </span>
                  <span className="architect-rules__example">
                    {SCORING_EXAMPLES[combination]}
                  </span>
                  <strong>
                    +{COMBINATION_POINTS[combination]}
                  </strong>
                </div>
              ))}
            </div>
            <p>
              Only the highest combination scores for
              a line. Straights may be placed in any
              order. A–2–3 is valid; K–A–2 is not.
            </p>
          </section>

          <section className="architect-rules__section">
            <h3>The match</h3>
            <p>
              A match spans two boards. Three cards
              are dealt to each player, and a
              replacement is drawn after each
              placement until the board is full. You
              always make the first move on the first
              board. On the second board, whoever is
              behind makes the first move; if the
              scores are tied, you make the first
              move. Scores accumulate. The higher
              total after both boards wins.
            </p>
          </section>

          <section className="architect-rules__section">
            <h3>Wagers</h3>
            <p>
              Before play, stake gold on the match.
              The stakes are ten, twenty-five or
              fifty gold. Victory returns twice your
              stake; a draw returns your stake;
              defeat and forfeiture return nothing.
            </p>
          </section>
        </div>

        <footer className="architect-rules__footer">
          <button
            type="button"
            className="architect-button architect-button--ghost"
            onClick={onClose}
          >
            Back to the old man
          </button>
          {onPlay && (
            <button
              type="button"
              className="architect-button architect-button--primary"
              onClick={onPlay}
            >
              Take a seat
            </button>
          )}
        </footer>
      </div>
    </div>
  )
}
