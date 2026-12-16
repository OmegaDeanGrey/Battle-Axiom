import type { SkillNodeTemplate } from "../../models/skillNode"

// Priest skill tree definition.
// Authoring guide: edit names/descriptions/costs/prereqs/positions/images here.
// - id: stable unique id (do not rename once referenced)
// - effect: connects to existing ability/stat systems
// - requires: prerequisite node ids
// - position: {x,y} layout coordinates for the skill tree canvas
// - implementationStatus: "implemented" | "placeholder" (placeholders cannot be learned)
export const priestTree: SkillNodeTemplate[] = [
  {
    "id": "heal",
    "name": "Heal",
    "description": "Restores an ally's HP (Hi-Potion potency). Learned at level 1.",
    "cost": 0,
    "maxRank": 1,
    "minLevel": 1,
    "tier": 0,
    "branch": "Grace",
    "effect": {
      "type": "ability",
      "abilityId": "heal"
    },
    "effectDescription": "Grants ability: heal",
    "category": "starter",
    "implementationStatus": "implemented",
    "imagePath": "/skills/priest/heal.png",
    "position": {
      "x": 120,
      "y": 80
    }
  },
  {
    "id": "holy_light",
    "name": "Holy Light",
    "description": "Restores an ally's HP. Higher ranks restore more.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 2,
    "tier": 1,
    "branch": "Grace",
    "requires": [
      "heal"
    ],
    "effect": {
      "type": "ability",
      "abilityId": "holy_light",
      "rankedAbilityIds": [
        "holy_light",
        "holy_light_ii",
        "holy_light_ii"
      ]
    },
    "effectDescription": "Grants ability: holy_light / holy_light_ii / holy_light_ii",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/priest/holy_light.png",
    "position": {
      "x": 120,
      "y": 220
    }
  },
  {
    "id": "smite",
    "name": "Smite",
    "description": "Strikes an enemy with divine force.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 2,
    "tier": 2,
    "branch": "Judgment",
    "requires": [
      "holy_light"
    ],
    "effect": {
      "type": "ability",
      "abilityId": "smite"
    },
    "effectDescription": "Grants ability: smite",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/priest/smite.png",
    "position": {
      "x": 380,
      "y": 360
    }
  },
  {
    "id": "priest_resolve",
    "name": "Resolved Faith",
    "description": "Increases maximum HP. Scaling improves each rank.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 2,
    "tier": 2,
    "branch": "Grace",
    "effect": {
      "type": "stat",
      "stat": "maxHp",
      "value": 8,
      "perRank": 4
    },
    "effectDescription": "MAXHP +8 (+4/rank)",
    "category": "passive",
    "implementationStatus": "implemented",
    "imagePath": "/skills/priest/priest_resolve.png",
    "position": {
      "x": 120,
      "y": 360
    }
  },
  {
    "id": "priest_aegis",
    "name": "Sacred Aegis",
    "description": "Increases defense. Scaling improves each rank.",
    "cost": 2,
    "maxRank": 2,
    "minLevel": 4,
    "tier": 3,
    "branch": "Grace",
    "requires": [
      "priest_resolve"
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
    "imagePath": "/skills/priest/priest_aegis.png",
    "position": {
      "x": 120,
      "y": 500
    }
  },
  {
    "id": "priest_evolution_25",
    "name": "Priest Evolution 25",
    "description": "Placeholder evolution milestone for Priest at level 25. Define class evolution details here.",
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
    "imagePath": "/skills/priest/priest_evolution_25.png",
    "position": {
      "x": 1160,
      "y": 500
    },
    "evolution": {
      "label": "Evolution 25"
    }
  },
  {
    "id": "priest_evolution_50",
    "name": "Priest Evolution 50",
    "description": "Placeholder evolution milestone for Priest at level 50. Define class evolution details here.",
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
    "imagePath": "/skills/priest/priest_evolution_50.png",
    "position": {
      "x": 1160,
      "y": 920
    },
    "evolution": {
      "label": "Evolution 50"
    }
  },
  {
    "id": "priest_evolution_75",
    "name": "Priest Evolution 75",
    "description": "Placeholder evolution milestone for Priest at level 75. Define class evolution details here.",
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
    "imagePath": "/skills/priest/priest_evolution_75.png",
    "position": {
      "x": 1160,
      "y": 1340
    },
    "evolution": {
      "label": "Evolution 75"
    }
  },
  {
    "id": "priest_evolution_99",
    "name": "Priest Evolution 99",
    "description": "Placeholder evolution milestone for Priest at level 99. Define class evolution details here.",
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
    "imagePath": "/skills/priest/priest_evolution_99.png",
    "position": {
      "x": 1160,
      "y": 1760
    },
    "evolution": {
      "label": "Evolution 99"
    }
  },
  {
    "id": "priest_node_010",
    "name": "Priest Node 10",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 10,
    "tier": 2,
    "branch": "Grace",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_010.png",
    "position": {
      "x": 120,
      "y": 780
    }
  },
  {
    "id": "priest_node_011",
    "name": "Priest Node 11",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 11,
    "tier": 3,
    "branch": "Judgment",
    "requires": [
      "smite"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_011.png",
    "position": {
      "x": 380,
      "y": 360
    }
  },
  {
    "id": "priest_node_012",
    "name": "Priest Node 12",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 12,
    "tier": 3,
    "branch": "Grace Mastery",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_012.png",
    "position": {
      "x": 640,
      "y": 220
    }
  },
  {
    "id": "priest_node_013",
    "name": "Priest Node 13",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 13,
    "tier": 3,
    "branch": "Judgment Elite",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_013.png",
    "position": {
      "x": 900,
      "y": 220
    }
  },
  {
    "id": "priest_node_014",
    "name": "Priest Node 14",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 14,
    "tier": 3,
    "branch": "Grace",
    "requires": [
      "priest_node_010"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_014.png",
    "position": {
      "x": 120,
      "y": 920
    }
  },
  {
    "id": "priest_node_015",
    "name": "Priest Node 15",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 15,
    "tier": 3,
    "branch": "Judgment",
    "requires": [
      "priest_node_011"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_015.png",
    "position": {
      "x": 380,
      "y": 500
    }
  },
  {
    "id": "priest_node_016",
    "name": "Priest Node 16",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 16,
    "tier": 4,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_012"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_016.png",
    "position": {
      "x": 640,
      "y": 360
    }
  },
  {
    "id": "priest_node_017",
    "name": "Priest Node 17",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 17,
    "tier": 4,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_013"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_017.png",
    "position": {
      "x": 900,
      "y": 360
    }
  },
  {
    "id": "priest_node_018",
    "name": "Priest Node 18",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 18,
    "tier": 4,
    "branch": "Grace",
    "requires": [
      "priest_node_014"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_018.png",
    "position": {
      "x": 120,
      "y": 1060
    }
  },
  {
    "id": "priest_node_019",
    "name": "Priest Node 19",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 19,
    "tier": 4,
    "branch": "Judgment",
    "requires": [
      "priest_node_015"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_019.png",
    "position": {
      "x": 380,
      "y": 640
    }
  },
  {
    "id": "priest_node_020",
    "name": "Priest Node 20",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 20,
    "tier": 4,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_016"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_020.png",
    "position": {
      "x": 640,
      "y": 500
    }
  },
  {
    "id": "priest_node_021",
    "name": "Priest Node 21",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 21,
    "tier": 5,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_017"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_021.png",
    "position": {
      "x": 900,
      "y": 500
    }
  },
  {
    "id": "priest_node_022",
    "name": "Priest Node 22",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 22,
    "tier": 5,
    "branch": "Grace",
    "requires": [
      "priest_node_018"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_022.png",
    "position": {
      "x": 120,
      "y": 1200
    }
  },
  {
    "id": "priest_node_023",
    "name": "Priest Node 23",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 23,
    "tier": 5,
    "branch": "Judgment",
    "requires": [
      "priest_node_019"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_023.png",
    "position": {
      "x": 380,
      "y": 780
    }
  },
  {
    "id": "priest_node_024",
    "name": "Priest Node 24",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 24,
    "tier": 5,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_020"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_024.png",
    "position": {
      "x": 640,
      "y": 640
    }
  },
  {
    "id": "priest_node_025",
    "name": "Priest Node 25",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 25,
    "tier": 5,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_021"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_025.png",
    "position": {
      "x": 900,
      "y": 640
    }
  },
  {
    "id": "priest_node_026",
    "name": "Priest Node 26",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 26,
    "tier": 6,
    "branch": "Grace",
    "requires": [
      "priest_node_022"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_026.png",
    "position": {
      "x": 120,
      "y": 1340
    }
  },
  {
    "id": "priest_node_027",
    "name": "Priest Node 27",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Judgment",
    "requires": [
      "priest_node_023"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_027.png",
    "position": {
      "x": 380,
      "y": 920
    }
  },
  {
    "id": "priest_node_028",
    "name": "Priest Node 28",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_024"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_028.png",
    "position": {
      "x": 640,
      "y": 780
    }
  },
  {
    "id": "priest_node_029",
    "name": "Priest Node 29",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 29,
    "tier": 6,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_025"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_029.png",
    "position": {
      "x": 900,
      "y": 780
    }
  },
  {
    "id": "priest_node_030",
    "name": "Priest Node 30",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 30,
    "tier": 6,
    "branch": "Grace",
    "requires": [
      "priest_node_026"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_030.png",
    "position": {
      "x": 120,
      "y": 1480
    }
  },
  {
    "id": "priest_node_031",
    "name": "Priest Node 31",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 31,
    "tier": 7,
    "branch": "Judgment",
    "requires": [
      "priest_node_027"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_031.png",
    "position": {
      "x": 380,
      "y": 1060
    }
  },
  {
    "id": "priest_node_032",
    "name": "Priest Node 32",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 32,
    "tier": 7,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_028"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_032.png",
    "position": {
      "x": 640,
      "y": 920
    }
  },
  {
    "id": "priest_node_033",
    "name": "Priest Node 33",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 33,
    "tier": 7,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_029"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_033.png",
    "position": {
      "x": 900,
      "y": 920
    }
  },
  {
    "id": "priest_node_034",
    "name": "Priest Node 34",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 34,
    "tier": 7,
    "branch": "Grace",
    "requires": [
      "priest_node_030"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_034.png",
    "position": {
      "x": 120,
      "y": 1620
    }
  },
  {
    "id": "priest_node_035",
    "name": "Priest Node 35",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 35,
    "tier": 7,
    "branch": "Judgment",
    "requires": [
      "priest_node_031"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_035.png",
    "position": {
      "x": 380,
      "y": 1200
    }
  },
  {
    "id": "priest_node_036",
    "name": "Priest Node 36",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 36,
    "tier": 8,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_032"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_036.png",
    "position": {
      "x": 640,
      "y": 1060
    }
  },
  {
    "id": "priest_node_037",
    "name": "Priest Node 37",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 37,
    "tier": 8,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_033"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_037.png",
    "position": {
      "x": 900,
      "y": 1060
    }
  },
  {
    "id": "priest_node_038",
    "name": "Priest Node 38",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 38,
    "tier": 8,
    "branch": "Grace",
    "requires": [
      "priest_node_034"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_038.png",
    "position": {
      "x": 120,
      "y": 1760
    }
  },
  {
    "id": "priest_node_039",
    "name": "Priest Node 39",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 39,
    "tier": 8,
    "branch": "Judgment",
    "requires": [
      "priest_node_035"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_039.png",
    "position": {
      "x": 380,
      "y": 1340
    }
  },
  {
    "id": "priest_node_040",
    "name": "Priest Node 40",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 40,
    "tier": 8,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_036"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_040.png",
    "position": {
      "x": 640,
      "y": 1200
    }
  },
  {
    "id": "priest_node_041",
    "name": "Priest Node 41",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 41,
    "tier": 9,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_037"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_041.png",
    "position": {
      "x": 900,
      "y": 1200
    }
  },
  {
    "id": "priest_node_042",
    "name": "Priest Node 42",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 42,
    "tier": 9,
    "branch": "Grace",
    "requires": [
      "priest_node_038"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_042.png",
    "position": {
      "x": 120,
      "y": 1900
    }
  },
  {
    "id": "priest_node_043",
    "name": "Priest Node 43",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 43,
    "tier": 9,
    "branch": "Judgment",
    "requires": [
      "priest_node_039"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_043.png",
    "position": {
      "x": 380,
      "y": 1480
    }
  },
  {
    "id": "priest_node_044",
    "name": "Priest Node 44",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 44,
    "tier": 9,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_040"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_044.png",
    "position": {
      "x": 640,
      "y": 1340
    }
  },
  {
    "id": "priest_node_045",
    "name": "Priest Node 45",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 45,
    "tier": 9,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_041"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_045.png",
    "position": {
      "x": 900,
      "y": 1340
    }
  },
  {
    "id": "priest_node_046",
    "name": "Priest Node 46",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 46,
    "tier": 10,
    "branch": "Grace",
    "requires": [
      "priest_node_042"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_046.png",
    "position": {
      "x": 120,
      "y": 2040
    }
  },
  {
    "id": "priest_node_047",
    "name": "Priest Node 47",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 47,
    "tier": 10,
    "branch": "Judgment",
    "requires": [
      "priest_node_043"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_047.png",
    "position": {
      "x": 380,
      "y": 1620
    }
  },
  {
    "id": "priest_node_048",
    "name": "Priest Node 48",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 48,
    "tier": 10,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_044"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_048.png",
    "position": {
      "x": 640,
      "y": 1480
    }
  },
  {
    "id": "priest_node_049",
    "name": "Priest Node 49",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 49,
    "tier": 10,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_045"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_049.png",
    "position": {
      "x": 900,
      "y": 1480
    }
  },
  {
    "id": "priest_node_050",
    "name": "Priest Node 50",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 50,
    "tier": 10,
    "branch": "Grace",
    "requires": [
      "priest_node_046"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_050.png",
    "position": {
      "x": 120,
      "y": 2180
    }
  },
  {
    "id": "priest_node_051",
    "name": "Priest Node 51",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 51,
    "tier": 11,
    "branch": "Judgment",
    "requires": [
      "priest_node_047"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_051.png",
    "position": {
      "x": 380,
      "y": 1760
    }
  },
  {
    "id": "priest_node_052",
    "name": "Priest Node 52",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 52,
    "tier": 11,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_048"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_052.png",
    "position": {
      "x": 640,
      "y": 1620
    }
  },
  {
    "id": "priest_node_053",
    "name": "Priest Node 53",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 53,
    "tier": 11,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_049"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_053.png",
    "position": {
      "x": 900,
      "y": 1620
    }
  },
  {
    "id": "priest_node_054",
    "name": "Priest Node 54",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Grace",
    "requires": [
      "priest_node_050"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_054.png",
    "position": {
      "x": 120,
      "y": 2320
    }
  },
  {
    "id": "priest_node_055",
    "name": "Priest Node 55",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Judgment",
    "requires": [
      "priest_node_051"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_055.png",
    "position": {
      "x": 380,
      "y": 1900
    }
  },
  {
    "id": "priest_node_056",
    "name": "Priest Node 56",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 56,
    "tier": 12,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_052"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_056.png",
    "position": {
      "x": 640,
      "y": 1760
    }
  },
  {
    "id": "priest_node_057",
    "name": "Priest Node 57",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 57,
    "tier": 12,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_053"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_057.png",
    "position": {
      "x": 900,
      "y": 1760
    }
  },
  {
    "id": "priest_node_058",
    "name": "Priest Node 58",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 58,
    "tier": 12,
    "branch": "Grace",
    "requires": [
      "priest_node_054"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_058.png",
    "position": {
      "x": 120,
      "y": 2460
    }
  },
  {
    "id": "priest_node_059",
    "name": "Priest Node 59",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Judgment",
    "requires": [
      "priest_node_055"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_059.png",
    "position": {
      "x": 380,
      "y": 2040
    }
  },
  {
    "id": "priest_node_060",
    "name": "Priest Node 60",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_056"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_060.png",
    "position": {
      "x": 640,
      "y": 1900
    }
  },
  {
    "id": "priest_node_061",
    "name": "Priest Node 61",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 61,
    "tier": 13,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_057"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_061.png",
    "position": {
      "x": 900,
      "y": 1900
    }
  },
  {
    "id": "priest_node_062",
    "name": "Priest Node 62",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 62,
    "tier": 13,
    "branch": "Grace",
    "requires": [
      "priest_node_058"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_062.png",
    "position": {
      "x": 120,
      "y": 2600
    }
  },
  {
    "id": "priest_node_063",
    "name": "Priest Node 63",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 63,
    "tier": 13,
    "branch": "Judgment",
    "requires": [
      "priest_node_059"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_063.png",
    "position": {
      "x": 380,
      "y": 2180
    }
  },
  {
    "id": "priest_node_064",
    "name": "Priest Node 64",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 64,
    "tier": 13,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_060"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_064.png",
    "position": {
      "x": 640,
      "y": 2040
    }
  },
  {
    "id": "priest_node_065",
    "name": "Priest Node 65",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 65,
    "tier": 13,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_061"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_065.png",
    "position": {
      "x": 900,
      "y": 2040
    }
  },
  {
    "id": "priest_node_066",
    "name": "Priest Node 66",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 66,
    "tier": 14,
    "branch": "Grace",
    "requires": [
      "priest_node_062"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_066.png",
    "position": {
      "x": 120,
      "y": 2740
    }
  },
  {
    "id": "priest_node_067",
    "name": "Priest Node 67",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 67,
    "tier": 14,
    "branch": "Judgment",
    "requires": [
      "priest_node_063"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_067.png",
    "position": {
      "x": 380,
      "y": 2320
    }
  },
  {
    "id": "priest_node_068",
    "name": "Priest Node 68",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 68,
    "tier": 14,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_064"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_068.png",
    "position": {
      "x": 640,
      "y": 2180
    }
  },
  {
    "id": "priest_node_069",
    "name": "Priest Node 69",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 69,
    "tier": 14,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_065"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_069.png",
    "position": {
      "x": 900,
      "y": 2180
    }
  },
  {
    "id": "priest_node_070",
    "name": "Priest Node 70",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 70,
    "tier": 14,
    "branch": "Grace",
    "requires": [
      "priest_node_066"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_070.png",
    "position": {
      "x": 120,
      "y": 2880
    }
  },
  {
    "id": "priest_node_071",
    "name": "Priest Node 71",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 71,
    "tier": 15,
    "branch": "Judgment",
    "requires": [
      "priest_node_067"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_071.png",
    "position": {
      "x": 380,
      "y": 2460
    }
  },
  {
    "id": "priest_node_072",
    "name": "Priest Node 72",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 72,
    "tier": 15,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_068"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_072.png",
    "position": {
      "x": 640,
      "y": 2320
    }
  },
  {
    "id": "priest_node_073",
    "name": "Priest Node 73",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 73,
    "tier": 15,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_069"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_073.png",
    "position": {
      "x": 900,
      "y": 2320
    }
  },
  {
    "id": "priest_node_074",
    "name": "Priest Node 74",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 74,
    "tier": 15,
    "branch": "Grace",
    "requires": [
      "priest_node_070"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_074.png",
    "position": {
      "x": 120,
      "y": 3020
    }
  },
  {
    "id": "priest_node_075",
    "name": "Priest Node 75",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 75,
    "tier": 15,
    "branch": "Judgment",
    "requires": [
      "priest_node_071"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_075.png",
    "position": {
      "x": 380,
      "y": 2600
    }
  },
  {
    "id": "priest_node_076",
    "name": "Priest Node 76",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 76,
    "tier": 16,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_072"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_076.png",
    "position": {
      "x": 640,
      "y": 2460
    }
  },
  {
    "id": "priest_node_077",
    "name": "Priest Node 77",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 77,
    "tier": 16,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_073"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_077.png",
    "position": {
      "x": 900,
      "y": 2460
    }
  },
  {
    "id": "priest_node_078",
    "name": "Priest Node 78",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 78,
    "tier": 16,
    "branch": "Grace",
    "requires": [
      "priest_node_074"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_078.png",
    "position": {
      "x": 120,
      "y": 3160
    }
  },
  {
    "id": "priest_node_079",
    "name": "Priest Node 79",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 79,
    "tier": 16,
    "branch": "Judgment",
    "requires": [
      "priest_node_075"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_079.png",
    "position": {
      "x": 380,
      "y": 2740
    }
  },
  {
    "id": "priest_node_080",
    "name": "Priest Node 80",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 80,
    "tier": 16,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_076"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_080.png",
    "position": {
      "x": 640,
      "y": 2600
    }
  },
  {
    "id": "priest_node_081",
    "name": "Priest Node 81",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 81,
    "tier": 17,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_077"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_081.png",
    "position": {
      "x": 900,
      "y": 2600
    }
  },
  {
    "id": "priest_node_082",
    "name": "Priest Node 82",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 82,
    "tier": 17,
    "branch": "Grace",
    "requires": [
      "priest_node_078"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_082.png",
    "position": {
      "x": 120,
      "y": 3300
    }
  },
  {
    "id": "priest_node_083",
    "name": "Priest Node 83",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 83,
    "tier": 17,
    "branch": "Judgment",
    "requires": [
      "priest_node_079"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_083.png",
    "position": {
      "x": 380,
      "y": 2880
    }
  },
  {
    "id": "priest_node_084",
    "name": "Priest Node 84",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 84,
    "tier": 17,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_080"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_084.png",
    "position": {
      "x": 640,
      "y": 2740
    }
  },
  {
    "id": "priest_node_085",
    "name": "Priest Node 85",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 85,
    "tier": 17,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_081"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_085.png",
    "position": {
      "x": 900,
      "y": 2740
    }
  },
  {
    "id": "priest_node_086",
    "name": "Priest Node 86",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 86,
    "tier": 18,
    "branch": "Grace",
    "requires": [
      "priest_node_082"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_086.png",
    "position": {
      "x": 120,
      "y": 3440
    }
  },
  {
    "id": "priest_node_087",
    "name": "Priest Node 87",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 87,
    "tier": 18,
    "branch": "Judgment",
    "requires": [
      "priest_node_083"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_087.png",
    "position": {
      "x": 380,
      "y": 3020
    }
  },
  {
    "id": "priest_node_088",
    "name": "Priest Node 88",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 88,
    "tier": 18,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_084"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_088.png",
    "position": {
      "x": 640,
      "y": 2880
    }
  },
  {
    "id": "priest_node_089",
    "name": "Priest Node 89",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 89,
    "tier": 18,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_085"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_089.png",
    "position": {
      "x": 900,
      "y": 2880
    }
  },
  {
    "id": "priest_node_090",
    "name": "Priest Node 90",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 90,
    "tier": 18,
    "branch": "Grace",
    "requires": [
      "priest_node_086"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_090.png",
    "position": {
      "x": 120,
      "y": 3580
    }
  },
  {
    "id": "priest_node_091",
    "name": "Priest Node 91",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 91,
    "tier": 19,
    "branch": "Judgment",
    "requires": [
      "priest_node_087"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_091.png",
    "position": {
      "x": 380,
      "y": 3160
    }
  },
  {
    "id": "priest_node_092",
    "name": "Priest Node 92",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 92,
    "tier": 19,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_088"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_092.png",
    "position": {
      "x": 640,
      "y": 3020
    }
  },
  {
    "id": "priest_node_093",
    "name": "Priest Node 93",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 93,
    "tier": 19,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_089"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_093.png",
    "position": {
      "x": 900,
      "y": 3020
    }
  },
  {
    "id": "priest_node_094",
    "name": "Priest Node 94",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 94,
    "tier": 19,
    "branch": "Grace",
    "requires": [
      "priest_node_090"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_094.png",
    "position": {
      "x": 120,
      "y": 3720
    }
  },
  {
    "id": "priest_node_095",
    "name": "Priest Node 95",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 95,
    "tier": 19,
    "branch": "Judgment",
    "requires": [
      "priest_node_091"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_095.png",
    "position": {
      "x": 380,
      "y": 3300
    }
  },
  {
    "id": "priest_node_096",
    "name": "Priest Node 96",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 96,
    "tier": 20,
    "branch": "Grace Mastery",
    "requires": [
      "priest_node_092"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_096.png",
    "position": {
      "x": 640,
      "y": 3160
    }
  },
  {
    "id": "priest_node_097",
    "name": "Priest Node 97",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 97,
    "tier": 20,
    "branch": "Judgment Elite",
    "requires": [
      "priest_node_093"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_097.png",
    "position": {
      "x": 900,
      "y": 3160
    }
  },
  {
    "id": "priest_node_098",
    "name": "Priest Node 98",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 98,
    "tier": 20,
    "branch": "Grace",
    "requires": [
      "priest_node_094"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_098.png",
    "position": {
      "x": 120,
      "y": 3860
    }
  },
  {
    "id": "priest_node_099",
    "name": "Priest Node 99",
    "description": "Placeholder node for Priest. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 99,
    "tier": 20,
    "branch": "Judgment",
    "requires": [
      "priest_node_095"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/priest/priest_node_099.png",
    "position": {
      "x": 380,
      "y": 3440
    }
  }
] as SkillNodeTemplate[]
