# Battle Axiom — Consumable Items In and Out of Combat

## Overview

`ItemRegistry` is the single source of truth for item data. Every consumable
defines its effects once in `combat.effects`; both the battle inventory and the
Party Menu read that same definition. No separate field-item registry exists,
so healing amounts, status-removal rules, and revival percentages cannot drift
between contexts.

Current consumables:

| Item | Effect | Field use |
| --- | --- | --- |
| Potion | Restores up to 50 HP | Yes |
| Hi-Potion | Restores up to 150 HP | Yes |
| Antidote | Removes Poison | Yes, if the hero has Poison |
| Revive | Restores a fallen ally to 25% of max HP | Yes, defeated heroes only |

Relics are tracked in the same inventory map but are never consumable. Relic
equipping is handled by the dedicated relic equipment system in
`Design/relic-equipment.md`; no conventional weapon/armor slots exist.

## Files

- `src/game/data/ItemRegistry.ts` — item definitions, `combatOnly` opt-out,
  `describeItemEffects` display formatter shared by both inventories.
- `src/battle/effects/reviveUnit.ts` — percentage validation, HP calculation,
  and the shared `revive` effect used by consumables and future abilities.
- `src/battle/engine/prepareBattleAction.ts` — computes an action before it is
  committed so invalid or ineffective actions consume neither an item nor a turn.
- `src/game/items/fieldItemUse.ts` — pure validation, target eligibility,
  effect application, inventory deduction, and the single-use gate.
- `src/game/context/GameContext.tsx` — `useFieldItem`, the centralized
  transaction entry point, plus synchronous refs that keep party, recruited
  heroes, and inventory consistent within one click burst.
- `src/game/components/PartyScreenModal.tsx` and `PartyScreenModal.css` —
  Party Menu item rows, Use button, target dialog, confirmation, and feedback.
- `src/battle/components/BattleInventoryModal.tsx` — combat item rows, target
  selection, and defeated-only hints; it uses the shared effect formatter.
- `src/battle/test/fieldItems.test.ts` — deterministic field-use tests.
- `src/battle/test/revive.test.ts` — item configuration, shared effect,
  combat targeting, turn behavior, and field persistence tests.

## Registry flags

`ItemDefinition.combatOnly?: boolean` marks a consumable that should only
appear in battle. It is optional and defaults to false; no current item sets
it. `isFieldUsableDefinition` also rejects any definition containing effects
that cannot be resolved safely outside combat (`damage`, `applyStatus`). A
`revive` effect is field-usable with a valid `hpPercent`.
`isFieldUsableItem` combines the registry lookup with those checks and is the
only predicate the UI uses to decide whether to show a Use button.

## Out-of-combat rules

- The selected hero must be in `party` and on the player team. Ordinary
  healing items reject defeated heroes; only a `revive` effect can target one.
- A `revive` effect accepts only defeated heroes with positive `maxHp`.
  Living heroes are reported as `living` and stay ineligible.
- `requiresStatusId` is honored: Antidote needs an active Poison status.
- The effect must actually change something. A hero at full HP, without the
  required status, or already alive for Revive is ineligible, and nothing is
  consumed.
- `applyHealing` from `src/battle/models/hp.ts` clamps HP to `[0, maxHp]`. The
  combat resolver and field-use loop call it only for living heroes, and
  `clampUnitHp` is called once more after all effects are applied.
- `reviveUnit` uses the current `maxHp`, including stat modifiers already
  applied to the hero. It floors `maxHp * hpPercent`, raises the result to a
  minimum of 1 HP, clamps to `maxHp`, and changes no XP, level, skill points,
  or status effects.
- Status removal filters the cloned hero's `statuses` array. Statuses do not
  tick outside combat; a Poison applied during battle is retained by
  `commitBattleProgress` only if it was present before the battle.
- The combat turn engine, enemy AI, and `resolveEffect` are not invoked.
  Field use has no actor, turn cost, randomness, or combat log.
- Exactly one item is deducted, only after at least one effect succeeds.
  Both `party` and `recruitedHeroes` receive separate clones of the updated
  hero, so they stay synchronized without sharing object references.

## UI flow

1. Open the Party Menu and view the Items list.
2. `PartyScreenModal` calls `isFieldUsableItem` for each entry. Relics,
   combat-only items, and unknown ids render without a Use button.
3. Click Use. A dark-fantasy dialog shows the item image, name, description,
   effect, and owned quantity.
4. The dialog lists active-party heroes with current/max HP and an eligibility
   note. Defeated heroes are enabled for Revive; living heroes show
   "Only defeated heroes can be revived" and are disabled.
5. Select a hero, then click Confirm Use or Cancel. Cancel only closes the
   dialog.
6. `confirmFieldItemUse` calls `useGame().useFieldItem(itemId, heroId)` once
   and shows the returned success or failure message in the dialog. The
   Confirm button is disabled while the transaction is pending and after a
   successful use clears the target selection.

## State transaction

`GameContext.useFieldItem` is the only writer for field consumption:

1. `beginFieldItemUse` acquires a synchronous gate. A second call while the
   gate is held returns `{ ok: false, reason: "busy" }`.
2. `applyFieldItemUse` runs against `fieldStateRef`, a snapshot of party,
   recruited heroes, and inventory. The ref is updated optimistically on
   success and re-synced from React state in an effect, so rapid clicks see
   the already-updated hero and reduced quantity even before re-render.
3. On failure the gate is released immediately and no state changes.
4. On success the updated hero is written to `party` and `recruitedHeroes`
   with functional state updates, and the inventory ref/state are replaced
   with a map containing one fewer item. The gate is released when React
   commits those updates.

