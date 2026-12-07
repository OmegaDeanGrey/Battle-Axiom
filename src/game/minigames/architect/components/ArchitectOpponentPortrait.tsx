type Props = {
  className?: string
}

export default function ArchitectOpponentPortrait({
  className = ""
}: Props) {
  return (
    <div
      className={[
        "architect-portrait",
        className
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden="true"
    >
      <span className="architect-portrait__glow" />
      <svg
        className="architect-portrait__art"
        viewBox="0 0 140 160"
        focusable="false"
      >
        <defs>
          <radialGradient
            id="architect-portrait-halo"
            cx="50%"
            cy="38%"
            r="58%"
          >
            <stop
              offset="0%"
              stopColor="#d8b86a"
              stopOpacity="0.4"
            />
            <stop
              offset="100%"
              stopColor="#d8b86a"
              stopOpacity="0"
            />
          </radialGradient>
        </defs>

        <circle
          cx="70"
          cy="68"
          r="58"
          fill="url(#architect-portrait-halo)"
        />

        <path
          d="M16 160 C20 116 38 92 70 92 C102 92 120 116 124 160 Z"
          fill="#241d18"
          stroke="#b9934d"
          strokeWidth="2"
        />
        <path
          d="M34 160 C37 126 48 108 70 108 C92 108 103 126 106 160 Z"
          fill="#3b2d22"
          stroke="#8b6a2f"
          strokeWidth="1.4"
        />
        <path
          d="M51 111 C57 124 83 124 89 111"
          fill="none"
          stroke="#c9a85c"
          strokeWidth="1.6"
        />

        <path
          d="M38 62 C38 36 52 22 70 22 C88 22 102 36 102 62 C102 88 88 106 70 106 C52 106 38 88 38 62 Z"
          fill="#cdb08a"
          stroke="#6e4f2b"
          strokeWidth="1.8"
        />

        <path
          d="M38 58 C37 35 49 17 70 17 C91 17 103 35 102 58 C94 46 84 41 70 41 C56 41 46 46 38 58 Z"
          fill="#d8d1c3"
          stroke="#7a6a54"
          strokeWidth="1.4"
        />
        <path
          d="M36 60 C30 57 27 50 29 45 C34 46 38 51 38 58 Z M104 60 C110 57 113 50 111 45 C106 46 102 51 102 58 Z"
          fill="#d8d1c3"
          stroke="#7a6a54"
          strokeWidth="1.2"
        />

        <path
          d="M45 52 C50 48 56 47 62 49 M78 49 C84 47 90 48 95 52"
          fill="none"
          stroke="#7a6a54"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M49 60 C52 58 55 58 58 60 M82 60 C85 58 88 58 91 60"
          fill="none"
          stroke="#5e4932"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="54" cy="62" r="1.6" fill="#3a2c1e" />
        <circle cx="86" cy="62" r="1.6" fill="#3a2c1e" />

        <path
          d="M70 64 L66 76 L73 76"
          fill="none"
          stroke="#7a5a38"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M62 84 C66 82 74 82 78 84"
          fill="none"
          stroke="#6e4d3a"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M54 82 C56 96 62 104 70 110 C78 104 84 96 86 82 C79 91 74 94 70 94 C66 94 61 91 54 82 Z"
          fill="#d8d1c3"
          stroke="#8f826f"
          strokeWidth="1.2"
        />
        <path
          d="M44 78 C47 84 49 90 50 96 M96 78 C93 84 91 90 90 96"
          fill="none"
          stroke="#a39177"
          strokeWidth="1"
          opacity="0.7"
        />

        <path
          d="M104 102 C119 108 128 123 132 148"
          fill="none"
          stroke="#6e4f2b"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle
          cx="131"
          cy="148"
          r="6"
          fill="#b9934d"
          stroke="#5c421d"
          strokeWidth="1.5"
        />

        <path
          d="M24 140 C42 150 98 150 116 140"
          fill="none"
          stroke="#8b6a2f"
          strokeWidth="1.4"
          opacity="0.8"
        />
        <path
          d="M58 137 L70 150 L82 137"
          fill="none"
          stroke="#c9a85c"
          strokeWidth="1.5"
          opacity="0.9"
        />
      </svg>
    </div>
  )
}
