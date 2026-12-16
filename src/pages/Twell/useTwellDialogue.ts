import { useState, useEffect, useRef } from "react"
import { createSleepDialogue } from "../../game/dialogue/createSleepDialogue"
import type { Unit } from "../../battle/models/unit"

export type SleepSequence =
  | "idle"
  | "fadingOut"
  | "dialogue"
  | "sleeping"
  | "fadingIn"
  | "morning"

export type TwellDialogueOptions = {
  onWakeUp: (isFirstOvernightStay: boolean) => void
  firstNightDialogueSeen: boolean
  onFirstNightDialogueComplete: () => void
}

export function useTwellDialogue(
  party: Unit[],
  options: TwellDialogueOptions
) {
  const onWakeUpRef = useRef(options.onWakeUp)
  const firstNightDialogueSeenRef =
    useRef(options.firstNightDialogueSeen)
  const onFirstNightDialogueCompleteRef =
    useRef(options.onFirstNightDialogueComplete)
  const dialogueCompletionReportedRef =
    useRef(false)
  const firstOvernightStayRef =
    useRef(!options.firstNightDialogueSeen)

  useEffect(() => {
    onWakeUpRef.current = options.onWakeUp
  }, [options.onWakeUp])

  useEffect(() => {
    firstNightDialogueSeenRef.current =
      options.firstNightDialogueSeen
  }, [options.firstNightDialogueSeen])

  useEffect(() => {
    onFirstNightDialogueCompleteRef.current =
      options.onFirstNightDialogueComplete
  }, [options.onFirstNightDialogueComplete])

  const [gateDialogueIndex, setGateDialogueIndex] = useState(0)
  const [innPatron1DialogueIndex, setInnPatron1DialogueIndex] = useState(-1)
  const [innPatron2DialogueIndex, setInnPatron2DialogueIndex] = useState(-1)
  const [innDialogueIndex, setInnDialogueIndex] = useState(-1)
  const [villagerDialogueIndex, setVillagerDialogueIndex] = useState(-1)
  const [twellSistersDialogueIndex, setTwellSistersDialogueIndex] = useState(-1)
  const [sebastianDialogueIndex, setSebastianDialogueIndex] = useState(-1)
  const [windmillMillerDialogueIndex, setWindmillMillerDialogueIndex] = useState(-1)
  const [windmillApprenticeDialogueIndex, setWindmillApprenticeDialogueIndex] = useState(-1)
  const [windmillTravelerDialogueIndex, setWindmillTravelerDialogueIndex] = useState(-1)
  const [tavernBarmaidDialogueIndex, setTavernBarmaidDialogueIndex] = useState(-1)
  const [tavernGuardDialogueIndex, setTavernGuardDialogueIndex] = useState(-1)
  const [tavernTravelerDialogueIndex, setTavernTravelerDialogueIndex] = useState(-1)
  const [shopMenuOpen, setShopMenuOpen] = useState(false)
  const [storyDialogue, setStoryDialogue] = useState<
    { speaker: string; portrait: string; text: string }[]
  >([])
  const [storyDialogueIndex, setStoryDialogueIndex] = useState(-1)

  const [sleepSequence, setSleepSequence] = useState<SleepSequence>("idle")
  const [fadingToBlack, setFadingToBlack] = useState(false)

  useEffect(() => {
    if (sleepSequence !== "dialogue") return
    if (storyDialogueIndex >= 0) return

    if (
      !firstNightDialogueSeenRef.current &&
      !dialogueCompletionReportedRef.current
    ) {
      dialogueCompletionReportedRef.current = true
      onFirstNightDialogueCompleteRef.current()
    }

    const timer = setTimeout(
      () => setSleepSequence("sleeping"),
      0
    )

    return () => clearTimeout(timer)
  }, [sleepSequence, storyDialogueIndex])

  useEffect(() => {
    if (sleepSequence !== "sleeping") return
    const timer = setTimeout(() => setSleepSequence("fadingIn"), 2000)
    return () => clearTimeout(timer)
  }, [sleepSequence])

  useEffect(() => {
    if (sleepSequence !== "fadingIn") return
    const timer = setTimeout(() => {
      setFadingToBlack(false)
      setSleepSequence("morning")
      onWakeUpRef.current(
        firstOvernightStayRef.current
      )
    }, 1500)
    return () => clearTimeout(timer)
  }, [sleepSequence])

  function startSleepSequence(fadeOutMusic: () => void) {
    dialogueCompletionReportedRef.current = false
    firstOvernightStayRef.current =
      !firstNightDialogueSeenRef.current
    setSleepSequence("fadingOut")
    setFadingToBlack(true)
    fadeOutMusic()

    setTimeout(() => {
      setStoryDialogue([])
      setStoryDialogueIndex(-1)

      if (firstNightDialogueSeenRef.current) {
        setSleepSequence("sleeping")
        return
      }

      setStoryDialogue(createSleepDialogue(party))
      setStoryDialogueIndex(0)
      setSleepSequence("dialogue")
    }, 2000)
  }

  return {
    gateDialogueIndex,
    setGateDialogueIndex,
    innPatron1DialogueIndex,
    setInnPatron1DialogueIndex,
    innPatron2DialogueIndex,
    setInnPatron2DialogueIndex,
    innDialogueIndex,
    setInnDialogueIndex,
    villagerDialogueIndex,
    setVillagerDialogueIndex,
    twellSistersDialogueIndex,
    setTwellSistersDialogueIndex,
    sebastianDialogueIndex,
    setSebastianDialogueIndex,
    windmillMillerDialogueIndex,
    setWindmillMillerDialogueIndex,
    windmillApprenticeDialogueIndex,
    setWindmillApprenticeDialogueIndex,
    windmillTravelerDialogueIndex,
    setWindmillTravelerDialogueIndex,
    tavernBarmaidDialogueIndex,
    setTavernBarmaidDialogueIndex,
    tavernGuardDialogueIndex,
    setTavernGuardDialogueIndex,
    tavernTravelerDialogueIndex,
    setTavernTravelerDialogueIndex,
    shopMenuOpen,
    setShopMenuOpen,
    storyDialogue,
    storyDialogueIndex,
    setStoryDialogueIndex,
    sleepSequence,
    fadingToBlack,
    startSleepSequence,
  }
}
