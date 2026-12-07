import type { CSSProperties } from "react"
import {
  RANK_LABELS,
  RANK_SHORT_LABELS
} from "../deck"
import type {
  Card,
  PlayerId
} from "../types"
import {
  CardBackSeal,
  SuitEmblem
} from "./SuitArtwork"

type Variant = "hand" | "board" | "opponent" | "mini"

type Props = {
  card?: Card
  faceDown?: boolean
  selected?: boolean
  disabled?: boolean
  owner?: PlayerId
  variant?: Variant
  onClick?: () => void
  className?: string
  ariaLabel?: string
  style?: CSSProperties
}

function FaceFigure({ card }: { card: Card }) {
  const king = card.rank === 13
  const queen = card.rank === 12
  const jack = card.rank === 11

  return (
    <svg
      className="architect-card__figure"
      viewBox="0 0 90 112"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M8 112 C10 84 24 68 45 68 C66 68 80 84 82 112 Z"
        fill="var(--suit-ink)"
        opacity="0.9"
      />
      <path
        d="M19 112 C22 88 32 75 45 75 C58 75 68 88 71 112 Z"
        fill="var(--suit-accent)"
        opacity="0.85"
      />
      <path
        d="M45 75 L45 108 M28 84 L45 94 L62 84"
        fill="none"
        stroke="var(--suit-line)"
        strokeWidth="1.2"
        opacity="0.6"
      />
      <ellipse
        cx="45"
        cy="46"
        rx="16"
        ry="20"
        fill="var(--card-ivory)"
        stroke="var(--suit-line)"
        strokeWidth="1.3"
      />
      <path
        d="M31 42 C33 54 38 64 45 68 C52 64 57 54 59 42 C55 52 50 56 45 57 C40 56 35 52 31 42 Z"
        fill={queen ? "var(--suit-ink)" : "var(--suit-ink)"}
        opacity={jack ? 0.25 : 0.9}
      />
      <path
        d="M35 41 L39 42 M51 42 L55 41"
        stroke="var(--suit-line)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M45 44 L43 50 L47 50"
        fill="none"
        stroke="var(--suit-line)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {king && (
        <g>
          <path
            d="M25 28 L29 15 L37 24 L45 10 L53 24 L61 15 L65 28 Z"
            fill="var(--suit-accent)"
            stroke="var(--suit-line)"
            strokeWidth="1.2"
          />
          <circle cx="45" cy="10" r="2" fill="var(--suit-line)" />
        </g>
      )}
      {queen && (
        <g>
          <path
            d="M27 30 L30 18 L38 27 L45 17 L52 27 L60 18 L63 30 Z"
            fill="var(--suit-accent)"
            stroke="var(--suit-line)"
            strokeWidth="1.1"
          />
          <path
            d="M28 31 C22 42 22 54 27 66 M62 31 C68 42 68 54 63 66"
            fill="none"
            stroke="var(--suit-ink)"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.9"
          />
        </g>
      )}
      {jack && (
        <g>
          <path
            d="M28 29 C30 18 38 14 45 14 C54 14 62 20 62 31 C54 25 37 25 28 29 Z"
            fill="var(--suit-ink)"
            stroke="var(--suit-line)"
            strokeWidth="1.1"
          />
          <path
            d="M60 20 C68 14 75 10 79 6 C75 16 68 23 59 27 Z"
            fill="var(--suit-accent)"
            stroke="var(--suit-line)"
            strokeWidth="0.9"
          />
        </g>
      )}
    </svg>
  )
}

function FaceArtwork({ card }: { card: Card }) {
  return (
    <div className="architect-card__face">
      <span className="architect-card__face-halo" />
      <FaceFigure card={card} />
      <span className="architect-card__chest-seal">
        <SuitEmblem suit={card.suit} />
      </span>
      <span className="architect-card__face-title">
        {RANK_LABELS[card.rank]}
      </span>
    </div>
  )
}

