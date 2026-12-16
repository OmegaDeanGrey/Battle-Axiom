# Battle Axiom — Companion Dialogue System

## Overview

The first night at the Twell inn now uses a data-driven companion dialogue
engine instead of three independent random class lines. The scene is generated
from the actual party, so every hero speaks and the conversation reacts to the
classes that are present.

The engine is deliberately separate from the authored text:

- `src/game/dialogue/companion/companionDialogue.ts` builds the scene.
- `src/game/dialogue/companion/content/` owns every line of dialogue.
- `src/game/dialogue/createSleepDialogue.ts` is a thin adapter used by the
  existing Twell sleep flow.

Future scenes (campfire, post-battle, relationship milestones) can reuse the
same content registries and participant-resolution approach. They are not
implemented yet.

## Scene structure

A three-hero first-night scene contains 27 lines for an all-different party and
28 lines when the party contains duplicates, within the 25–40 target:

| Phase | Content | Lines |
| --- | --- | --- |
| Opening | Dream-voice framing whispers | 2 |
| A — Settling in | One class line per hero + ambience | 4 |
| B — Journeys to Twell | One class line per hero + ambience | 4 |
| C — Observations | Interclass exchange, or same-class camaraderie exchange | 2–3 |
| D — Motivations | One class line per hero | 3 |
| E — Combat / companionship | One class line per hero + ambience | 4 |
| F — Belonging | One class line per hero + ambience | 4 |
| G — Goodnight | One class line per hero + closing whisper | 4 |

The engine:

1. Takes the first three party members, preserving party order.
2. Finds a duplicate-class pair when one exists.
3. Tracks every emitted line in a scene-wide usage set, normalized for
   whitespace.
4. Chooses the first unused class-line variant for each hero and phase. This is
   what keeps two Mages or three Knights from repeating the same line.
5. Uses a same-class camaraderie exchange for the phase C duplicate pair, then
   gives the remaining third hero an inclusion line. If all three are the same
   class, it uses a three-voice ensemble camaraderie exchange instead.
6. Resolves each authored exchange line to a concrete hero by class, keeping
   the authored line order.
7. Emits exchanges in phase order; nothing is shuffled.
8. Records exchange ids and guarantees they are unique per scene.

Every hero speaks in phases A, B, D, E, F, and G. Phase C adds a two- or
three-hero exchange. This holds for all 165 unordered three-hero compositions:

- 84 all-different parties use an interclass exchange.
- 72 two-same parties use a same-class camaraderie exchange plus an inclusion
  line for the third hero.
- 9 three-same parties use a three-voice same-class ensemble exchange.

The third hero in a two-same party is never left as an observer: their
inclusion line acknowledges the duplicate pair's shared discipline and ties
their own class perspective back into the conversation.

## Content registries

`content/heroClasses.ts` defines the nine exact `heroClass` strings and a
stable ordering used for pairing keys.

`content/classLines.ts` defines six phases per class:

- `settling`
- `journey`
- `motivation`
- `combat`
- `belonging`
- `goodnight`

Each class now owns **three variants per phase** (162 class lines total). The
first variant must read naturally when a hero is alone in the party. The second
and third variants are written as complementary or contrasting responses for
same-class parties, so they may refer back to the earlier variant. The engine
never hard-codes personality: variants are chosen per scene by usage order and
are not stored on heroes.

`FALLBACK_CLASS_LINES` also provides three variants per phase for future
classes.

`content/interclass.ts` defines one two-line exchange for each of the 36
different-class pairings. Keys are stable and sorted, for example
`Knight|Priest` and `Elven Ranger|Baby Dragon`. Each exchange stores the
speaker class on every line, so participant resolution never depends on party
order. `FALLBACK_INTERCLASS_EXCHANGE` handles unknown classes.

`content/sameClass.ts` defines one two-line camaraderie exchange for each class
plus a fallback. These are used between the duplicate pair in a two-same party.

`content/camaraderie.ts` adds two registries:

- `SAME_CLASS_ENSEMBLE_EXCHANGES`: a three-line exchange for each class, used
  when all three heroes share a class. Every hero gets a distinct voice.
- `INCLUSION_LINES`: a class-specific line for the third hero in a two-same
  party. It acknowledges the duplicate pair's bond without pretending the
  third hero shares their discipline.

`content/universal.ts` owns the dream-voice speaker, portrait, opening
whispers, ambient narration, and closing line. Ambient lines use the existing
`/DreamVoice.png` asset; no new assets are required.

## Duplicate dialogue and same-class camaraderie

Scene-wide uniqueness is enforced in two ways:

1. Every emitted line is added to a normalized usage set.
2. Class lines and inclusion lines are selected from their variant lists by
   first-unused order.

With at most three heroes and three variants per phase, duplicate-class heroes
always receive distinct text. The same usage set covers every phase, not just
one exchange or one hero, so a line used earlier cannot reappear later in the
same scene.

Same-class parties receive an explicit camaraderie beat in phase C:

- Two-same: the duplicate pair trade a short inside-discipline exchange, then
  the third hero gets an inclusion line.
