import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useGame } from "../../game/context/GameContext"

import { gateGuardDialogue } from "../../game/dialogue/twell/gateGuard"
import { GATE_GUARD_DIALOGUES } from "../../game/dialogue/twell/gateGuardConditional"
import {
  innDialogue,
  innMorningGreetingRepeat,
  selectInnMorningGreeting
} from "../../game/dialogue/twell/innKeeper"
import { INNKEEPER_DIALOGUES } from "../../game/dialogue/twell/innKeeperConditional"
import { innPatron1Dialogue } from "../../game/dialogue/twell/innPatron1"
import { innPatron2Dialogue } from "../../game/dialogue/twell/innPatron2"
import { villagerDialogue } from "../../game/dialogue/twell/villager"
import { twellSistersDialogue } from "../../game/dialogue/twell/twellSisters"
import { sebastianDialogue } from "../../game/dialogue/twell/sebastian"
import {
  SEBASTIAN_DIALOGUES
} from "../../game/dialogue/twell/sebastianConditional"
import {
  createDialogueContext,
  selectDialogue,
  type ConditionalDialogueEntry
} from "../../game/dialogue/conditionalDialogue"
import { mayorDialogue } from "../../game/dialogue/twell/mayor"
import { cleoDialogue } from "../../game/dialogue/twell/cleo"
import { windmillMillerDialogue } from "../../game/dialogue/twell/windmillMiller"
import { GARRICK_DIALOGUES } from "../../game/dialogue/twell/windmillMillerConditional"
import { windmillApprenticeDialogue } from "../../game/dialogue/twell/windmillApprentice"
import { windmillTravelerDialogue } from "../../game/dialogue/twell/windmillTraveler"
import { tavernBarmaidDialogue } from "../../game/dialogue/twell/tavernBarmaid"
import { tavernGuardDialogue } from "../../game/dialogue/twell/tavernGuard"
import { tavernTravelerDialogue } from "../../game/dialogue/twell/tavernTraveler"

import { useTwellAudio } from "./useTwellAudio"
import { useTwellDialogue } from "./useTwellDialogue"
import TwellBackground from "./TwellBackground"
import EnvironmentalLayer from "../../game/components/EnvironmentalLayer"
import TownLocationButtons from "./TownLocationButtons"
import LocationModal, { type Location } from "./LocationModal"
import DialogueRenderer from "./DialogueRenderer"

import { useSaveBlocker } from "../../game/save/useSaveBlocker"
import { isTwellSaveBlocked } from "../../game/save/saveSchema"
import "./TwellTown.css"

