# Skill Tree Authoring Guide

This project uses a data-driven skill tree system. The full-screen UI reads class tree definitions and renders them automatically.

## Where skill trees are defined

- Registry entry point: `src/battle/skills/SkillTreeRegistry.ts`
- Per-class editable definitions: `src/battle/skills/trees/*.ts`
  - `knight.ts`, `priest.ts`, `rogue.ts`, `baby_dragon.ts`, `fairy.ts`, `elven_ranger.ts`, `mage.ts`, `witch.ts`, `summoner.ts`
- Shared types: `src/battle/models/skillNode.ts`
- Runtime cloning/instantiation: `src/battle/skills/createSkillTree.ts`
- Validation: `src/battle/skills/validateSkillTrees.ts`
- UI: `src/game/components/SkillTreeScreen.tsx` / `.css`

Each class currently contains 99 nodes (levels 1–99) including implemented starter/ability nodes and clearly marked placeholder/evolution nodes.

## Node fields

Each node supports:

- `id` (string, stable unique ID; do not rename once used)
- `name`
- `description`
- `effectDescription` (human-readable effect text shown in modal)
- `category`: `"starter" | "active" | "passive" | "enhancement" | "evolution" | "placeholder"`
- `implementationStatus`: `"implemented" | "placeholder"`
- `cost` (skill point cost)
- `minLevel`
- `maxRank`, `rank` is runtime (created as 0)
- `tier`, `branch` (organizational/grouping)
- `requires` (array of prerequisite node IDs)
- `effect` (structured effect; see below)
- `apCost` (optional override/display value for ability nodes)
- `imagePath` (e.g. `/skills/knight/my_node.png`)
- `position` (`{ x, y }` canvas coordinates)
- `evolution` (optional metadata, e.g. `{ targetClass, label }`)

## How to customize a placeholder node

1. Open the class file in `src/battle/skills/trees/`.
2. Find the placeholder node by `id`/`name`.
3. Change:
   - `name`, `description`, `effectDescription`
   - `category` (`active`, `passive`, `enhancement`, or `evolution`)
   - `implementationStatus` to `"implemented"` when ready
   - `cost`, `minLevel`, `maxRank`, `requires`
   - `effect` to a real effect
4. If it grants a new ability, add/register that ability (see below).
5. Run tests/build.

Placeholder nodes (`implementationStatus: "placeholder"`) are visible/inspectable but cannot be learned.

## How to add an ability image

- Put image files under `public/skills/...` (or any `public/` path).
- Set `imagePath` on the node, e.g. `"/skills/knight/sword_strike.png"`.
- The UI falls back to `/skills/placeholder.svg` when an image is missing.

## How to connect nodes (prerequisites)

- Use `requires: ["other_node_id", "..."]`.
- The node becomes learnable only when all required nodes have `rank > 0`.
- The UI draws connecting lines automatically from prerequisite nodes to dependent nodes.
- Validation checks missing prerequisite references and circular dependencies.

## How to change node positions

- Edit `position: { x, y }` on the node.
- The skill tree canvas supports drag-pan, mouse-wheel zoom, reset, and fit-to-view.
- Coordinates are in canvas/world pixels; larger `y` goes downward, larger `x` goes right.

## How to define an evolution

- Set `category: "evolution"`.
- Add `evolution` metadata (display/future hook), for example:
  ```ts
  {
    id: "knight_evolution_25",
    category: "evolution",
    implementationStatus: "placeholder", // or implemented when rules are defined
    minLevel: 25,
    cost: 1,
    requires: ["some_node_id"],
    effect: { type: "stat", stat: "maxHp", value: 0 },
    evolution: { label: "Guardian Path", targetClass: "Guardian Knight" }
  }
  ```
- Evolution nodes are displayed as evolution type and can carry future eligibility rules.
- No automatic class transformation is performed by the current system.

## How to connect an ability to existing combat effects

For ability-granting nodes:

1. Add/choose an ability ID in the node effect:
   ```ts
   effect: { type: "ability", abilityId: "my_ability" }
   ```
   For rank-based upgrades:
   ```ts
   effect: { type: "ability", abilityId: "my_ability", rankedAbilityIds: ["my_ability", "my_ability_ii"] }
   ```
2. Define the ability in `src/battle/abilities/classAbilities.ts` (or the appropriate abilities file).
3. Register it in `src/battle/abilities/abilityRegistry.ts` (all used ability IDs must resolve).
4. Use existing effect types (`damage`, `heal`, `applyStatus`, `removeStatus`, `revive`) where possible.

For passive/stat nodes:

```ts
effect: { type: "stat", stat: "attack", value: 4, perRank: 2 }
```

`unlockSkill` applies stat nodes immediately to the unit and records ranks for progression persistence.

## Validation

`src/battle/skills/validateSkillTrees.ts` checks:

- duplicate IDs
- missing prerequisite references
- circular prerequisites
- invalid minLevel/cost/maxRank
- missing ability references for implemented ability nodes
- basic active-node effect shape

Tests covering this live in `src/battle/test/skillTreeInfrastructure.test.ts`.

## When engine work is required

You can do data-only changes when using existing systems:

- new node using an existing registered ability
- stat/passive nodes using supported stats
- prerequisites/layout/image/name/description/cost/level changes

Engine/code work is required when you need:

- a brand-new effect type not supported by `AbilityEffect` / `resolveEffect`
- new targeting rules beyond current support
- custom evolution transformation behavior (class change, multi-node unlock rules, quests/items gating)
- new combat mechanics/status semantics not already implemented
