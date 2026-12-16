import type { SkillNodeTemplate } from "../../models/skillNode"

// Knight skill tree definition.
// Authoring guide: edit names/descriptions/costs/prereqs/positions/images here.
// - id: stable unique id (do not rename once referenced)
// - effect: connects to existing ability/stat systems
// - requires: prerequisite node ids
// - position: {x,y} layout coordinates for the skill tree canvas
// - implementationStatus: "implemented" | "placeholder" (placeholders cannot be learned)
export const knightTree: SkillNodeTemplate[] = [
  {
    "id": "strengthen_shield",
    "name": "Strengthen Shield",
    "description": "Raises DEF for 3 turns. Learned at level 1.",
    "cost": 0,
    "maxRank": 1,
    "minLevel": 1,
    "tier": 0,
    "branch": "Guard",
    "effect": {
      "type": "ability",
      "abilityId": "strengthen_shield"
    },
    "effectDescription": "Grants ability: strengthen_shield",
    "category": "starter",
    "implementationStatus": "implemented",
    "imagePath": "/skills/knight/strengthen_shield.png",
    "position": {
      "x": 120,
      "y": 80
    }
  },
  {
    "id": "sword_strike",
    "name": "Sword Strike",
    "description": "A disciplined strike that grows stronger with each rank.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 1,
    "tier": 1,
    "branch": "Blade",
    "effect": {
      "type": "ability",
      "abilityId": "sword_strike",
      "rankedAbilityIds": [
        "sword_strike",
        "sword_strike_ii",
        "sword_strike_iii"
      ]
    },
    "effectDescription": "Grants ability: sword_strike / sword_strike_ii / sword_strike_iii",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/knight/sword_strike.png",
    "position": {
      "x": 380,
      "y": 220
    }
  },
  {
    "id": "shield_bash",
    "name": "Shield Bash",
    "description": "A crushing blow with the shield.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 2,
    "tier": 2,
    "branch": "Blade",
    "requires": [
      "sword_strike"
    ],
    "effect": {
      "type": "ability",
      "abilityId": "shield_bash"
    },
    "effectDescription": "Grants ability: shield_bash",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/knight/shield_bash.png",
    "position": {
      "x": 380,
      "y": 360
    }
  },
  {
    "id": "knight_vitality",
    "name": "Iron Will",
    "description": "Increases maximum HP. Scaling improves each rank.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 2,
    "tier": 2,
    "branch": "Guard",
    "effect": {
      "type": "stat",
      "stat": "maxHp",
      "value": 10,
      "perRank": 5
    },
    "effectDescription": "MAXHP +10 (+5/rank)",
    "category": "passive",
    "implementationStatus": "implemented",
    "imagePath": "/skills/knight/knight_vitality.png",
    "position": {
      "x": 120,
      "y": 360
    }
  },
  {
    "id": "knight_guard",
    "name": "Steady Stance",
    "description": "Increases defense. Scaling improves each rank.",
    "cost": 2,
    "maxRank": 2,
    "minLevel": 4,
    "tier": 3,
    "branch": "Guard",
    "requires": [
      "knight_vitality"
    ],
    "effect": {
      "type": "stat",
      "stat": "defense",
      "value": 5,
      "perRank": 3
    },
    "effectDescription": "DEFENSE +5 (+3/rank)",
    "category": "passive",
    "implementationStatus": "implemented",
    "imagePath": "/skills/knight/knight_guard.png",
    "position": {
      "x": 120,
      "y": 500
    }
  },
  {
    "id": "knight_evolution_25",
    "name": "Knight Evolution 25",
    "description": "Placeholder evolution milestone for Knight at level 25. Define class evolution details here.",
    "effectDescription": "Evolution placeholder. No class transformation is applied automatically.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 25,
    "tier": 5,
    "branch": "Class Evolution",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "maxHp",
      "value": 0
    },
    "category": "evolution",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_evolution_25.png",
    "position": {
      "x": 1160,
      "y": 500
    },
    "evolution": {
      "label": "Evolution 25"
    }
  },
  {
    "id": "knight_evolution_50",
    "name": "Knight Evolution 50",
    "description": "Placeholder evolution milestone for Knight at level 50. Define class evolution details here.",
    "effectDescription": "Evolution placeholder. No class transformation is applied automatically.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 50,
    "tier": 10,
    "branch": "Class Evolution",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "maxHp",
      "value": 0
    },
    "category": "evolution",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_evolution_50.png",
    "position": {
      "x": 1160,
      "y": 920
    },
    "evolution": {
      "label": "Evolution 50"
    }
  },
  {
    "id": "knight_evolution_75",
    "name": "Knight Evolution 75",
    "description": "Placeholder evolution milestone for Knight at level 75. Define class evolution details here.",
    "effectDescription": "Evolution placeholder. No class transformation is applied automatically.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 75,
    "tier": 15,
    "branch": "Class Evolution",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "maxHp",
      "value": 0
    },
    "category": "evolution",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_evolution_75.png",
    "position": {
      "x": 1160,
      "y": 1340
    },
    "evolution": {
      "label": "Evolution 75"
    }
  },
  {
    "id": "knight_evolution_99",
    "name": "Knight Evolution 99",
    "description": "Placeholder evolution milestone for Knight at level 99. Define class evolution details here.",
    "effectDescription": "Evolution placeholder. No class transformation is applied automatically.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 99,
    "tier": 20,
    "branch": "Class Evolution",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "maxHp",
      "value": 0
    },
    "category": "evolution",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_evolution_99.png",
    "position": {
      "x": 1160,
      "y": 1760
    },
    "evolution": {
      "label": "Evolution 99"
    }
  },
  {
    "id": "knight_node_010",
    "name": "Knight Node 10",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 10,
    "tier": 2,
    "branch": "Guard",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_010.png",
    "position": {
      "x": 120,
      "y": 640
    }
  },
  {
    "id": "knight_node_011",
    "name": "Knight Node 11",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 11,
    "tier": 3,
    "branch": "Blade",
    "requires": [
      "shield_bash"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_011.png",
    "position": {
      "x": 380,
      "y": 500
    }
  },
  {
    "id": "knight_node_012",
    "name": "Knight Node 12",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 12,
    "tier": 3,
    "branch": "Guard Mastery",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_012.png",
    "position": {
      "x": 640,
      "y": 220
    }
  },
  {
    "id": "knight_node_013",
    "name": "Knight Node 13",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 13,
    "tier": 3,
    "branch": "Blade Elite",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_013.png",
    "position": {
      "x": 900,
      "y": 220
    }
  },
  {
    "id": "knight_node_014",
    "name": "Knight Node 14",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 14,
    "tier": 3,
    "branch": "Guard",
    "requires": [
      "knight_node_010"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_014.png",
    "position": {
      "x": 120,
      "y": 780
    }
  },
  {
    "id": "knight_node_015",
    "name": "Knight Node 15",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 15,
    "tier": 3,
    "branch": "Blade",
    "requires": [
      "knight_node_011"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_015.png",
    "position": {
      "x": 380,
      "y": 640
    }
  },
  {
    "id": "knight_node_016",
    "name": "Knight Node 16",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 16,
    "tier": 4,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_012"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_016.png",
    "position": {
      "x": 640,
      "y": 360
    }
  },
  {
    "id": "knight_node_017",
    "name": "Knight Node 17",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 17,
    "tier": 4,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_013"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_017.png",
    "position": {
      "x": 900,
      "y": 360
    }
  },
  {
    "id": "knight_node_018",
    "name": "Knight Node 18",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 18,
    "tier": 4,
    "branch": "Guard",
    "requires": [
      "knight_node_014"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_018.png",
    "position": {
      "x": 120,
      "y": 920
    }
  },
  {
    "id": "knight_node_019",
    "name": "Knight Node 19",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 19,
    "tier": 4,
    "branch": "Blade",
    "requires": [
      "knight_node_015"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_019.png",
    "position": {
      "x": 380,
      "y": 780
    }
  },
  {
    "id": "knight_node_020",
    "name": "Knight Node 20",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 20,
    "tier": 4,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_016"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_020.png",
    "position": {
      "x": 640,
      "y": 500
    }
  },
  {
    "id": "knight_node_021",
    "name": "Knight Node 21",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 21,
    "tier": 5,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_017"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_021.png",
    "position": {
      "x": 900,
      "y": 500
    }
  },
  {
    "id": "knight_node_022",
    "name": "Knight Node 22",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 22,
    "tier": 5,
    "branch": "Guard",
    "requires": [
      "knight_node_018"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_022.png",
    "position": {
      "x": 120,
      "y": 1060
    }
  },
  {
    "id": "knight_node_023",
    "name": "Knight Node 23",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 23,
    "tier": 5,
    "branch": "Blade",
    "requires": [
      "knight_node_019"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_023.png",
    "position": {
      "x": 380,
      "y": 920
    }
  },
  {
    "id": "knight_node_024",
    "name": "Knight Node 24",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 24,
    "tier": 5,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_020"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_024.png",
    "position": {
      "x": 640,
      "y": 640
    }
  },
  {
    "id": "knight_node_025",
    "name": "Knight Node 25",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 25,
    "tier": 5,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_021"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_025.png",
    "position": {
      "x": 900,
      "y": 640
    }
  },
  {
    "id": "knight_node_026",
    "name": "Knight Node 26",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 26,
    "tier": 6,
    "branch": "Guard",
    "requires": [
      "knight_node_022"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_026.png",
    "position": {
      "x": 120,
      "y": 1200
    }
  },
  {
    "id": "knight_node_027",
    "name": "Knight Node 27",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Blade",
    "requires": [
      "knight_node_023"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_027.png",
    "position": {
      "x": 380,
      "y": 1060
    }
  },
  {
    "id": "knight_node_028",
    "name": "Knight Node 28",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_024"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_028.png",
    "position": {
      "x": 640,
      "y": 780
    }
  },
  {
    "id": "knight_node_029",
    "name": "Knight Node 29",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 29,
    "tier": 6,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_025"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_029.png",
    "position": {
      "x": 900,
      "y": 780
    }
  },
  {
    "id": "knight_node_030",
    "name": "Knight Node 30",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 30,
    "tier": 6,
    "branch": "Guard",
    "requires": [
      "knight_node_026"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_030.png",
    "position": {
      "x": 120,
      "y": 1340
    }
  },
  {
    "id": "knight_node_031",
    "name": "Knight Node 31",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 31,
    "tier": 7,
    "branch": "Blade",
    "requires": [
      "knight_node_027"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_031.png",
    "position": {
      "x": 380,
      "y": 1200
    }
  },
  {
    "id": "knight_node_032",
    "name": "Knight Node 32",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 32,
    "tier": 7,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_028"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_032.png",
    "position": {
      "x": 640,
      "y": 920
    }
  },
  {
    "id": "knight_node_033",
    "name": "Knight Node 33",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 33,
    "tier": 7,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_029"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_033.png",
    "position": {
      "x": 900,
      "y": 920
    }
  },
  {
    "id": "knight_node_034",
    "name": "Knight Node 34",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 34,
    "tier": 7,
    "branch": "Guard",
    "requires": [
      "knight_node_030"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_034.png",
    "position": {
      "x": 120,
      "y": 1480
    }
  },
  {
    "id": "knight_node_035",
    "name": "Knight Node 35",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 35,
    "tier": 7,
    "branch": "Blade",
    "requires": [
      "knight_node_031"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_035.png",
    "position": {
      "x": 380,
      "y": 1340
    }
  },
  {
    "id": "knight_node_036",
    "name": "Knight Node 36",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 36,
    "tier": 8,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_032"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_036.png",
    "position": {
      "x": 640,
      "y": 1060
    }
  },
  {
    "id": "knight_node_037",
    "name": "Knight Node 37",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 37,
    "tier": 8,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_033"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_037.png",
    "position": {
      "x": 900,
      "y": 1060
    }
  },
  {
    "id": "knight_node_038",
    "name": "Knight Node 38",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 38,
    "tier": 8,
    "branch": "Guard",
    "requires": [
      "knight_node_034"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_038.png",
    "position": {
      "x": 120,
      "y": 1620
    }
  },
  {
    "id": "knight_node_039",
    "name": "Knight Node 39",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 39,
    "tier": 8,
    "branch": "Blade",
    "requires": [
      "knight_node_035"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_039.png",
    "position": {
      "x": 380,
      "y": 1480
    }
  },
  {
    "id": "knight_node_040",
    "name": "Knight Node 40",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 40,
    "tier": 8,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_036"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_040.png",
    "position": {
      "x": 640,
      "y": 1200
    }
  },
  {
    "id": "knight_node_041",
    "name": "Knight Node 41",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 41,
    "tier": 9,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_037"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_041.png",
    "position": {
      "x": 900,
      "y": 1200
    }
  },
  {
    "id": "knight_node_042",
    "name": "Knight Node 42",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 42,
    "tier": 9,
    "branch": "Guard",
    "requires": [
      "knight_node_038"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_042.png",
    "position": {
      "x": 120,
      "y": 1760
    }
  },
  {
    "id": "knight_node_043",
    "name": "Knight Node 43",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 43,
    "tier": 9,
    "branch": "Blade",
    "requires": [
      "knight_node_039"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_043.png",
    "position": {
      "x": 380,
      "y": 1620
    }
  },
  {
    "id": "knight_node_044",
    "name": "Knight Node 44",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 44,
    "tier": 9,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_040"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_044.png",
    "position": {
      "x": 640,
      "y": 1340
    }
  },
  {
    "id": "knight_node_045",
    "name": "Knight Node 45",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 45,
    "tier": 9,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_041"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_045.png",
    "position": {
      "x": 900,
      "y": 1340
    }
  },
  {
    "id": "knight_node_046",
    "name": "Knight Node 46",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 46,
    "tier": 10,
    "branch": "Guard",
    "requires": [
      "knight_node_042"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_046.png",
    "position": {
      "x": 120,
      "y": 1900
    }
  },
  {
    "id": "knight_node_047",
    "name": "Knight Node 47",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 47,
    "tier": 10,
    "branch": "Blade",
    "requires": [
      "knight_node_043"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_047.png",
    "position": {
      "x": 380,
      "y": 1760
    }
  },
  {
    "id": "knight_node_048",
    "name": "Knight Node 48",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 48,
    "tier": 10,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_044"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_048.png",
    "position": {
      "x": 640,
      "y": 1480
    }
  },
  {
    "id": "knight_node_049",
    "name": "Knight Node 49",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 49,
    "tier": 10,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_045"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_049.png",
    "position": {
      "x": 900,
      "y": 1480
    }
  },
  {
    "id": "knight_node_050",
    "name": "Knight Node 50",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 50,
    "tier": 10,
    "branch": "Guard",
    "requires": [
      "knight_node_046"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_050.png",
    "position": {
      "x": 120,
      "y": 2040
    }
  },
  {
    "id": "knight_node_051",
    "name": "Knight Node 51",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 51,
    "tier": 11,
    "branch": "Blade",
    "requires": [
      "knight_node_047"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_051.png",
    "position": {
      "x": 380,
      "y": 1900
    }
  },
  {
    "id": "knight_node_052",
    "name": "Knight Node 52",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 52,
    "tier": 11,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_048"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_052.png",
    "position": {
      "x": 640,
      "y": 1620
    }
  },
  {
    "id": "knight_node_053",
    "name": "Knight Node 53",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 53,
    "tier": 11,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_049"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_053.png",
    "position": {
      "x": 900,
      "y": 1620
    }
  },
  {
    "id": "knight_node_054",
    "name": "Knight Node 54",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Guard",
    "requires": [
      "knight_node_050"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_054.png",
    "position": {
      "x": 120,
      "y": 2180
    }
  },
  {
    "id": "knight_node_055",
    "name": "Knight Node 55",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Blade",
    "requires": [
      "knight_node_051"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_055.png",
    "position": {
      "x": 380,
      "y": 2040
    }
  },
  {
    "id": "knight_node_056",
    "name": "Knight Node 56",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 56,
    "tier": 12,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_052"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_056.png",
    "position": {
      "x": 640,
      "y": 1760
    }
  },
  {
    "id": "knight_node_057",
    "name": "Knight Node 57",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 57,
    "tier": 12,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_053"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_057.png",
    "position": {
      "x": 900,
      "y": 1760
    }
  },
  {
    "id": "knight_node_058",
    "name": "Knight Node 58",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 58,
    "tier": 12,
    "branch": "Guard",
    "requires": [
      "knight_node_054"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_058.png",
    "position": {
      "x": 120,
      "y": 2320
    }
  },
  {
    "id": "knight_node_059",
    "name": "Knight Node 59",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Blade",
    "requires": [
      "knight_node_055"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_059.png",
    "position": {
      "x": 380,
      "y": 2180
    }
  },
  {
    "id": "knight_node_060",
    "name": "Knight Node 60",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_056"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_060.png",
    "position": {
      "x": 640,
      "y": 1900
    }
  },
  {
    "id": "knight_node_061",
    "name": "Knight Node 61",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 61,
    "tier": 13,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_057"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_061.png",
    "position": {
      "x": 900,
      "y": 1900
    }
  },
  {
    "id": "knight_node_062",
    "name": "Knight Node 62",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 62,
    "tier": 13,
    "branch": "Guard",
    "requires": [
      "knight_node_058"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_062.png",
    "position": {
      "x": 120,
      "y": 2460
    }
  },
  {
    "id": "knight_node_063",
    "name": "Knight Node 63",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 63,
    "tier": 13,
    "branch": "Blade",
    "requires": [
      "knight_node_059"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_063.png",
    "position": {
      "x": 380,
      "y": 2320
    }
  },
  {
    "id": "knight_node_064",
    "name": "Knight Node 64",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 64,
    "tier": 13,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_060"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_064.png",
    "position": {
      "x": 640,
      "y": 2040
    }
  },
  {
    "id": "knight_node_065",
    "name": "Knight Node 65",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 65,
    "tier": 13,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_061"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_065.png",
    "position": {
      "x": 900,
      "y": 2040
    }
  },
  {
    "id": "knight_node_066",
    "name": "Knight Node 66",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 66,
    "tier": 14,
    "branch": "Guard",
    "requires": [
      "knight_node_062"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_066.png",
    "position": {
      "x": 120,
      "y": 2600
    }
  },
  {
    "id": "knight_node_067",
    "name": "Knight Node 67",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 67,
    "tier": 14,
    "branch": "Blade",
    "requires": [
      "knight_node_063"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_067.png",
    "position": {
      "x": 380,
      "y": 2460
    }
  },
  {
    "id": "knight_node_068",
    "name": "Knight Node 68",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 68,
    "tier": 14,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_064"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_068.png",
    "position": {
      "x": 640,
      "y": 2180
    }
  },
  {
    "id": "knight_node_069",
    "name": "Knight Node 69",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 69,
    "tier": 14,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_065"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_069.png",
    "position": {
      "x": 900,
      "y": 2180
    }
  },
  {
    "id": "knight_node_070",
    "name": "Knight Node 70",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 70,
    "tier": 14,
    "branch": "Guard",
    "requires": [
      "knight_node_066"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_070.png",
    "position": {
      "x": 120,
      "y": 2740
    }
  },
  {
    "id": "knight_node_071",
    "name": "Knight Node 71",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 71,
    "tier": 15,
    "branch": "Blade",
    "requires": [
      "knight_node_067"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_071.png",
    "position": {
      "x": 380,
      "y": 2600
    }
  },
  {
    "id": "knight_node_072",
    "name": "Knight Node 72",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 72,
    "tier": 15,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_068"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_072.png",
    "position": {
      "x": 640,
      "y": 2320
    }
  },
  {
    "id": "knight_node_073",
    "name": "Knight Node 73",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 73,
    "tier": 15,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_069"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_073.png",
    "position": {
      "x": 900,
      "y": 2320
    }
  },
  {
    "id": "knight_node_074",
    "name": "Knight Node 74",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 74,
    "tier": 15,
    "branch": "Guard",
    "requires": [
      "knight_node_070"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_074.png",
    "position": {
      "x": 120,
      "y": 2880
    }
  },
  {
    "id": "knight_node_075",
    "name": "Knight Node 75",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 75,
    "tier": 15,
    "branch": "Blade",
    "requires": [
      "knight_node_071"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_075.png",
    "position": {
      "x": 380,
      "y": 2740
    }
  },
  {
    "id": "knight_node_076",
    "name": "Knight Node 76",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 76,
    "tier": 16,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_072"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_076.png",
    "position": {
      "x": 640,
      "y": 2460
    }
  },
  {
    "id": "knight_node_077",
    "name": "Knight Node 77",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 77,
    "tier": 16,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_073"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_077.png",
    "position": {
      "x": 900,
      "y": 2460
    }
  },
  {
    "id": "knight_node_078",
    "name": "Knight Node 78",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 78,
    "tier": 16,
    "branch": "Guard",
    "requires": [
      "knight_node_074"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_078.png",
    "position": {
      "x": 120,
      "y": 3020
    }
  },
  {
    "id": "knight_node_079",
    "name": "Knight Node 79",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 79,
    "tier": 16,
    "branch": "Blade",
    "requires": [
      "knight_node_075"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_079.png",
    "position": {
      "x": 380,
      "y": 2880
    }
  },
  {
    "id": "knight_node_080",
    "name": "Knight Node 80",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 80,
    "tier": 16,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_076"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_080.png",
    "position": {
      "x": 640,
      "y": 2600
    }
  },
  {
    "id": "knight_node_081",
    "name": "Knight Node 81",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 81,
    "tier": 17,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_077"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_081.png",
    "position": {
      "x": 900,
      "y": 2600
    }
  },
  {
    "id": "knight_node_082",
    "name": "Knight Node 82",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 82,
    "tier": 17,
    "branch": "Guard",
    "requires": [
      "knight_node_078"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_082.png",
    "position": {
      "x": 120,
      "y": 3160
    }
  },
  {
    "id": "knight_node_083",
    "name": "Knight Node 83",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 83,
    "tier": 17,
    "branch": "Blade",
    "requires": [
      "knight_node_079"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_083.png",
    "position": {
      "x": 380,
      "y": 3020
    }
  },
  {
    "id": "knight_node_084",
    "name": "Knight Node 84",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 84,
    "tier": 17,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_080"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_084.png",
    "position": {
      "x": 640,
      "y": 2740
    }
  },
  {
    "id": "knight_node_085",
    "name": "Knight Node 85",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 85,
    "tier": 17,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_081"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_085.png",
    "position": {
      "x": 900,
      "y": 2740
    }
  },
  {
    "id": "knight_node_086",
    "name": "Knight Node 86",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 86,
    "tier": 18,
    "branch": "Guard",
    "requires": [
      "knight_node_082"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_086.png",
    "position": {
      "x": 120,
      "y": 3300
    }
  },
  {
    "id": "knight_node_087",
    "name": "Knight Node 87",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 87,
    "tier": 18,
    "branch": "Blade",
    "requires": [
      "knight_node_083"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_087.png",
    "position": {
      "x": 380,
      "y": 3160
    }
  },
  {
    "id": "knight_node_088",
    "name": "Knight Node 88",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 88,
    "tier": 18,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_084"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_088.png",
    "position": {
      "x": 640,
      "y": 2880
    }
  },
  {
    "id": "knight_node_089",
    "name": "Knight Node 89",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 89,
    "tier": 18,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_085"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_089.png",
    "position": {
      "x": 900,
      "y": 2880
    }
  },
  {
    "id": "knight_node_090",
    "name": "Knight Node 90",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 90,
    "tier": 18,
    "branch": "Guard",
    "requires": [
      "knight_node_086"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_090.png",
    "position": {
      "x": 120,
      "y": 3440
    }
  },
  {
    "id": "knight_node_091",
    "name": "Knight Node 91",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 91,
    "tier": 19,
    "branch": "Blade",
    "requires": [
      "knight_node_087"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_091.png",
    "position": {
      "x": 380,
      "y": 3300
    }
  },
  {
    "id": "knight_node_092",
    "name": "Knight Node 92",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 92,
    "tier": 19,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_088"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_092.png",
    "position": {
      "x": 640,
      "y": 3020
    }
  },
  {
    "id": "knight_node_093",
    "name": "Knight Node 93",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 93,
    "tier": 19,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_089"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_093.png",
    "position": {
      "x": 900,
      "y": 3020
    }
  },
  {
    "id": "knight_node_094",
    "name": "Knight Node 94",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 94,
    "tier": 19,
    "branch": "Guard",
    "requires": [
      "knight_node_090"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_094.png",
    "position": {
      "x": 120,
      "y": 3580
    }
  },
  {
    "id": "knight_node_095",
    "name": "Knight Node 95",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 95,
    "tier": 19,
    "branch": "Blade",
    "requires": [
      "knight_node_091"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_095.png",
    "position": {
      "x": 380,
      "y": 3440
    }
  },
  {
    "id": "knight_node_096",
    "name": "Knight Node 96",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 96,
    "tier": 20,
    "branch": "Guard Mastery",
    "requires": [
      "knight_node_092"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_096.png",
    "position": {
      "x": 640,
      "y": 3160
    }
  },
  {
    "id": "knight_node_097",
    "name": "Knight Node 97",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 97,
    "tier": 20,
    "branch": "Blade Elite",
    "requires": [
      "knight_node_093"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_097.png",
    "position": {
      "x": 900,
      "y": 3160
    }
  },
  {
    "id": "knight_node_098",
    "name": "Knight Node 98",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 98,
    "tier": 20,
    "branch": "Guard",
    "requires": [
      "knight_node_094"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_098.png",
    "position": {
      "x": 120,
      "y": 3720
    }
  },
  {
    "id": "knight_node_099",
    "name": "Knight Node 99",
    "description": "Placeholder node for Knight. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 99,
    "tier": 20,
    "branch": "Blade",
    "requires": [
      "knight_node_095"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/knight/knight_node_099.png",
    "position": {
      "x": 380,
      "y": 3580
    }
  }
] as SkillNodeTemplate[]
