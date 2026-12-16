import { knightTree } from "./knight"
import { priestTree } from "./priest"
import { rogueTree } from "./rogue"
import { babyDragonTree } from "./baby_dragon"
import { fairyTree } from "./fairy"
import { elvenRangerTree } from "./elven_ranger"
import { mageTree } from "./mage"
import { witchTree } from "./witch"
import { summonerTree } from "./summoner"
import type { SkillNodeTemplate } from "../../models/skillNode"

export const SkillTreeRegistry: Record<string, SkillNodeTemplate[]> = {
  Knight: knightTree,
  Priest: priestTree,
  Rogue: rogueTree,
  "Baby Dragon": babyDragonTree,
  Fairy: fairyTree,
  "Elven Ranger": elvenRangerTree,
  Mage: mageTree,
  Witch: witchTree,
  Summoner: summonerTree,
}

export function getSkillTreeRegistryKeys() {
  return Object.keys(SkillTreeRegistry)
}