Next battle: `App.tsx` clones the current party into the battle units, so
healed or revived HP is present at battle start and is later committed through
`commitBattleProgress`.

## Adding another consumable item

1. Add an id to `ItemId` and an entry to `ItemRegistry` in
   `src/game/data/ItemRegistry.ts`. Include `image`, `description`, and a
   `combat.effects` array using an existing `AbilityEffect`. Set
   `combatOnly: true` if it must never be usable in the field.
2. Keep the effect to `heal`, `removeStatus`, or `revive` for automatic field
   support. Other effect types remain battle-only; extending field support
   would mean adding an explicit resolver in `applyFieldItemUse`.
3. Use `requiresStatusId` for status-gated items. Add the status definition
   and an in-world source for it if it does not already exist; do not hardcode
   status checks in the UI.
4. Reuse `describeItemEffects` for the item text so both inventories stay in
   sync. No extra UI case is needed for heal, status-removal, or revive items.
5. Add deterministic cases to `fieldItems.test.ts` or `revive.test.ts` and run
   `npm test`, typecheck, `npm run lint`, and `npm run build`.

## Tests and limitations

`npm test` bundles `fieldItems.test.ts` and `revive.test.ts` with Rolldown and
runs them under Node's built-in test runner alongside the existing suites.
Fixtures use real hero factories with fixed ids and HP. Coverage includes
healing, capping, full-HP and defeated targets, missing items, relics and
combat-only definitions, out-of-party targets, gate behavior, replay
protection, status removal, HP carry-over into `createBattle`, item
registration, revive percentage validation, combat targeting, one-shot
application, timeline reset, and field revive persistence.

Known limitations:

- No browser-level React test harness exists in this project, so the dialog
  itself is verified manually; deterministic logic is covered by Node tests.
- Poison has no exploration source yet, so Antidote is normally useful only
  for a status that survived from before a battle.
- Inn sleep (`healParty`) still clears only `party` statuses, not
  `recruitedHeroes`; this predates field item use and was left unchanged.
- Browser behavior for selecting a defeated character sprite in battle and
  for the party target dialog is still a manual check.
- Revive items are not granted by rewards or default inventory; the only
  source is Sebastian's conditional shop listing.

## Revive — implemented

Revive is fully defined in `ItemRegistry`: id `revive`, 120 gold,
`/Revive.png`, rare, ally target, `allowDefeated: true`, and one
`{ type: "revive", hpPercent: 0.25 }` effect. `SEBASTIAN_SHOP_ITEMS` lists it
behind `OUTSKIRTS_REVIVAL_CONDITION`, so it appears only after
`outskirtsVisited`. The item's name, artwork, price, and restoration amount
are designer decisions and were not changed.

### Shared effect

`AbilityEffect` includes `{ type: "revive", hpPercent: number }`.
`src/battle/effects/reviveUnit.ts` is the single resolver for that effect and
can be reused by hero abilities. It requires a finite percentage in `(0, 1]`,
a defeated unit (`hp <= 0`), and positive `maxHp`. It floors
`maxHp * hpPercent`, raises the result to at least 1 HP, clamps with
`setUnitHp`, and changes no XP, level, skill points, or statuses. There is no
artificial "dead" status; defeat is still represented by HP at zero.
`resolveEffect` and `applyFieldItemUse` both call it, and ordinary `heal`
effects now skip defeated targets.

### Combat

- `getAvailableBattleItems` shows Revive whenever the inventory has one.
- `getValidItemTargetIds` uses `hasReviveEffect` to restrict Revive to defeated
  allies; living allies and enemies are never valid targets. It also checks
  whether at least one effect can actually apply, so an unusable item cannot
  be selected.
- `useBattle` runs `prepareBattleAction` before committing. It consumes one
  item and commits a turn only when the action and at least one effect event
  were produced. Invalid targeting, cancellation, or a failed application
  leaves inventory and turn state untouched.
- `resolveEffect` records a `revive` combat event and a combat-log line.
  `useBattlePresentation` clears the target from `defeatedIds`, plays the heal
  impact, shows `REVIVE +N`, and updates `displayedHp`; the character returns
  to its idle pose when presentation finishes, with no lingering defeated
  class or HP bar.
- `performAction` still calls `checkVictory` after action resolution, so a
  revived ally counts as a survivor. The existing enemy-turn path already
  checks defeat after an enemy action.
- Ability targeting also recognizes `revive`: a future healing/revival
  ability targets defeated allies only for its revive effect.

Timeline choice: a successful revive sets the revived unit's `timeline` to 0
and removes its id from `actedThisCycleIds`. Revival itself produces no
`turn-start` event and cannot grant an immediate or duplicate action. From the
next `tickBattle`, the unit is eligible again and accumulates timeline by its
normal speed like any other participant.

### Out of combat

- `isFieldUsableDefinition` recognizes a valid `revive` effect.
- `getFieldTargetEligibility` enables defeated party members for Revive and
  rejects living ones with `living`; ordinary items keep the `defeated`
  rejection.
- `applyFieldItemUse` applies the shared resolver to a clone before deducting
  anything. `GameContext.useFieldItem` writes separate clones to `party` and
  `recruitedHeroes`, and the existing single-use gate prevents double spends.
- The unchanged Party Screen item dialog shows the revived HP target status,
  and `App.tsx` clones the current party into the next battle.

### Shared invariants

- Ordinary healing items remain incapable of reviving defeated heroes.
- No item is consumed when its effect cannot be applied, in or out of combat.
- Existing purchasing, inventory, and single-use gate behavior stay unchanged.
- No conventional weapon or armor equipment is introduced; relics remain
  unique inventory entries and are never consumable.