export default function TwellTown() {
  const navigate = useNavigate()
  const {
    party,
    windmillRowUnlocked,
    mayorUnlocked,
    questBoardUnlocked,
    itemShopUnlocked,
    weaponShopUnlocked,
    sleepingQuartersUnlocked,
    setSleepingQuartersUnlocked,
    setMayorUnlocked,
    mayorRewardClaimed,
    setMayorRewardClaimed,
    setItemShopUnlocked,
    healParty,
    gold,
    setGold,
    setWeaponShopUnlocked,
    setWindmillRowUnlocked,
    setTownOutskirtsUnlocked,
    storyFlags,
    getStoryFlag,
    setStoryFlag,
    deliveredDialogueIds,
    completedScriptedEncounters,
    examinedObjects,
    completeDialogue,
  } = useGame()

  const { audioRef, playing, toggleAudio, fadeOutMusic, fadeInMusic } = useTwellAudio()
  const [activeLocation, setActiveLocation] = useState<Location>(null)
  const [innMorningDialogueIndex, setInnMorningDialogueIndex] = useState(-1)
  const [innMorningLines, setInnMorningLines] =
    useState(innMorningGreetingRepeat)

  const {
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
    sebastianDialogueIndex,
    setSebastianDialogueIndex,
    twellSistersDialogueIndex,
    setTwellSistersDialogueIndex,
    storyDialogue,
    storyDialogueIndex,
    setStoryDialogueIndex,
    startSleepSequence,
    sleepSequence,
    shopMenuOpen,
setShopMenuOpen,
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
  } = useTwellDialogue(party, {
    onWakeUp: (isFirstOvernightStay) => {
      setMayorUnlocked(true)
      setItemShopUnlocked(true)

      setActiveLocation("inn")
      fadeInMusic()
      setInnMorningLines(
        selectInnMorningGreeting({
          firstOvernightStay:
            isFirstOvernightStay,
          hasSpokenWithMayor:
            getStoryFlag("mayorRewardClaimed")
        })
      )
      setInnMorningDialogueIndex(0)
      healParty()
    },
    firstNightDialogueSeen: getStoryFlag(
      "firstNightCompanionDialogueSeen"
    ),
    onFirstNightDialogueComplete: () =>
      setStoryFlag(
        "firstNightCompanionDialogueSeen",
        true
      )
  })

  const [mayorDialogueIndex, setMayorDialogueIndex] = useState(-1)
  const [cleoDialogueIndex, setCleoDialogueIndex] = useState(-1)
  const [weaponShopMenuOpen, setWeaponShopMenuOpen] = useState(false)
  const [activeSebastianDialogue, setActiveSebastianDialogue] =
    useState<ConditionalDialogueEntry | null>(null)
  const [activeGateGuardDialogue] =
    useState<ConditionalDialogueEntry | null>(() =>
      selectDialogue(
        GATE_GUARD_DIALOGUES,
        createDialogueContext({
          storyFlags,
          deliveredDialogueIds,
          completedScriptedEncounters,
          examinedObjects
        })
      ) ?? null
    )
  const [activeInnKeeperDialogue, setActiveInnKeeperDialogue] =
    useState<ConditionalDialogueEntry | null>(null)
  const [activeGarrickDialogue, setActiveGarrickDialogue] =
    useState<ConditionalDialogueEntry | null>(null)

  const dialogueActive = isTwellSaveBlocked({
    dialogueIndices: [
      gateDialogueIndex,
      innPatron1DialogueIndex,
      innPatron2DialogueIndex,
      innDialogueIndex,
      villagerDialogueIndex,
      twellSistersDialogueIndex,
      sebastianDialogueIndex,
      windmillMillerDialogueIndex,
      windmillApprenticeDialogueIndex,
      windmillTravelerDialogueIndex,
      tavernBarmaidDialogueIndex,
      tavernGuardDialogueIndex,
      tavernTravelerDialogueIndex,
      mayorDialogueIndex,
      cleoDialogueIndex,
      storyDialogueIndex,
      innMorningDialogueIndex
    ],
    activeLocation,
    shopMenuOpen,
    weaponShopMenuOpen,
    sleepSequence
  })

  useSaveBlocker("twell-activity", dialogueActive)

  function handleSleep() {
    setActiveLocation(null)
    startSleepSequence(fadeOutMusic)
  }

  function handleExitTwell() {
    setTownOutskirtsUnlocked(true)
    setActiveLocation(null)
    navigate("/world")
  }

  function nextDialogueIndex(
    current: number,
    length: number,
  ): number {
    const next = current + 1
    return next >= length ? -1 : next
  }

  function selectNpcDialogue(
    entries: readonly ConditionalDialogueEntry[]
  ): ConditionalDialogueEntry | null {
    return (
      selectDialogue(
        entries,
        createDialogueContext({
          storyFlags,
          deliveredDialogueIds,
          completedScriptedEncounters,
          examinedObjects
        })
      ) ?? null
    )
  }

  function handleSebastianClick() {
    const selected = selectNpcDialogue(SEBASTIAN_DIALOGUES)
    setActiveSebastianDialogue(selected)
    setSebastianDialogueIndex(selected ? 0 : -1)
  }

  function handleInnKeeperClick() {
    const selected = selectNpcDialogue(INNKEEPER_DIALOGUES)
    setActiveInnKeeperDialogue(selected)
    setInnDialogueIndex(selected ? 0 : -1)
  }

  function handleWindmillMillerClick() {
    const selected = selectNpcDialogue(GARRICK_DIALOGUES)
    setActiveGarrickDialogue(selected)
    setWindmillMillerDialogueIndex(selected ? 0 : -1)
  }

  return (
    <div id="Twell">
      <audio ref={audioRef} loop autoPlay>
        <source src="/Roukus.mp3" type="audio/mpeg" />
      </audio>

      <TwellBackground />

      <EnvironmentalLayer backgroundId="twell" />

      <TownLocationButtons
        onLocationClick={setActiveLocation}
        onExit={() => navigate("/world")}
        onVillagerClick={() => setVillagerDialogueIndex(0)}
        onTwellSistersClick={() => setTwellSistersDialogueIndex(0)}
        windmillRowUnlocked={windmillRowUnlocked}
        mayorUnlocked={mayorUnlocked}
        questBoardUnlocked={questBoardUnlocked}
        itemShopUnlocked={itemShopUnlocked}
        weaponShopUnlocked={weaponShopUnlocked}
        playing={playing}
        onToggleAudio={toggleAudio}
      />

      <LocationModal
        activeLocation={activeLocation}
        onClose={() => setActiveLocation(null)}
        onInnPatron1Click={() => setInnPatron1DialogueIndex(0)}
        onInnPatron2Click={() => setInnPatron2DialogueIndex(0)}
        onInnKeeperClick={handleInnKeeperClick}
        onSebastianClick={handleSebastianClick}
        onMayorClick={() => setMayorDialogueIndex(0)}
        onWindmillMillerClick={handleWindmillMillerClick}
        onWindmillApprenticeClick={() => setWindmillApprenticeDialogueIndex(0)}
        onWindmillTravelerClick={() => setWindmillTravelerDialogueIndex(0)}
        onEnterTavern={() => setActiveLocation("tavern")}
        onLeaveTavern={() => setActiveLocation("windmillRow")}
        onTavernBarmaidClick={() => setTavernBarmaidDialogueIndex(0)}
        onTavernGuardClick={() => setTavernGuardDialogueIndex(0)}
        onTavernTravelerClick={() => setTavernTravelerDialogueIndex(0)}
        onExitTwell={handleExitTwell}
        onSleep={handleSleep}
        sleepingQuartersUnlocked={sleepingQuartersUnlocked}
        shopMenuOpen={shopMenuOpen}
        setShopMenuOpen={setShopMenuOpen}
        onCleoClick={() => setCleoDialogueIndex(0)}
        weaponShopMenuOpen={weaponShopMenuOpen}
        setWeaponShopMenuOpen={setWeaponShopMenuOpen}
      />

      <DialogueRenderer
        gateGuard={{
          index: gateDialogueIndex,
          lines: activeGateGuardDialogue?.lines ?? gateGuardDialogue,
          onContinue: () => {
            const entry = activeGateGuardDialogue
            const next = gateDialogueIndex + 1
            if (!entry || next >= entry.lines.length) {
              if (entry) completeDialogue(entry)
              setGateDialogueIndex(-1)
              return
            }
            setGateDialogueIndex(next)
          },
        }}
        innPatron1={{
          index: innPatron1DialogueIndex,
          lines: innPatron1Dialogue,
          onContinue: () =>
            setInnPatron1DialogueIndex(
              nextDialogueIndex(
                innPatron1DialogueIndex,
                innPatron1Dialogue.length,
              ),
            ),
        }}
        innPatron2={{
          index: innPatron2DialogueIndex,
          lines: innPatron2Dialogue,
          onContinue: () =>
            setInnPatron2DialogueIndex(
              nextDialogueIndex(
                innPatron2DialogueIndex,
                innPatron2Dialogue.length,
              ),
            ),
        }}
        innKeeper={{
          index: innDialogueIndex,
          lines: activeInnKeeperDialogue?.lines ?? innDialogue,
          onContinue: () => {
            const entry = activeInnKeeperDialogue
            const next = innDialogueIndex + 1
            if (!entry || next >= entry.lines.length) {
              if (entry) completeDialogue(entry)
              setSleepingQuartersUnlocked(true)
              setInnDialogueIndex(-1)
              setActiveInnKeeperDialogue(null)
              return
            }
            setInnDialogueIndex(next)
          },
        }}
        innMorning={{
          index: innMorningDialogueIndex,
          lines: innMorningLines,
          onContinue: () => setInnMorningDialogueIndex(-1),
        }}
        villager={{
          index: villagerDialogueIndex,
          lines: villagerDialogue,
          onContinue: () => {
            const next = villagerDialogueIndex + 1
            if (next >= villagerDialogue.length) {
              setVillagerDialogueIndex(-1)
            } else {
              setVillagerDialogueIndex(next)
            }
          },
        }}
          twellSisters={{
          index: twellSistersDialogueIndex,
          lines: twellSistersDialogue,
          onContinue: () => {
            const next = twellSistersDialogueIndex + 1
            if (next >= twellSistersDialogue.length) {
              setTwellSistersDialogueIndex(-1)
            } else {
              setTwellSistersDialogueIndex(next)
            }
          },
        }}
          sebastian={{
          index: sebastianDialogueIndex,
          lines: activeSebastianDialogue?.lines ?? sebastianDialogue,
          onContinue: () => {
            const entry = activeSebastianDialogue
            const next = sebastianDialogueIndex + 1

            if (!entry || next >= entry.lines.length) {
              if (entry) {
                completeDialogue(entry)
              }

              setSebastianDialogueIndex(-1)
              setActiveSebastianDialogue(null)
              setShopMenuOpen(true)
              return
            }

            setSebastianDialogueIndex(next)
          },
        }}
        cleo={{
          index: cleoDialogueIndex,
          lines: cleoDialogue,
          onContinue: () => {
            const next = cleoDialogueIndex + 1

            if (next >= cleoDialogue.length) {
              setCleoDialogueIndex(-1)
              setWeaponShopMenuOpen(true)
            } else {
              setCleoDialogueIndex(next)
            }
          },
        }}
        mayor={{
          index: mayorDialogueIndex,
          lines: mayorDialogue,
          onContinue: () => {
            const next = mayorDialogueIndex + 1

            if (next >= mayorDialogue.length) {
              setMayorDialogueIndex(-1)

              if (!mayorRewardClaimed) {
                setGold(gold + 500)
                setWeaponShopUnlocked(true)
                setWindmillRowUnlocked(true)
                setMayorRewardClaimed(true)
              }
            } else {
              setMayorDialogueIndex(next)
            }
          },
        }}
        windmillMiller={{
          index: windmillMillerDialogueIndex,
          lines: activeGarrickDialogue?.lines ?? windmillMillerDialogue,
          onContinue: () => {
            const entry = activeGarrickDialogue
            const next = windmillMillerDialogueIndex + 1
            if (!entry || next >= entry.lines.length) {
              if (entry) completeDialogue(entry)
              setWindmillMillerDialogueIndex(-1)
              setActiveGarrickDialogue(null)
              return
            }
            setWindmillMillerDialogueIndex(next)
          },
        }}
        windmillApprentice={{
          index: windmillApprenticeDialogueIndex,
          lines: windmillApprenticeDialogue,
          onContinue: () =>
            setWindmillApprenticeDialogueIndex(
              nextDialogueIndex(
                windmillApprenticeDialogueIndex,
                windmillApprenticeDialogue.length,
              ),
            ),
        }}
        windmillTraveler={{
          index: windmillTravelerDialogueIndex,
          lines: windmillTravelerDialogue,
          onContinue: () =>
            setWindmillTravelerDialogueIndex(
              nextDialogueIndex(
                windmillTravelerDialogueIndex,
                windmillTravelerDialogue.length,
              ),
            ),
        }}
        tavernBarmaid={{
          index: tavernBarmaidDialogueIndex,
          lines: tavernBarmaidDialogue,
          onContinue: () =>
            setTavernBarmaidDialogueIndex(
              nextDialogueIndex(
                tavernBarmaidDialogueIndex,
                tavernBarmaidDialogue.length,
              ),
            ),
        }}
        tavernGuard={{
          index: tavernGuardDialogueIndex,
          lines: tavernGuardDialogue,
          onContinue: () =>
            setTavernGuardDialogueIndex(
              nextDialogueIndex(
                tavernGuardDialogueIndex,
                tavernGuardDialogue.length,
              ),
            ),
        }}
        tavernTraveler={{
          index: tavernTravelerDialogueIndex,
          lines: tavernTravelerDialogue,
          onContinue: () =>
            setTavernTravelerDialogueIndex(
              nextDialogueIndex(
                tavernTravelerDialogueIndex,
                tavernTravelerDialogue.length,
              ),
            ),
        }}
        story={{
          index: storyDialogueIndex,
          lines: storyDialogue,
          onContinue: () => {
            const next = storyDialogueIndex + 1
            if (next >= storyDialogue.length) {
              setStoryDialogueIndex(-1)
            } else {
              setStoryDialogueIndex(next)
            }
          },
        }}
      />

      {(sleepSequence === "fadingOut" || sleepSequence === "dialogue" || sleepSequence === "sleeping") && (
        <div key="fade-out" className="fade-to-black" />
      )}
      {sleepSequence === "fadingIn" && (
        <div key="fade-in" className="fade-to-black fade-in" />
      )}
    </div>
  )
}
