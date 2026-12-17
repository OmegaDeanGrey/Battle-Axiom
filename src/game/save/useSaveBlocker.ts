import { useEffect } from "react"
import { useGame } from "../context/GameContext"

export function useSaveBlocker(
  id: string,
  blocked: boolean
): void {
  const { setSaveBlocker } = useGame()

  useEffect(() => {
    setSaveBlocker(id, blocked)

    return () => {
      setSaveBlocker(id, false)
    }
  }, [id, blocked, setSaveBlocker])
}
