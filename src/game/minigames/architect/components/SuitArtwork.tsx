import type { Suit } from "../types"

type EmblemProps = {
  suit: Suit
  className?: string
  title?: string
}

function WindmillArtwork() {
  return (
    <g>
      <path
        d="M25 34 L39 34 L43 56 L21 56 Z"
        fill="var(--suit-accent)"
        stroke="var(--suit-line)"
        strokeWidth="1.4"
      />
      <path
        d="M20 34 L44 34 L32 22 Z"
        fill="var(--suit-ink)"
        stroke="var(--suit-line)"
        strokeWidth="1.2"
      />
      <rect
        x="30"
        y="45"
        width="4.5"
        height="11"
        rx="2.2"
        fill="var(--suit-line)"
      />
      <rect
        x="27.5"
        y="38"
        width="3"
        height="4"
        rx="1"
        fill="var(--suit-line)"
      />
      <rect
        x="34"
        y="38"
        width="3"
        height="4"
        rx="1"
        fill="var(--suit-line)"
      />
      <g
        transform="translate(32 28)"
        stroke="var(--suit-line)"
        strokeWidth="1.2"
      >
        {[45, 135, 225, 315].map(angle => (
          <g
            key={angle}
            transform={`rotate(${angle})`}
          >
            <path
              d="M0 0 L-2.4 -16 L2.4 -16 Z"
              fill="var(--suit-ink)"
            />
            <path
              d="M0 -3 L0 -15 M-1.7 -9 L1.7 -9"
              fill="none"
            />
          </g>
        ))}
        <circle
          r="3"
          fill="var(--suit-accent)"
          stroke="var(--suit-line)"
        />
      </g>
    </g>
  )
}

function WheatArtwork() {
  const grains = [
    { y: 20, tilt: 0 },
    { y: 26, tilt: -14 },
    { y: 26, tilt: 14 },
    { y: 33, tilt: -18 },
    { y: 33, tilt: 18 },
    { y: 40, tilt: -22 },
    { y: 40, tilt: 22 }
  ]

  return (
    <g>
      <path
        d="M32 56 L32 20"
        stroke="var(--suit-line)"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M32 44 C22 42 18 35 17 30 C27 30 32 36 32 44 Z"
        fill="var(--suit-ink)"
        stroke="var(--suit-line)"
        strokeWidth="1"
      />
      <path
        d="M32 48 C42 46 46 39 47 34 C37 34 32 40 32 48 Z"
        fill="var(--suit-ink)"
        stroke="var(--suit-line)"
        strokeWidth="1"
      />
      {grains.map((grain, index) => (
        <ellipse
          key={index}
          cx="32"
          cy={grain.y}
          rx="3.1"
          ry="5"
          fill="var(--suit-accent)"
          stroke="var(--suit-line)"
          strokeWidth="0.9"
          transform={`rotate(${grain.tilt} 32 ${grain.y})`}
        />
      ))}
      <path
        d="M32 16 L29 11 M32 16 L35 11"
        stroke="var(--suit-line)"
        strokeWidth="1.2"
        fill="none"
      />
    </g>
  )
}

function CrownArtwork() {
  return (
    <g>
      <path
        d="M13 43 L17 22 L25 33 L32 15 L39 33 L47 22 L51 43 Z"
        fill="var(--suit-accent)"
        stroke="var(--suit-line)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M16 43 L48 43 L47 51 L17 51 Z"
        fill="var(--suit-ink)"
        stroke="var(--suit-line)"
        strokeWidth="1.2"
      />
      <circle
        cx="17"
        cy="22"
        r="2.6"
        fill="var(--suit-line)"
      />
      <circle
        cx="32"
        cy="15"
        r="3"
        fill="var(--suit-line)"
      />
      <circle
        cx="47"
        cy="22"
        r="2.6"
        fill="var(--suit-line)"
      />
      <circle
        cx="24"
        cy="47"
        r="1.7"
        fill="var(--suit-accent)"
      />
      <circle
        cx="32"
        cy="47"
        r="1.7"
        fill="var(--suit-accent)"
      />
      <circle
        cx="40"
        cy="47"
        r="1.7"
        fill="var(--suit-accent)"
      />
    </g>
  )
}

function MoonArtwork() {
  return (
    <g>
      <path
        d="M39 10 A23 23 0 1 0 39 54 A18 18 0 1 1 39 10 Z"
        fill="var(--suit-accent)"
        stroke="var(--suit-line)"
        strokeWidth="1.4"
      />
      <path
        d="M46 18 C43 22 43 28 46 32"
        stroke="var(--suit-ink)"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M16 16 L17.6 20 L21.5 21.6 L17.6 23.2 L16 27 L14.4 23.2 L10.5 21.6 L14.4 20 Z"
        fill="var(--suit-line)"
      />
      <path
        d="M48 44 L49.1 46.6 L51.8 47.7 L49.1 48.8 L48 51.4 L46.9 48.8 L44.2 47.7 L46.9 46.6 Z"
        fill="var(--suit-line)"
      />
    </g>
  )
}

export function SuitEmblem({
  suit,
  className,
  title
}: EmblemProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {suit === "windmills" && <WindmillArtwork />}
      {suit === "wheat" && <WheatArtwork />}
      {suit === "crowns" && <CrownArtwork />}
      {suit === "moons" && <MoonArtwork />}
    </svg>
  )
}

export function CardBackSeal() {
  return (
    <svg
      viewBox="0 0 100 100"
      className="architect-card__back-seal"
      aria-hidden="true"
      focusable="false"
    >
      <circle
        cx="50"
        cy="50"
        r="42"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.8"
      />
      <circle
        cx="50"
        cy="50"
        r="35"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeDasharray="2 3"
        opacity="0.7"
      />
      <g
        transform="translate(50 50)"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M0 -26 L0 20" />
        <path d="M-18 -12 L18 -12" />
        <path d="M-20 4 C-12 0 -8 -4 -2 -8" />
        <path d="M20 4 C12 0 8 -4 2 -8" />
        <circle
          r="4.5"
          fill="currentColor"
          stroke="none"
        />
        <path d="M0 -4 L-3 -19 L3 -19 Z" fill="currentColor" stroke="none" />
        <path d="M0 4 L19 1 L19 7 Z" fill="currentColor" stroke="none" />
        <path d="M0 4 L-19 1 L-19 7 Z" fill="currentColor" stroke="none" />
        <path d="M0 11 L3 24 L-3 24 Z" fill="currentColor" stroke="none" />
      </g>
      <path
        d="M30 72 Q50 82 70 72"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.8"
      />
      <path
        d="M30 28 Q50 18 70 28"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        opacity="0.8"
      />
    </svg>
  )
}
