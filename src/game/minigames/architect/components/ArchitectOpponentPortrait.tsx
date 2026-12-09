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

      <img
        className="architect-portrait__art"
        src="/Architect.png"
        alt=""
        draggable={false}
      />
    </div>
  )
}