function AceArtwork({ card }: { card: Card }) {
  return (
    <div className="architect-card__ace">
      <span className="architect-card__ace-rays" />
      <span className="architect-card__ace-emblem">
        <SuitEmblem suit={card.suit} />
      </span>
      <svg
        className="architect-card__laurel"
        viewBox="0 0 120 120"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M22 92 C36 104 52 108 60 108 C68 108 84 104 98 92"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M30 86 C26 80 26 74 30 70 C34 76 34 82 30 86 Z"
          fill="currentColor"
        />
        <path
          d="M90 86 C94 80 94 74 90 70 C86 76 86 82 90 86 Z"
          fill="currentColor"
        />
        <path
          d="M24 80 C20 74 20 68 24 64 C28 70 28 76 24 80 Z"
          fill="currentColor"
        />
        <path
          d="M96 80 C100 74 100 68 96 64 C92 70 92 76 96 80 Z"
          fill="currentColor"
        />
      </svg>
      <span className="architect-card__ace-mark">A</span>
    </div>
  )
}

function PipArtwork({ card }: { card: Card }) {
  return (
    <div className="architect-card__pip">
      <span className="architect-card__pip-ring" />
      <SuitEmblem suit={card.suit} />
      <span className="architect-card__pip-rank">
        {RANK_SHORT_LABELS[card.rank]}
      </span>
    </div>
  )
}

export default function ArchitectCard({
  card,
  faceDown = false,
  selected = false,
  disabled = false,
  owner,
  variant = "hand",
  onClick,
  className = "",
  ariaLabel,
  style
}: Props) {
  const classes = [
    "architect-card",
    `architect-card--${variant}`,
    selected ? "is-selected" : "",
    disabled ? "is-disabled" : "",
    faceDown ? "is-facedown" : "",
    className
  ]
    .filter(Boolean)
    .join(" ")

  const label =
    ariaLabel ??
    (card
      ? `${RANK_LABELS[card.rank]} of ${card.suit}${owner ? `, placed by ${owner}` : ""}`
      : "Face-down card")

  const content = faceDown || !card ? (
    <div className="architect-card__back">
      <span className="architect-card__back-grain" />
      <CardBackSeal />
      <span className="architect-card__back-title">
        The Architect
      </span>
      <span className="architect-card__back-flourish">
        ✦
      </span>
    </div>
  ) : (
    <>
      <span className="architect-card__frame" aria-hidden="true" />
      <span className="architect-card__sheen" aria-hidden="true" />
      <span className="architect-card__corner architect-card__corner--top">
        <span className="architect-card__rank">
          {RANK_SHORT_LABELS[card.rank]}
        </span>
        <SuitEmblem
          suit={card.suit}
          className="architect-card__corner-suit"
        />
      </span>
      <span className="architect-card__center">
        {card.rank === 14 ? (
          <AceArtwork card={card} />
        ) : card.rank >= 11 ? (
          <FaceArtwork card={card} />
        ) : (
          <PipArtwork card={card} />
        )}
      </span>
      <span className="architect-card__corner architect-card__corner--bottom">
        <span className="architect-card__rank">
          {RANK_SHORT_LABELS[card.rank]}
        </span>
        <SuitEmblem
          suit={card.suit}
          className="architect-card__corner-suit"
        />
      </span>
    </>
  )

  if (onClick) {
    return (
      <button
        type="button"
        className={classes}
        data-suit={card?.suit}
        data-face={
          card && card.rank >= 11
            ? "true"
            : undefined
        }
        onClick={onClick}
        disabled={disabled}
        aria-label={label}
        aria-pressed={selected}
        style={style}
      >
        {content}
      </button>
    )
  }

  return (
    <div
      className={classes}
      data-suit={card?.suit}
      data-face={
        card && card.rank >= 11
          ? "true"
          : undefined
      }
      role="img"
      aria-label={label}
      style={style}
    >
      {content}
    </div>
  )
}