- Three-same: all three heroes share a three-line ensemble exchange built
  around collective identity, friendly rivalry, and mutual encouragement.

Class variants also carry camaraderie across the rest of the scene through
shared understanding of training, complementary combat roles, friendly
competition, and class-specific humor. Variants remain tools for one
conversation; they do not establish permanent personalities, backstories, or
future abilities.

This refinement is presentation-only. It does not award relationship points or
change relationship mechanics.

## First-night progression

`storyFlags.ts` adds `firstNightCompanionDialogueSeen`, defaulting to `false`
and hydrating from saved story flags when present.

`useTwellDialogue` now receives:

```ts
{
  onWakeUp,
  firstNightDialogueSeen,
  onFirstNightDialogueComplete
}
```

The completion callback fires only after the final dialogue line has been
advanced (when the dialogue index becomes `-1`), never when the sequence
starts or when the player is still reading. It sets the story flag.

On later stays:

- Music and fade-out still play.
- The screen still fades to black and back.
- `sleeping`, `fadingIn`, and the morning wake-up still run.
- The extended companion conversation is skipped.
- Rest and recovery are unchanged.

Because the flag is checked when a sleep sequence starts and set only at
completion, re-renders and location transitions cannot replay the scene.

## Authoring guide

To add or edit a class line, edit only `content/classLines.ts`. Each phase must
keep at least three variants. Keep the text in the class's existing voice. Do
not invent canon, future abilities, or backstory that is not already
established. Baby Dragon lines remain dragonic vocalizations rather than fluent
speech.

Variant rules:

- Variant 0 must stand alone; it is the only line a solo class representative
  will say.
- Variants 1 and 2 are response variants. They should add a complementary or
  contrasting perspective, not restate variant 0.
- Avoid reusing a distinctive phrase across variants. The engine tracks exact
  normalized text, but readers notice repeated ideas too.
- Do not assign a fixed personality to a variant. Any hero of that class can
  receive any unused variant.
- Keep same-class variants warm: shared discipline, mutual respect, friendly
  rivalry, and inside humor are encouraged.

To edit the phase C same-class content, use `content/sameClass.ts` for the
two-line pair exchange, `content/camaraderie.ts` for the three-line ensemble
exchange, and `INCLUSION_LINES` for the third hero in a two-same party. The
inclusion line should value the third hero's different perspective rather than
make them an outsider.

To edit a pairing, find its sorted key in `content/interclass.ts`:

```ts
"Knight|Priest": exchange(
  "Knight",
  "Priest",
  "You barely ate tonight. Even faith needs bread.",
  "I was praying for the ones we haven't met yet. I'll eat now."
)
```

Rules:

- `exchange(first, second, firstText, secondText)` keeps key order sorted.
- The first argument speaks first. The engine will still map that line to the
  correct hero if the party order is reversed.
- Two lines per interclass exchange.
- No line should depend on which hero is the "lead".

To add a future scene:

1. Add any new phase lines to the phase registry or a new registry file.
2. Build a scene function beside `createFirstNightCompanionScene` using the
   same participant and exchange helpers.
3. Keep authored text out of the engine.
4. Add a completion flag or condition at the scene boundary, not inside the
   engine.

## Tests

`src/battle/test/companionDialogue.test.ts` covers:

- 9 classes, 6 phases each, with at least three variants per phase.
- 36 interclass exchanges, 9 same-class pair exchanges, 9 ensemble exchanges,
  and 9 inclusion-line sets.
- All 165 unordered party compositions.
- Exactly 27 lines for all-different parties and 28 for duplicate parties.
- No duplicate normalized dialogue anywhere in a scene.
- Non-empty speaker, portrait, and text on every line.
- Valid speaker-to-portrait assignment for every hero and narration line.
- Every hero speaks at least six times in every composition.
- No repeated exchange id per scene.
- Correct pair vs. same-class exchange selection.
- One Knight and two Mages: both Mages stay distinct and the Knight receives an
  inclusion line.
- Three Mages and three Knights: all three heroes receive distinct ensemble
  lines and reach the camaraderie exchange.
- Authored line order and correct speaker resolution when party order is
  reversed.
- Deterministic output for identical parties.
- `createSleepDialogue` delegation.
- Safe empty-party behavior and the new story flag default.

The test is wired into `npm test`. Results at refinement time:

- `npm test`: 126 tests passed.
- `npm run build`: passed.
- `npm run lint`: passed.

## Open decisions

- Story flags are currently in-memory progression state for this app. The new
  flag is ready for a future save-system hydration, but there is no general
  story-flag save/load layer yet.
- Variant assignment is deterministic from party order and scene-wide usage,
  but it is intentionally not persisted as character personality. If a future
  scene needs continuity of voice, that should be a separate narrative choice.
- The phase E and F three-hero exchanges are built from each hero's selected
  class line in party order. If a later scene needs fully bespoke three-hero
  dialogue, add a dedicated three-hero registry keyed by composition or by a
  stable composition hash.
- Duplicate heroes share the same display name (`Knight 1`, `Knight 2` only in
  tests; live heroes use their normal names). If disambiguation is desired in
  the dialogue box, it should be handled in presentation, not content.
