import type { SkillNodeTemplate } from "../../models/skillNode"

// Baby Dragon skill tree definition.
// Authoring guide: edit names/descriptions/costs/prereqs/positions/images here.
// - id: stable unique id (do not rename once referenced)
// - effect: connects to existing ability/stat systems
// - requires: prerequisite node ids
// - position: {x,y} layout coordinates for the skill tree canvas
// - implementationStatus: "implemented" | "placeholder" (placeholders cannot be learned)
export const babyDragonTree: SkillNodeTemplate[] = [
  {
    "id": "dragon_breath",
    "name": "Dragon Breath",
    "description": "A growing inferno. Higher ranks deal more damage.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 1,
    "tier": 1,
    "branch": "Draconic",
    "effect": {
      "type": "ability",
      "abilityId": "dragon_breath",
      "rankedAbilityIds": [
        "dragon_breath",
        "dragon_breath_ii",
        "dragon_breath_ii"
      ]
    },
    "effectDescription": "Grants ability: dragon_breath / dragon_breath_ii / dragon_breath_ii",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/baby_dragon/dragon_breath.png",
    "position": {
      "x": 120,
      "y": 220
    }
  },
  {
    "id": "talons",
    "name": "Claw",
    "description": "A swift raking attack that may pierce defense. Learned at level 1.",
    "cost": 0,
    "maxRank": 1,
    "minLevel": 1,
    "tier": 0,
    "branch": "Draconic",
    "effect": {
      "type": "ability",
      "abilityId": "claw"
    },
    "effectDescription": "Grants ability: claw",
    "category": "starter",
    "implementationStatus": "implemented",
    "imagePath": "/skills/baby_dragon/talons.png",
    "position": {
      "x": 120,
      "y": 80
    }
  },
  {
    "id": "dragon_growth",
    "name": "Ancient Growth",
    "description": "Increases attack. Scaling improves each rank.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 2,
    "tier": 2,
    "branch": "Growth",
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 4,
      "perRank": 3
    },
    "effectDescription": "ATTACK +4 (+3/rank)",
    "category": "passive",
    "implementationStatus": "implemented",
    "imagePath": "/skills/baby_dragon/dragon_growth.png",
    "position": {
      "x": 380,
      "y": 360
    }
  },
  {
    "id": "tail_sweep",
    "name": "Tail Sweep",
    "description": "A heavy sweeping strike.",
    "cost": 2,
    "maxRank": 1,
    "minLevel": 4,
    "tier": 3,
    "branch": "Draconic",
    "requires": [
      "dragon_breath"
    ],
    "effect": {
      "type": "ability",
      "abilityId": "tail_sweep"
    },
    "effectDescription": "Grants ability: tail_sweep",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/baby_dragon/tail_sweep.png",
    "position": {
      "x": 120,
      "y": 500
    }
  },
  {
    "id": "baby_dragon_evolution_25",
    "name": "Baby Dragon Evolution 25",
    "description": "Placeholder evolution milestone for Baby Dragon at level 25. Define class evolution details here.",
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
    "imagePath": "/skills/baby_dragon/baby_dragon_evolution_25.png",
    "position": {
      "x": 1160,
      "y": 500
    },
    "evolution": {
      "label": "Evolution 25"
    }
  },
  {
    "id": "baby_dragon_evolution_50",
    "name": "Baby Dragon Evolution 50",
    "description": "Placeholder evolution milestone for Baby Dragon at level 50. Define class evolution details here.",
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
    "imagePath": "/skills/baby_dragon/baby_dragon_evolution_50.png",
    "position": {
      "x": 1160,
      "y": 920
    },
    "evolution": {
      "label": "Evolution 50"
    }
  },
  {
    "id": "baby_dragon_evolution_75",
    "name": "Baby Dragon Evolution 75",
    "description": "Placeholder evolution milestone for Baby Dragon at level 75. Define class evolution details here.",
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
    "imagePath": "/skills/baby_dragon/baby_dragon_evolution_75.png",
    "position": {
      "x": 1160,
      "y": 1340
    },
    "evolution": {
      "label": "Evolution 75"
    }
  },
  {
    "id": "baby_dragon_evolution_99",
    "name": "Baby Dragon Evolution 99",
    "description": "Placeholder evolution milestone for Baby Dragon at level 99. Define class evolution details here.",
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
    "imagePath": "/skills/baby_dragon/baby_dragon_evolution_99.png",
    "position": {
      "x": 1160,
      "y": 1760
    },
    "evolution": {
      "label": "Evolution 99"
    }
  },
  {
    "id": "baby_dragon_node_009",
    "name": "Baby Dragon Node 9",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 9,
    "tier": 2,
    "branch": "Draconic",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_009.png",
    "position": {
      "x": 120,
      "y": 640
    }
  },
  {
    "id": "baby_dragon_node_010",
    "name": "Baby Dragon Node 10",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 10,
    "tier": 2,
    "branch": "Growth",
    "requires": [
      "dragon_growth"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_010.png",
    "position": {
      "x": 380,
      "y": 360
    }
  },
  {
    "id": "baby_dragon_node_011",
    "name": "Baby Dragon Node 11",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 11,
    "tier": 3,
    "branch": "Draconic Mastery",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_011.png",
    "position": {
      "x": 640,
      "y": 220
    }
  },
  {
    "id": "baby_dragon_node_012",
    "name": "Baby Dragon Node 12",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 12,
    "tier": 3,
    "branch": "Growth Elite",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_012.png",
    "position": {
      "x": 900,
      "y": 220
    }
  },
  {
    "id": "baby_dragon_node_013",
    "name": "Baby Dragon Node 13",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 13,
    "tier": 3,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_009"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_013.png",
    "position": {
      "x": 120,
      "y": 780
    }
  },
  {
    "id": "baby_dragon_node_014",
    "name": "Baby Dragon Node 14",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 14,
    "tier": 3,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_010"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_014.png",
    "position": {
      "x": 380,
      "y": 500
    }
  },
  {
    "id": "baby_dragon_node_015",
    "name": "Baby Dragon Node 15",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 15,
    "tier": 3,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_011"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_015.png",
    "position": {
      "x": 640,
      "y": 360
    }
  },
  {
    "id": "baby_dragon_node_016",
    "name": "Baby Dragon Node 16",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 16,
    "tier": 4,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_012"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_016.png",
    "position": {
      "x": 900,
      "y": 360
    }
  },
  {
    "id": "baby_dragon_node_017",
    "name": "Baby Dragon Node 17",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 17,
    "tier": 4,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_013"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_017.png",
    "position": {
      "x": 120,
      "y": 920
    }
  },
  {
    "id": "baby_dragon_node_018",
    "name": "Baby Dragon Node 18",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 18,
    "tier": 4,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_014"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_018.png",
    "position": {
      "x": 380,
      "y": 640
    }
  },
  {
    "id": "baby_dragon_node_019",
    "name": "Baby Dragon Node 19",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 19,
    "tier": 4,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_015"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_019.png",
    "position": {
      "x": 640,
      "y": 500
    }
  },
  {
    "id": "baby_dragon_node_020",
    "name": "Baby Dragon Node 20",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 20,
    "tier": 4,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_016"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_020.png",
    "position": {
      "x": 900,
      "y": 500
    }
  },
  {
    "id": "baby_dragon_node_021",
    "name": "Baby Dragon Node 21",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 21,
    "tier": 5,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_017"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_021.png",
    "position": {
      "x": 120,
      "y": 1060
    }
  },
  {
    "id": "baby_dragon_node_022",
    "name": "Baby Dragon Node 22",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 22,
    "tier": 5,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_018"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_022.png",
    "position": {
      "x": 380,
      "y": 780
    }
  },
  {
    "id": "baby_dragon_node_023",
    "name": "Baby Dragon Node 23",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 23,
    "tier": 5,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_019"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_023.png",
    "position": {
      "x": 640,
      "y": 640
    }
  },
  {
    "id": "baby_dragon_node_024",
    "name": "Baby Dragon Node 24",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 24,
    "tier": 5,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_020"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_024.png",
    "position": {
      "x": 900,
      "y": 640
    }
  },
  {
    "id": "baby_dragon_node_025",
    "name": "Baby Dragon Node 25",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 25,
    "tier": 5,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_021"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_025.png",
    "position": {
      "x": 120,
      "y": 1200
    }
  },
  {
    "id": "baby_dragon_node_026",
    "name": "Baby Dragon Node 26",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 26,
    "tier": 6,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_022"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_026.png",
    "position": {
      "x": 380,
      "y": 920
    }
  },
  {
    "id": "baby_dragon_node_027",
    "name": "Baby Dragon Node 27",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_023"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_027.png",
    "position": {
      "x": 640,
      "y": 780
    }
  },
  {
    "id": "baby_dragon_node_028",
    "name": "Baby Dragon Node 28",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_024"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_028.png",
    "position": {
      "x": 900,
      "y": 780
    }
  },
  {
    "id": "baby_dragon_node_029",
    "name": "Baby Dragon Node 29",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 29,
    "tier": 6,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_025"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_029.png",
    "position": {
      "x": 120,
      "y": 1340
    }
  },
  {
    "id": "baby_dragon_node_030",
    "name": "Baby Dragon Node 30",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 30,
    "tier": 6,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_026"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_030.png",
    "position": {
      "x": 380,
      "y": 1060
    }
  },
  {
    "id": "baby_dragon_node_031",
    "name": "Baby Dragon Node 31",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 31,
    "tier": 7,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_027"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_031.png",
    "position": {
      "x": 640,
      "y": 920
    }
  },
  {
    "id": "baby_dragon_node_032",
    "name": "Baby Dragon Node 32",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 32,
    "tier": 7,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_028"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_032.png",
    "position": {
      "x": 900,
      "y": 920
    }
  },
  {
    "id": "baby_dragon_node_033",
    "name": "Baby Dragon Node 33",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 33,
    "tier": 7,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_029"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_033.png",
    "position": {
      "x": 120,
      "y": 1480
    }
  },
  {
    "id": "baby_dragon_node_034",
    "name": "Baby Dragon Node 34",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 34,
    "tier": 7,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_030"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_034.png",
    "position": {
      "x": 380,
      "y": 1200
    }
  },
  {
    "id": "baby_dragon_node_035",
    "name": "Baby Dragon Node 35",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 35,
    "tier": 7,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_031"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_035.png",
    "position": {
      "x": 640,
      "y": 1060
    }
  },
  {
    "id": "baby_dragon_node_036",
    "name": "Baby Dragon Node 36",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 36,
    "tier": 8,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_032"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_036.png",
    "position": {
      "x": 900,
      "y": 1060
    }
  },
  {
    "id": "baby_dragon_node_037",
    "name": "Baby Dragon Node 37",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 37,
    "tier": 8,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_033"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_037.png",
    "position": {
      "x": 120,
      "y": 1620
    }
  },
  {
    "id": "baby_dragon_node_038",
    "name": "Baby Dragon Node 38",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 38,
    "tier": 8,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_034"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_038.png",
    "position": {
      "x": 380,
      "y": 1340
    }
  },
  {
    "id": "baby_dragon_node_039",
    "name": "Baby Dragon Node 39",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 39,
    "tier": 8,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_035"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_039.png",
    "position": {
      "x": 640,
      "y": 1200
    }
  },
  {
    "id": "baby_dragon_node_040",
    "name": "Baby Dragon Node 40",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 40,
    "tier": 8,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_036"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_040.png",
    "position": {
      "x": 900,
      "y": 1200
    }
  },
  {
    "id": "baby_dragon_node_041",
    "name": "Baby Dragon Node 41",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 41,
    "tier": 9,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_037"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_041.png",
    "position": {
      "x": 120,
      "y": 1760
    }
  },
  {
    "id": "baby_dragon_node_042",
    "name": "Baby Dragon Node 42",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 42,
    "tier": 9,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_038"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_042.png",
    "position": {
      "x": 380,
      "y": 1480
    }
  },
  {
    "id": "baby_dragon_node_043",
    "name": "Baby Dragon Node 43",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 43,
    "tier": 9,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_039"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_043.png",
    "position": {
      "x": 640,
      "y": 1340
    }
  },
  {
    "id": "baby_dragon_node_044",
    "name": "Baby Dragon Node 44",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 44,
    "tier": 9,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_040"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_044.png",
    "position": {
      "x": 900,
      "y": 1340
    }
  },
  {
    "id": "baby_dragon_node_045",
    "name": "Baby Dragon Node 45",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 45,
    "tier": 9,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_041"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_045.png",
    "position": {
      "x": 120,
      "y": 1900
    }
  },
  {
    "id": "baby_dragon_node_046",
    "name": "Baby Dragon Node 46",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 46,
    "tier": 10,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_042"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_046.png",
    "position": {
      "x": 380,
      "y": 1620
    }
  },
  {
    "id": "baby_dragon_node_047",
    "name": "Baby Dragon Node 47",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 47,
    "tier": 10,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_043"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_047.png",
    "position": {
      "x": 640,
      "y": 1480
    }
  },
  {
    "id": "baby_dragon_node_048",
    "name": "Baby Dragon Node 48",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 48,
    "tier": 10,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_044"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_048.png",
    "position": {
      "x": 900,
      "y": 1480
    }
  },
  {
    "id": "baby_dragon_node_049",
    "name": "Baby Dragon Node 49",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 49,
    "tier": 10,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_045"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_049.png",
    "position": {
      "x": 120,
      "y": 2040
    }
  },
  {
    "id": "baby_dragon_node_050",
    "name": "Baby Dragon Node 50",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 50,
    "tier": 10,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_046"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_050.png",
    "position": {
      "x": 380,
      "y": 1760
    }
  },
  {
    "id": "baby_dragon_node_051",
    "name": "Baby Dragon Node 51",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 51,
    "tier": 11,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_047"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_051.png",
    "position": {
      "x": 640,
      "y": 1620
    }
  },
  {
    "id": "baby_dragon_node_052",
    "name": "Baby Dragon Node 52",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 52,
    "tier": 11,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_048"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_052.png",
    "position": {
      "x": 900,
      "y": 1620
    }
  },
  {
    "id": "baby_dragon_node_053",
    "name": "Baby Dragon Node 53",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 53,
    "tier": 11,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_049"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_053.png",
    "position": {
      "x": 120,
      "y": 2180
    }
  },
  {
    "id": "baby_dragon_node_054",
    "name": "Baby Dragon Node 54",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_050"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_054.png",
    "position": {
      "x": 380,
      "y": 1900
    }
  },
  {
    "id": "baby_dragon_node_055",
    "name": "Baby Dragon Node 55",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_051"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_055.png",
    "position": {
      "x": 640,
      "y": 1760
    }
  },
  {
    "id": "baby_dragon_node_056",
    "name": "Baby Dragon Node 56",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 56,
    "tier": 12,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_052"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_056.png",
    "position": {
      "x": 900,
      "y": 1760
    }
  },
  {
    "id": "baby_dragon_node_057",
    "name": "Baby Dragon Node 57",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 57,
    "tier": 12,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_053"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_057.png",
    "position": {
      "x": 120,
      "y": 2320
    }
  },
  {
    "id": "baby_dragon_node_058",
    "name": "Baby Dragon Node 58",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 58,
    "tier": 12,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_054"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_058.png",
    "position": {
      "x": 380,
      "y": 2040
    }
  },
  {
    "id": "baby_dragon_node_059",
    "name": "Baby Dragon Node 59",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_055"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_059.png",
    "position": {
      "x": 640,
      "y": 1900
    }
  },
  {
    "id": "baby_dragon_node_060",
    "name": "Baby Dragon Node 60",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_056"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_060.png",
    "position": {
      "x": 900,
      "y": 1900
    }
  },
  {
    "id": "baby_dragon_node_061",
    "name": "Baby Dragon Node 61",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 61,
    "tier": 13,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_057"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_061.png",
    "position": {
      "x": 120,
      "y": 2460
    }
  },
  {
    "id": "baby_dragon_node_062",
    "name": "Baby Dragon Node 62",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 62,
    "tier": 13,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_058"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_062.png",
    "position": {
      "x": 380,
      "y": 2180
    }
  },
  {
    "id": "baby_dragon_node_063",
    "name": "Baby Dragon Node 63",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 63,
    "tier": 13,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_059"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_063.png",
    "position": {
      "x": 640,
      "y": 2040
    }
  },
  {
    "id": "baby_dragon_node_064",
    "name": "Baby Dragon Node 64",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 64,
    "tier": 13,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_060"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_064.png",
    "position": {
      "x": 900,
      "y": 2040
    }
  },
  {
    "id": "baby_dragon_node_065",
    "name": "Baby Dragon Node 65",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 65,
    "tier": 13,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_061"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_065.png",
    "position": {
      "x": 120,
      "y": 2600
    }
  },
  {
    "id": "baby_dragon_node_066",
    "name": "Baby Dragon Node 66",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 66,
    "tier": 14,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_062"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_066.png",
    "position": {
      "x": 380,
      "y": 2320
    }
  },
  {
    "id": "baby_dragon_node_067",
    "name": "Baby Dragon Node 67",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 67,
    "tier": 14,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_063"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_067.png",
    "position": {
      "x": 640,
      "y": 2180
    }
  },
  {
    "id": "baby_dragon_node_068",
    "name": "Baby Dragon Node 68",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 68,
    "tier": 14,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_064"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_068.png",
    "position": {
      "x": 900,
      "y": 2180
    }
  },
  {
    "id": "baby_dragon_node_069",
    "name": "Baby Dragon Node 69",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 69,
    "tier": 14,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_065"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_069.png",
    "position": {
      "x": 120,
      "y": 2740
    }
  },
  {
    "id": "baby_dragon_node_070",
    "name": "Baby Dragon Node 70",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 70,
    "tier": 14,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_066"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_070.png",
    "position": {
      "x": 380,
      "y": 2460
    }
  },
  {
    "id": "baby_dragon_node_071",
    "name": "Baby Dragon Node 71",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 71,
    "tier": 15,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_067"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_071.png",
    "position": {
      "x": 640,
      "y": 2320
    }
  },
  {
    "id": "baby_dragon_node_072",
    "name": "Baby Dragon Node 72",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 72,
    "tier": 15,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_068"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_072.png",
    "position": {
      "x": 900,
      "y": 2320
    }
  },
  {
    "id": "baby_dragon_node_073",
    "name": "Baby Dragon Node 73",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 73,
    "tier": 15,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_069"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_073.png",
    "position": {
      "x": 120,
      "y": 2880
    }
  },
  {
    "id": "baby_dragon_node_074",
    "name": "Baby Dragon Node 74",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 74,
    "tier": 15,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_070"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_074.png",
    "position": {
      "x": 380,
      "y": 2600
    }
  },
  {
    "id": "baby_dragon_node_075",
    "name": "Baby Dragon Node 75",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 75,
    "tier": 15,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_071"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_075.png",
    "position": {
      "x": 640,
      "y": 2460
    }
  },
  {
    "id": "baby_dragon_node_076",
    "name": "Baby Dragon Node 76",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 76,
    "tier": 16,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_072"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_076.png",
    "position": {
      "x": 900,
      "y": 2460
    }
  },
  {
    "id": "baby_dragon_node_077",
    "name": "Baby Dragon Node 77",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 77,
    "tier": 16,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_073"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_077.png",
    "position": {
      "x": 120,
      "y": 3020
    }
  },
  {
    "id": "baby_dragon_node_078",
    "name": "Baby Dragon Node 78",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 78,
    "tier": 16,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_074"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_078.png",
    "position": {
      "x": 380,
      "y": 2740
    }
  },
  {
    "id": "baby_dragon_node_079",
    "name": "Baby Dragon Node 79",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 79,
    "tier": 16,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_075"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_079.png",
    "position": {
      "x": 640,
      "y": 2600
    }
  },
  {
    "id": "baby_dragon_node_080",
    "name": "Baby Dragon Node 80",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 80,
    "tier": 16,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_076"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_080.png",
    "position": {
      "x": 900,
      "y": 2600
    }
  },
  {
    "id": "baby_dragon_node_081",
    "name": "Baby Dragon Node 81",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 81,
    "tier": 17,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_077"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_081.png",
    "position": {
      "x": 120,
      "y": 3160
    }
  },
  {
    "id": "baby_dragon_node_082",
    "name": "Baby Dragon Node 82",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 82,
    "tier": 17,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_078"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_082.png",
    "position": {
      "x": 380,
      "y": 2880
    }
  },
  {
    "id": "baby_dragon_node_083",
    "name": "Baby Dragon Node 83",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 83,
    "tier": 17,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_079"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_083.png",
    "position": {
      "x": 640,
      "y": 2740
    }
  },
  {
    "id": "baby_dragon_node_084",
    "name": "Baby Dragon Node 84",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 84,
    "tier": 17,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_080"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_084.png",
    "position": {
      "x": 900,
      "y": 2740
    }
  },
  {
    "id": "baby_dragon_node_085",
    "name": "Baby Dragon Node 85",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 85,
    "tier": 17,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_081"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_085.png",
    "position": {
      "x": 120,
      "y": 3300
    }
  },
  {
    "id": "baby_dragon_node_086",
    "name": "Baby Dragon Node 86",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 86,
    "tier": 18,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_082"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_086.png",
    "position": {
      "x": 380,
      "y": 3020
    }
  },
  {
    "id": "baby_dragon_node_087",
    "name": "Baby Dragon Node 87",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 87,
    "tier": 18,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_083"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_087.png",
    "position": {
      "x": 640,
      "y": 2880
    }
  },
  {
    "id": "baby_dragon_node_088",
    "name": "Baby Dragon Node 88",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 88,
    "tier": 18,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_084"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_088.png",
    "position": {
      "x": 900,
      "y": 2880
    }
  },
  {
    "id": "baby_dragon_node_089",
    "name": "Baby Dragon Node 89",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 89,
    "tier": 18,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_085"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_089.png",
    "position": {
      "x": 120,
      "y": 3440
    }
  },
  {
    "id": "baby_dragon_node_090",
    "name": "Baby Dragon Node 90",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 90,
    "tier": 18,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_086"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_090.png",
    "position": {
      "x": 380,
      "y": 3160
    }
  },
  {
    "id": "baby_dragon_node_091",
    "name": "Baby Dragon Node 91",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 91,
    "tier": 19,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_087"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_091.png",
    "position": {
      "x": 640,
      "y": 3020
    }
  },
  {
    "id": "baby_dragon_node_092",
    "name": "Baby Dragon Node 92",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 92,
    "tier": 19,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_088"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_092.png",
    "position": {
      "x": 900,
      "y": 3020
    }
  },
  {
    "id": "baby_dragon_node_093",
    "name": "Baby Dragon Node 93",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 93,
    "tier": 19,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_089"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_093.png",
    "position": {
      "x": 120,
      "y": 3580
    }
  },
  {
    "id": "baby_dragon_node_094",
    "name": "Baby Dragon Node 94",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 94,
    "tier": 19,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_090"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_094.png",
    "position": {
      "x": 380,
      "y": 3300
    }
  },
  {
    "id": "baby_dragon_node_095",
    "name": "Baby Dragon Node 95",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 95,
    "tier": 19,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_091"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_095.png",
    "position": {
      "x": 640,
      "y": 3160
    }
  },
  {
    "id": "baby_dragon_node_096",
    "name": "Baby Dragon Node 96",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 96,
    "tier": 20,
    "branch": "Growth Elite",
    "requires": [
      "baby_dragon_node_092"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_096.png",
    "position": {
      "x": 900,
      "y": 3160
    }
  },
  {
    "id": "baby_dragon_node_097",
    "name": "Baby Dragon Node 97",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 97,
    "tier": 20,
    "branch": "Draconic",
    "requires": [
      "baby_dragon_node_093"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_097.png",
    "position": {
      "x": 120,
      "y": 3720
    }
  },
  {
    "id": "baby_dragon_node_098",
    "name": "Baby Dragon Node 98",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 98,
    "tier": 20,
    "branch": "Growth",
    "requires": [
      "baby_dragon_node_094"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_098.png",
    "position": {
      "x": 380,
      "y": 3440
    }
  },
  {
    "id": "baby_dragon_node_099",
    "name": "Baby Dragon Node 99",
    "description": "Placeholder node for Baby Dragon. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 99,
    "tier": 20,
    "branch": "Draconic Mastery",
    "requires": [
      "baby_dragon_node_095"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/baby_dragon/baby_dragon_node_099.png",
    "position": {
      "x": 640,
      "y": 3300
    }
  }
] as SkillNodeTemplate[]
