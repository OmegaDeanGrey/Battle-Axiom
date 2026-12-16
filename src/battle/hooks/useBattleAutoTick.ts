import { useEffect, useRef } from "react"

import { BATTLE_TICK_MS } from "../engine/battleEngine"

type Params = {
  enabled: boolean
  paused: boolean
  intervalMs?: number
  onTick: () => void
}

export function useBattleAutoTick({
  enabled,
  paused,
  intervalMs = BATTLE_TICK_MS,
  onTick
}: Params) {
  const onTickRef = useRef(onTick)
  const pausedRef = useRef(paused)

  useEffect(() => {
    onTickRef.current = onTick
  }, [onTick])

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    if (!enabled) return

    let cancelled = false

    const run = () => {
      if (cancelled) return
      if (pausedRef.current) return
      if (
        typeof document !== "undefined" &&
        document.hidden
      ) {
        return
      }
      onTickRef.current()
    }

    if (!paused) {
      run()
    }

    const timer = window.setInterval(
      run,
      intervalMs
    )

    return () => {
      cancelled = true
      window.clearInterval(timer)
    }
  }, [enabled, paused, intervalMs])
}
