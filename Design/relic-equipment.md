# Battle Axiom — Relic Equipment

## Overview

Relics are the only equipment system in Battle Axiom. A relic is an inventory
entry (tracked through `RelicRegistry` and the shared `GameContext.inventory`
map) that individual heroes can equip and unequip. There are no conventional
weapon or armor slots, and equipping never consumes or removes the relic from
the inventory map.

The system stores the equipped relic ids on each hero instead of mutating base
stats. Effective stats are derived when they are displayed or when a battle
starts, so equipping and unequipping cannot permanently change base stats or
stack bonus values.

## Data model

`Unit` (`src/battle/models/unit.ts`) gains an optional `equippedRelics?: string[]`
field. Heroes without the field are treated as having no relics. Existing hero
factories, saved party state, and battle clones are otherwise unchanged.

`src/game/equipment/relicEquipment.ts` is the single source of relic equipment
logic:

- `getEquippedRelicIds(unit)` filters the stored ids through `isRelicId`.
- `getRelicStatBonuses(ids)` sums `attack`, `defense`, `speed`, and
  `regeneration` from `RelicRegistry`.
- `getEffectiveRelicStats(unit)` returns base stats plus equipped bonuses for
  UI display.
- `applyEquippedRelicBonuses(unit)` mutates a battle clone once at battle start.
- `equipRelicOnUnit` / `unequipRelicFromUnit` return cloned units with the id
  list updated.
- `evaluateRelicEquip` validates unknown ids, ownership, duplicate equips, and
  whether another hero already holds the relic.
- `findRelicHolder` and `describeRelicStats` support the equipment UI.

## State and transactions

`GameContext` adds `equipRelic`, `unequipRelic`, and `purchaseRelic`.

- `equipRelic(heroId, relicId)` validates with `evaluateRelicEquip`, then writes
  one cloned hero to both `party` and `recruitedHeroes` (when present).
- `unequipRelic(heroId, relicId)` removes the id from that hero.
- Both actions update synchronous `partyRef` / `recruitedHeroesRef` snapshots so
  a rapid second click cannot equip the same relic twice before a re-render.
- A relic may be equipped by only one hero. Ownership is checked against the
  inventory map, but equipping does not decrement it.
- `purchaseRelic(relicId)` reads the price from `RelicRegistry` and calls the
  existing `purchase(..., { unique: true })` transaction. `LocationModal` uses
  this API and now resets pending state after a completed purchase.
- Relic equipping does not mutate `inventory`, gold, level, XP, skills, or base
  stats.

## Combat

`createBattle` applies `applyEquippedRelicBonuses` to player units after
synergy bonuses and before HP clamping. `App.tsx` already clones the party into
battle units, so each battle applies the bonus once to a fresh clone.

`commitBattleProgress` builds the next permanent hero from the base party hero
and only carries back level, XP, skill points, skill tree, abilities, and HP.
Relic bonuses therefore do not stick to permanent stats, and
`equippedRelics` is preserved by the base-hero spread.

## User interface

`PartyScreenModal` is the hero interface for equipment:

- Party hero cards show effective ATK/DEF/SPD (including relics) and an
  equipped relic list. Clicking a relic chip unequips it from that hero.
- The Relics inventory column shows stats, the current holder (`Equipped by …`
  or `Not equipped`), and an Equip or Unequip button.
- Equip opens a dialog listing all recruited heroes. Ineligible heroes are
  disabled with the validation reason (unowned, already equipped, or held by
  another hero). Confirming updates both hero collections.
- Relic rows still do not expose the field-item Use button.

## Files changed

- `src/battle/models/unit.ts` — optional `equippedRelics` field.
- `src/game/equipment/relicEquipment.ts` — new equipment domain helpers.
- `src/game/context/GameContext.tsx` — equip/unequip/purchaseRelic actions,
  synchronous hero refs, and immutable writes.
- `src/battle/engine/battleEngine.ts` — applies equipped relic bonuses when a
  battle is created.
- `src/pages/Twell/LocationModal.tsx` — uses `purchaseRelic` and clears pending
  purchase state.
- `src/game/components/PartyScreenModal.tsx` — effective stats, equipped relic
  display, equip/unequip flow, and feedback.
- `src/game/components/PartyScreenModal.css` — relic chips, holder text, and
  equipment dialog styling.
- `src/battle/test/relicEquipment.test.ts` — new deterministic tests.
- `package.json` — adds the relic equipment test bundle to `npm test`.

## Verification

- `npm run build` — passed (`tsc -b && vite build`, 175 modules transformed).
- `npm test` — 118 tests pass, 0 fail, including 11 new relic equipment tests.
- `npm run lint` — passed with no findings.

The new tests cover equip/unequip without changing base stats, multiple relics,
same-relic uniqueness across heroes, different relics on different heroes,
unknown/unowned/duplicate validation, stat aggregation, registry descriptions,
combat application once per battle, and preservation of equipment through
`commitBattleProgress`.

## Outstanding design decisions

- **Class restrictions:** `RelicRegistry` currently defines no class, tag, or
  hero restrictions. None were invented. If restrictions are desired, add them
  to the relic definition and enforce them in `evaluateRelicEquip`.
- **Equip slot limits:** No per-hero relic slot count is defined, so a hero may
  equip every owned relic. This follows the existing data. A slot limit would
  need a designer decision and a rule in `evaluateRelicEquip`.
- **Individual relic identity:** The inventory stores quantities, not unique
  instance ids. Uniqueness is enforced by relic id, which matches the current
  unique shop purchase (`{ unique: true }`). Multiple copies of the same relic
  cannot currently be owned through normal play.
- **Unimplemented stat effects:** `regeneration` is aggregated but has no
  existing battle regeneration mechanic to apply it to, and no current relic
  uses it. `amethystBrooch` uses `mystery: "???"`, which is display-only.
  These effects remain unimplemented rather than inventing new mechanics.
- **Equipping foreign relics:** Relics granted outside the shop (for example
  `exquisiteBreastPlate`) use the same ownership check and can be equipped
  normally.
