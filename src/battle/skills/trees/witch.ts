import type { SkillNodeTemplate } from "../../models/skillNode"

// Witch skill tree definition.
// Authoring guide: edit names/descriptions/costs/prereqs/positions/images here.
// - id: stable unique id (do not rename once referenced)
// - effect: connects to existing ability/stat systems
// - requires: prerequisite node ids
// - position: {x,y} layout coordinates for the skill tree canvas
// - implementationStatus: "implemented" | "placeholder" (placeholders cannot be learned)
export const witchTree: SkillNodeTemplate[] = [
  {
    "id": "curse",
    "name": "Curse",
    "description": "Lowers an enemy's DEF for 3 turns. Learned at level 1.",
    "cost": 0,
    "maxRank": 1,
    "minLevel": 1,
    "tier": 0,
    "branch": "Curses",
    "effect": {
      "type": "ability",
      "abilityId": "curse"
    },
    "effectDescription": "Grants ability: curse",
    "category": "starter",
    "implementationStatus": "implemented",
    "imagePath": "/skills/witch/curse.png",
    "position": {
      "x": 120,
      "y": 80
    }
  },
  {
    "id": "hex",
    "name": "Hex",
    "description": "Damages and afflicts the target. Higher ranks hurt more.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 1,
    "tier": 1,
    "branch": "Curses",
    "effect": {
      "type": "ability",
      "abilityId": "hex",
      "rankedAbilityIds": [
        "hex",
        "hex_ii",
        "hex_ii"
      ]
    },
    "effectDescription": "Grants ability: hex / hex_ii / hex_ii",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/witch/hex.png",
    "position": {
      "x": 120,
      "y": 220
    }
  },
  {
    "id": "weaken",
    "name": "Weaken",
    "description": "Saps the target with dark magic.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 2,
    "tier": 2,
    "branch": "Curses",
    "effect": {
      "type": "ability",
      "abilityId": "weaken"
    },
    "effectDescription": "Grants ability: weaken",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/witch/weaken.png",
    "position": {
      "x": 120,
      "y": 360
    }
  },
  {
    "id": "witch_knowledge",
    "name": "Forbidden Knowledge",
    "description": "Increases attack. Scaling improves each rank.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 2,
    "tier": 2,
    "branch": "Curses",
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 4,
      "perRank": 2
    },
    "effectDescription": "ATTACK +4 (+2/rank)",
    "category": "passive",
    "implementationStatus": "implemented",
    "imagePath": "/skills/witch/witch_knowledge.png",
    "position": {
      "x": 120,
      "y": 360
    }
  },
  {
    "id": "witch_venom",
    "name": "Venom Curse",
    "description": "Adds poison damage to attacks.",
    "cost": 2,
    "maxRank": 1,
    "minLevel": 4,
    "tier": 3,
    "branch": "Curses",
    "requires": [
      "hex"
    ],
    "effect": {
      "type": "ability",
      "abilityId": "poison_strike"
    },
    "effectDescription": "Grants ability: poison_strike",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/witch/witch_venom.png",
    "position": {
      "x": 120,
      "y": 500
    }
  },
  {
    "id": "witch_evolution_25",
    "name": "Witch Evolution 25",
    "description": "Placeholder evolution milestone for Witch at level 25. Define class evolution details here.",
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
    "imagePath": "/skills/witch/witch_evolution_25.png",
    "position": {
      "x": 900,
      "y": 500
    },
    "evolution": {
      "label": "Evolution 25"
    }
  },
  {
    "id": "witch_evolution_50",
    "name": "Witch Evolution 50",
    "description": "Placeholder evolution milestone for Witch at level 50. Define class evolution details here.",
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
    "imagePath": "/skills/witch/witch_evolution_50.png",
    "position": {
      "x": 900,
      "y": 920
    },
    "evolution": {
      "label": "Evolution 50"
    }
  },
  {
    "id": "witch_evolution_75",
    "name": "Witch Evolution 75",
    "description": "Placeholder evolution milestone for Witch at level 75. Define class evolution details here.",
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
    "imagePath": "/skills/witch/witch_evolution_75.png",
    "position": {
      "x": 900,
      "y": 1340
    },
    "evolution": {
      "label": "Evolution 75"
    }
  },
  {
    "id": "witch_evolution_99",
    "name": "Witch Evolution 99",
    "description": "Placeholder evolution milestone for Witch at level 99. Define class evolution details here.",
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
    "imagePath": "/skills/witch/witch_evolution_99.png",
    "position": {
      "x": 900,
      "y": 1760
    },
    "evolution": {
      "label": "Evolution 99"
    }
  },
  {
    "id": "witch_node_010",
    "name": "Witch Node 10",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 10,
    "tier": 2,
    "branch": "Curses",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_010.png",
    "position": {
      "x": 120,
      "y": 920
    }
  },
  {
    "id": "witch_node_011",
    "name": "Witch Node 11",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 11,
    "tier": 3,
    "branch": "Curses Mastery",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_011.png",
    "position": {
      "x": 380,
      "y": 220
    }
  },
  {
    "id": "witch_node_012",
    "name": "Witch Node 12",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 12,
    "tier": 3,
    "branch": "Curses Elite",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_012.png",
    "position": {
      "x": 640,
      "y": 220
    }
  },
  {
    "id": "witch_node_013",
    "name": "Witch Node 13",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 13,
    "tier": 3,
    "branch": "Curses",
    "requires": [
      "witch_node_010"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_013.png",
    "position": {
      "x": 120,
      "y": 1060
    }
  },
  {
    "id": "witch_node_014",
    "name": "Witch Node 14",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 14,
    "tier": 3,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_011"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_014.png",
    "position": {
      "x": 380,
      "y": 360
    }
  },
  {
    "id": "witch_node_015",
    "name": "Witch Node 15",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 15,
    "tier": 3,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_012"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_015.png",
    "position": {
      "x": 640,
      "y": 360
    }
  },
  {
    "id": "witch_node_016",
    "name": "Witch Node 16",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 16,
    "tier": 4,
    "branch": "Curses",
    "requires": [
      "witch_node_013"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_016.png",
    "position": {
      "x": 120,
      "y": 1200
    }
  },
  {
    "id": "witch_node_017",
    "name": "Witch Node 17",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 17,
    "tier": 4,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_014"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_017.png",
    "position": {
      "x": 380,
      "y": 500
    }
  },
  {
    "id": "witch_node_018",
    "name": "Witch Node 18",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 18,
    "tier": 4,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_015"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_018.png",
    "position": {
      "x": 640,
      "y": 500
    }
  },
  {
    "id": "witch_node_019",
    "name": "Witch Node 19",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 19,
    "tier": 4,
    "branch": "Curses",
    "requires": [
      "witch_node_016"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_019.png",
    "position": {
      "x": 120,
      "y": 1340
    }
  },
  {
    "id": "witch_node_020",
    "name": "Witch Node 20",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 20,
    "tier": 4,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_017"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_020.png",
    "position": {
      "x": 380,
      "y": 640
    }
  },
  {
    "id": "witch_node_021",
    "name": "Witch Node 21",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 21,
    "tier": 5,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_018"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_021.png",
    "position": {
      "x": 640,
      "y": 640
    }
  },
  {
    "id": "witch_node_022",
    "name": "Witch Node 22",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 22,
    "tier": 5,
    "branch": "Curses",
    "requires": [
      "witch_node_019"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_022.png",
    "position": {
      "x": 120,
      "y": 1480
    }
  },
  {
    "id": "witch_node_023",
    "name": "Witch Node 23",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 23,
    "tier": 5,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_020"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_023.png",
    "position": {
      "x": 380,
      "y": 780
    }
  },
  {
    "id": "witch_node_024",
    "name": "Witch Node 24",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 24,
    "tier": 5,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_021"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_024.png",
    "position": {
      "x": 640,
      "y": 780
    }
  },
  {
    "id": "witch_node_025",
    "name": "Witch Node 25",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 25,
    "tier": 5,
    "branch": "Curses",
    "requires": [
      "witch_node_022"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_025.png",
    "position": {
      "x": 120,
      "y": 1620
    }
  },
  {
    "id": "witch_node_026",
    "name": "Witch Node 26",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 26,
    "tier": 6,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_023"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_026.png",
    "position": {
      "x": 380,
      "y": 920
    }
  },
  {
    "id": "witch_node_027",
    "name": "Witch Node 27",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_024"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_027.png",
    "position": {
      "x": 640,
      "y": 920
    }
  },
  {
    "id": "witch_node_028",
    "name": "Witch Node 28",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Curses",
    "requires": [
      "witch_node_025"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_028.png",
    "position": {
      "x": 120,
      "y": 1760
    }
  },
  {
    "id": "witch_node_029",
    "name": "Witch Node 29",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 29,
    "tier": 6,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_026"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_029.png",
    "position": {
      "x": 380,
      "y": 1060
    }
  },
  {
    "id": "witch_node_030",
    "name": "Witch Node 30",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 30,
    "tier": 6,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_027"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_030.png",
    "position": {
      "x": 640,
      "y": 1060
    }
  },
  {
    "id": "witch_node_031",
    "name": "Witch Node 31",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 31,
    "tier": 7,
    "branch": "Curses",
    "requires": [
      "witch_node_028"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_031.png",
    "position": {
      "x": 120,
      "y": 1900
    }
  },
  {
    "id": "witch_node_032",
    "name": "Witch Node 32",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 32,
    "tier": 7,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_029"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_032.png",
    "position": {
      "x": 380,
      "y": 1200
    }
  },
  {
    "id": "witch_node_033",
    "name": "Witch Node 33",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 33,
    "tier": 7,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_030"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_033.png",
    "position": {
      "x": 640,
      "y": 1200
    }
  },
  {
    "id": "witch_node_034",
    "name": "Witch Node 34",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 34,
    "tier": 7,
    "branch": "Curses",
    "requires": [
      "witch_node_031"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_034.png",
    "position": {
      "x": 120,
      "y": 2040
    }
  },
  {
    "id": "witch_node_035",
    "name": "Witch Node 35",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 35,
    "tier": 7,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_032"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_035.png",
    "position": {
      "x": 380,
      "y": 1340
    }
  },
  {
    "id": "witch_node_036",
    "name": "Witch Node 36",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 36,
    "tier": 8,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_033"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_036.png",
    "position": {
      "x": 640,
      "y": 1340
    }
  },
  {
    "id": "witch_node_037",
    "name": "Witch Node 37",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 37,
    "tier": 8,
    "branch": "Curses",
    "requires": [
      "witch_node_034"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_037.png",
    "position": {
      "x": 120,
      "y": 2180
    }
  },
  {
    "id": "witch_node_038",
    "name": "Witch Node 38",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 38,
    "tier": 8,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_035"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_038.png",
    "position": {
      "x": 380,
      "y": 1480
    }
  },
  {
    "id": "witch_node_039",
    "name": "Witch Node 39",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 39,
    "tier": 8,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_036"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_039.png",
    "position": {
      "x": 640,
      "y": 1480
    }
  },
  {
    "id": "witch_node_040",
    "name": "Witch Node 40",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 40,
    "tier": 8,
    "branch": "Curses",
    "requires": [
      "witch_node_037"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_040.png",
    "position": {
      "x": 120,
      "y": 2320
    }
  },
  {
    "id": "witch_node_041",
    "name": "Witch Node 41",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 41,
    "tier": 9,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_038"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_041.png",
    "position": {
      "x": 380,
      "y": 1620
    }
  },
  {
    "id": "witch_node_042",
    "name": "Witch Node 42",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 42,
    "tier": 9,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_039"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_042.png",
    "position": {
      "x": 640,
      "y": 1620
    }
  },
  {
    "id": "witch_node_043",
    "name": "Witch Node 43",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 43,
    "tier": 9,
    "branch": "Curses",
    "requires": [
      "witch_node_040"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_043.png",
    "position": {
      "x": 120,
      "y": 2460
    }
  },
  {
    "id": "witch_node_044",
    "name": "Witch Node 44",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 44,
    "tier": 9,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_041"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_044.png",
    "position": {
      "x": 380,
      "y": 1760
    }
  },
  {
    "id": "witch_node_045",
    "name": "Witch Node 45",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 45,
    "tier": 9,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_042"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_045.png",
    "position": {
      "x": 640,
      "y": 1760
    }
  },
  {
    "id": "witch_node_046",
    "name": "Witch Node 46",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 46,
    "tier": 10,
    "branch": "Curses",
    "requires": [
      "witch_node_043"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_046.png",
    "position": {
      "x": 120,
      "y": 2600
    }
  },
  {
    "id": "witch_node_047",
    "name": "Witch Node 47",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 47,
    "tier": 10,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_044"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_047.png",
    "position": {
      "x": 380,
      "y": 1900
    }
  },
  {
    "id": "witch_node_048",
    "name": "Witch Node 48",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 48,
    "tier": 10,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_045"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_048.png",
    "position": {
      "x": 640,
      "y": 1900
    }
  },
  {
    "id": "witch_node_049",
    "name": "Witch Node 49",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 49,
    "tier": 10,
    "branch": "Curses",
    "requires": [
      "witch_node_046"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_049.png",
    "position": {
      "x": 120,
      "y": 2740
    }
  },
  {
    "id": "witch_node_050",
    "name": "Witch Node 50",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 50,
    "tier": 10,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_047"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_050.png",
    "position": {
      "x": 380,
      "y": 2040
    }
  },
  {
    "id": "witch_node_051",
    "name": "Witch Node 51",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 51,
    "tier": 11,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_048"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_051.png",
    "position": {
      "x": 640,
      "y": 2040
    }
  },
  {
    "id": "witch_node_052",
    "name": "Witch Node 52",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 52,
    "tier": 11,
    "branch": "Curses",
    "requires": [
      "witch_node_049"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_052.png",
    "position": {
      "x": 120,
      "y": 2880
    }
  },
  {
    "id": "witch_node_053",
    "name": "Witch Node 53",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 53,
    "tier": 11,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_050"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_053.png",
    "position": {
      "x": 380,
      "y": 2180
    }
  },
  {
    "id": "witch_node_054",
    "name": "Witch Node 54",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_051"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_054.png",
    "position": {
      "x": 640,
      "y": 2180
    }
  },
  {
    "id": "witch_node_055",
    "name": "Witch Node 55",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Curses",
    "requires": [
      "witch_node_052"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_055.png",
    "position": {
      "x": 120,
      "y": 3020
    }
  },
  {
    "id": "witch_node_056",
    "name": "Witch Node 56",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 56,
    "tier": 12,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_053"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_056.png",
    "position": {
      "x": 380,
      "y": 2320
    }
  },
  {
    "id": "witch_node_057",
    "name": "Witch Node 57",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 57,
    "tier": 12,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_054"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_057.png",
    "position": {
      "x": 640,
      "y": 2320
    }
  },
  {
    "id": "witch_node_058",
    "name": "Witch Node 58",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 58,
    "tier": 12,
    "branch": "Curses",
    "requires": [
      "witch_node_055"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_058.png",
    "position": {
      "x": 120,
      "y": 3160
    }
  },
  {
    "id": "witch_node_059",
    "name": "Witch Node 59",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_056"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_059.png",
    "position": {
      "x": 380,
      "y": 2460
    }
  },
  {
    "id": "witch_node_060",
    "name": "Witch Node 60",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_057"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_060.png",
    "position": {
      "x": 640,
      "y": 2460
    }
  },
  {
    "id": "witch_node_061",
    "name": "Witch Node 61",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 61,
    "tier": 13,
    "branch": "Curses",
    "requires": [
      "witch_node_058"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_061.png",
    "position": {
      "x": 120,
      "y": 3300
    }
  },
  {
    "id": "witch_node_062",
    "name": "Witch Node 62",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 62,
    "tier": 13,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_059"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_062.png",
    "position": {
      "x": 380,
      "y": 2600
    }
  },
  {
    "id": "witch_node_063",
    "name": "Witch Node 63",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 63,
    "tier": 13,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_060"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_063.png",
    "position": {
      "x": 640,
      "y": 2600
    }
  },
  {
    "id": "witch_node_064",
    "name": "Witch Node 64",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 64,
    "tier": 13,
    "branch": "Curses",
    "requires": [
      "witch_node_061"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_064.png",
    "position": {
      "x": 120,
      "y": 3440
    }
  },
  {
    "id": "witch_node_065",
    "name": "Witch Node 65",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 65,
    "tier": 13,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_062"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_065.png",
    "position": {
      "x": 380,
      "y": 2740
    }
  },
  {
    "id": "witch_node_066",
    "name": "Witch Node 66",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 66,
    "tier": 14,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_063"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_066.png",
    "position": {
      "x": 640,
      "y": 2740
    }
  },
  {
    "id": "witch_node_067",
    "name": "Witch Node 67",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 67,
    "tier": 14,
    "branch": "Curses",
    "requires": [
      "witch_node_064"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_067.png",
    "position": {
      "x": 120,
      "y": 3580
    }
  },
  {
    "id": "witch_node_068",
    "name": "Witch Node 68",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 68,
    "tier": 14,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_065"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_068.png",
    "position": {
      "x": 380,
      "y": 2880
    }
  },
  {
    "id": "witch_node_069",
    "name": "Witch Node 69",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 69,
    "tier": 14,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_066"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_069.png",
    "position": {
      "x": 640,
      "y": 2880
    }
  },
  {
    "id": "witch_node_070",
    "name": "Witch Node 70",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 70,
    "tier": 14,
    "branch": "Curses",
    "requires": [
      "witch_node_067"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_070.png",
    "position": {
      "x": 120,
      "y": 3720
    }
  },
  {
    "id": "witch_node_071",
    "name": "Witch Node 71",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 71,
    "tier": 15,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_068"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_071.png",
    "position": {
      "x": 380,
      "y": 3020
    }
  },
  {
    "id": "witch_node_072",
    "name": "Witch Node 72",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 72,
    "tier": 15,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_069"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_072.png",
    "position": {
      "x": 640,
      "y": 3020
    }
  },
  {
    "id": "witch_node_073",
    "name": "Witch Node 73",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 73,
    "tier": 15,
    "branch": "Curses",
    "requires": [
      "witch_node_070"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_073.png",
    "position": {
      "x": 120,
      "y": 3860
    }
  },
  {
    "id": "witch_node_074",
    "name": "Witch Node 74",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 74,
    "tier": 15,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_071"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_074.png",
    "position": {
      "x": 380,
      "y": 3160
    }
  },
  {
    "id": "witch_node_075",
    "name": "Witch Node 75",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 75,
    "tier": 15,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_072"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_075.png",
    "position": {
      "x": 640,
      "y": 3160
    }
  },
  {
    "id": "witch_node_076",
    "name": "Witch Node 76",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 76,
    "tier": 16,
    "branch": "Curses",
    "requires": [
      "witch_node_073"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_076.png",
    "position": {
      "x": 120,
      "y": 4000
    }
  },
  {
    "id": "witch_node_077",
    "name": "Witch Node 77",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 77,
    "tier": 16,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_074"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_077.png",
    "position": {
      "x": 380,
      "y": 3300
    }
  },
  {
    "id": "witch_node_078",
    "name": "Witch Node 78",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 78,
    "tier": 16,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_075"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_078.png",
    "position": {
      "x": 640,
      "y": 3300
    }
  },
  {
    "id": "witch_node_079",
    "name": "Witch Node 79",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 79,
    "tier": 16,
    "branch": "Curses",
    "requires": [
      "witch_node_076"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_079.png",
    "position": {
      "x": 120,
      "y": 4140
    }
  },
  {
    "id": "witch_node_080",
    "name": "Witch Node 80",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 80,
    "tier": 16,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_077"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_080.png",
    "position": {
      "x": 380,
      "y": 3440
    }
  },
  {
    "id": "witch_node_081",
    "name": "Witch Node 81",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 81,
    "tier": 17,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_078"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_081.png",
    "position": {
      "x": 640,
      "y": 3440
    }
  },
  {
    "id": "witch_node_082",
    "name": "Witch Node 82",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 82,
    "tier": 17,
    "branch": "Curses",
    "requires": [
      "witch_node_079"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_082.png",
    "position": {
      "x": 120,
      "y": 4280
    }
  },
  {
    "id": "witch_node_083",
    "name": "Witch Node 83",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 83,
    "tier": 17,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_080"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_083.png",
    "position": {
      "x": 380,
      "y": 3580
    }
  },
  {
    "id": "witch_node_084",
    "name": "Witch Node 84",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 84,
    "tier": 17,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_081"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_084.png",
    "position": {
      "x": 640,
      "y": 3580
    }
  },
  {
    "id": "witch_node_085",
    "name": "Witch Node 85",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 85,
    "tier": 17,
    "branch": "Curses",
    "requires": [
      "witch_node_082"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_085.png",
    "position": {
      "x": 120,
      "y": 4420
    }
  },
  {
    "id": "witch_node_086",
    "name": "Witch Node 86",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 86,
    "tier": 18,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_083"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_086.png",
    "position": {
      "x": 380,
      "y": 3720
    }
  },
  {
    "id": "witch_node_087",
    "name": "Witch Node 87",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 87,
    "tier": 18,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_084"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_087.png",
    "position": {
      "x": 640,
      "y": 3720
    }
  },
  {
    "id": "witch_node_088",
    "name": "Witch Node 88",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 88,
    "tier": 18,
    "branch": "Curses",
    "requires": [
      "witch_node_085"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_088.png",
    "position": {
      "x": 120,
      "y": 4560
    }
  },
  {
    "id": "witch_node_089",
    "name": "Witch Node 89",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 89,
    "tier": 18,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_086"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_089.png",
    "position": {
      "x": 380,
      "y": 3860
    }
  },
  {
    "id": "witch_node_090",
    "name": "Witch Node 90",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 90,
    "tier": 18,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_087"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_090.png",
    "position": {
      "x": 640,
      "y": 3860
    }
  },
  {
    "id": "witch_node_091",
    "name": "Witch Node 91",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 91,
    "tier": 19,
    "branch": "Curses",
    "requires": [
      "witch_node_088"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_091.png",
    "position": {
      "x": 120,
      "y": 4700
    }
  },
  {
    "id": "witch_node_092",
    "name": "Witch Node 92",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 92,
    "tier": 19,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_089"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_092.png",
    "position": {
      "x": 380,
      "y": 4000
    }
  },
  {
    "id": "witch_node_093",
    "name": "Witch Node 93",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 93,
    "tier": 19,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_090"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_093.png",
    "position": {
      "x": 640,
      "y": 4000
    }
  },
  {
    "id": "witch_node_094",
    "name": "Witch Node 94",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 94,
    "tier": 19,
    "branch": "Curses",
    "requires": [
      "witch_node_091"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_094.png",
    "position": {
      "x": 120,
      "y": 4840
    }
  },
  {
    "id": "witch_node_095",
    "name": "Witch Node 95",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 95,
    "tier": 19,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_092"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_095.png",
    "position": {
      "x": 380,
      "y": 4140
    }
  },
  {
    "id": "witch_node_096",
    "name": "Witch Node 96",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 96,
    "tier": 20,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_093"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_096.png",
    "position": {
      "x": 640,
      "y": 4140
    }
  },
  {
    "id": "witch_node_097",
    "name": "Witch Node 97",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 97,
    "tier": 20,
    "branch": "Curses",
    "requires": [
      "witch_node_094"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_097.png",
    "position": {
      "x": 120,
      "y": 4980
    }
  },
  {
    "id": "witch_node_098",
    "name": "Witch Node 98",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 98,
    "tier": 20,
    "branch": "Curses Mastery",
    "requires": [
      "witch_node_095"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_098.png",
    "position": {
      "x": 380,
      "y": 4280
    }
  },
  {
    "id": "witch_node_099",
    "name": "Witch Node 99",
    "description": "Placeholder node for Witch. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 99,
    "tier": 20,
    "branch": "Curses Elite",
    "requires": [
      "witch_node_096"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/witch/witch_node_099.png",
    "position": {
      "x": 640,
      "y": 4280
    }
  }
] as SkillNodeTemplate[]
