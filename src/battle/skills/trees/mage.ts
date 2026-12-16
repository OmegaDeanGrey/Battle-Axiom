import type { SkillNodeTemplate } from "../../models/skillNode"

// Mage skill tree definition.
// Authoring guide: edit names/descriptions/costs/prereqs/positions/images here.
// - id: stable unique id (do not rename once referenced)
// - effect: connects to existing ability/stat systems
// - requires: prerequisite node ids
// - position: {x,y} layout coordinates for the skill tree canvas
// - implementationStatus: "implemented" | "placeholder" (placeholders cannot be learned)
export const mageTree: SkillNodeTemplate[] = [
  {
    "id": "magic_bolt",
    "name": "Magic Bolt",
    "description": "A powerful but inaccurate arcane bolt. Learned at level 1.",
    "cost": 0,
    "maxRank": 1,
    "minLevel": 1,
    "tier": 0,
    "branch": "Arcane",
    "effect": {
      "type": "ability",
      "abilityId": "magic_bolt"
    },
    "effectDescription": "Grants ability: magic_bolt",
    "category": "starter",
    "implementationStatus": "implemented",
    "imagePath": "/skills/mage/magic_bolt.png",
    "position": {
      "x": 120,
      "y": 80
    }
  },
  {
    "id": "fire_bolt",
    "name": "Fire Bolt",
    "description": "A basic flame spell that grows in power.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 1,
    "tier": 1,
    "branch": "Fire",
    "effect": {
      "type": "ability",
      "abilityId": "fire_bolt",
      "rankedAbilityIds": [
        "fire_bolt",
        "fire_bolt_ii",
        "fire_bolt_ii"
      ]
    },
    "effectDescription": "Grants ability: fire_bolt / fire_bolt_ii / fire_bolt_ii",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/mage/fire_bolt.png",
    "position": {
      "x": 380,
      "y": 220
    }
  },
  {
    "id": "frost_bolt",
    "name": "Frost Bolt",
    "description": "A chilling spell.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 2,
    "tier": 2,
    "branch": "Ice",
    "effect": {
      "type": "ability",
      "abilityId": "frost_bolt"
    },
    "effectDescription": "Grants ability: frost_bolt",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/mage/frost_bolt.png",
    "position": {
      "x": 640,
      "y": 360
    }
  },
  {
    "id": "arcane_power",
    "name": "Arcane Power",
    "description": "Increases attack. Scaling improves each rank.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 2,
    "tier": 2,
    "branch": "Arcane",
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 5,
      "perRank": 3
    },
    "effectDescription": "ATTACK +5 (+3/rank)",
    "category": "passive",
    "implementationStatus": "implemented",
    "imagePath": "/skills/mage/arcane_power.png",
    "position": {
      "x": 120,
      "y": 360
    }
  },
  {
    "id": "lightning",
    "name": "Lightning",
    "description": "Calls down a bolt of energy.",
    "cost": 2,
    "maxRank": 1,
    "minLevel": 4,
    "tier": 3,
    "branch": "Lightning",
    "requires": [
      "fire_bolt"
    ],
    "effect": {
      "type": "ability",
      "abilityId": "lightning"
    },
    "effectDescription": "Grants ability: lightning",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/mage/lightning.png",
    "position": {
      "x": 900,
      "y": 500
    }
  },
  {
    "id": "mage_evolution_25",
    "name": "Mage Evolution 25",
    "description": "Placeholder evolution milestone for Mage at level 25. Define class evolution details here.",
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
    "imagePath": "/skills/mage/mage_evolution_25.png",
    "position": {
      "x": 1680,
      "y": 500
    },
    "evolution": {
      "label": "Evolution 25"
    }
  },
  {
    "id": "mage_evolution_50",
    "name": "Mage Evolution 50",
    "description": "Placeholder evolution milestone for Mage at level 50. Define class evolution details here.",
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
    "imagePath": "/skills/mage/mage_evolution_50.png",
    "position": {
      "x": 1680,
      "y": 920
    },
    "evolution": {
      "label": "Evolution 50"
    }
  },
  {
    "id": "mage_evolution_75",
    "name": "Mage Evolution 75",
    "description": "Placeholder evolution milestone for Mage at level 75. Define class evolution details here.",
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
    "imagePath": "/skills/mage/mage_evolution_75.png",
    "position": {
      "x": 1680,
      "y": 1340
    },
    "evolution": {
      "label": "Evolution 75"
    }
  },
  {
    "id": "mage_evolution_99",
    "name": "Mage Evolution 99",
    "description": "Placeholder evolution milestone for Mage at level 99. Define class evolution details here.",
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
    "imagePath": "/skills/mage/mage_evolution_99.png",
    "position": {
      "x": 1680,
      "y": 1760
    },
    "evolution": {
      "label": "Evolution 99"
    }
  },
  {
    "id": "mage_node_010",
    "name": "Mage Node 10",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 10,
    "tier": 2,
    "branch": "Arcane",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_010.png",
    "position": {
      "x": 120,
      "y": 500
    }
  },
  {
    "id": "mage_node_011",
    "name": "Mage Node 11",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 11,
    "tier": 3,
    "branch": "Fire",
    "requires": [
      "fire_bolt"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_011.png",
    "position": {
      "x": 380,
      "y": 360
    }
  },
  {
    "id": "mage_node_012",
    "name": "Mage Node 12",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 12,
    "tier": 3,
    "branch": "Ice",
    "requires": [
      "frost_bolt"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_012.png",
    "position": {
      "x": 640,
      "y": 360
    }
  },
  {
    "id": "mage_node_013",
    "name": "Mage Node 13",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 13,
    "tier": 3,
    "branch": "Lightning",
    "requires": [
      "lightning"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_013.png",
    "position": {
      "x": 900,
      "y": 360
    }
  },
  {
    "id": "mage_node_014",
    "name": "Mage Node 14",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 14,
    "tier": 3,
    "branch": "Arcane Mastery",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_014.png",
    "position": {
      "x": 1160,
      "y": 220
    }
  },
  {
    "id": "mage_node_015",
    "name": "Mage Node 15",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 15,
    "tier": 3,
    "branch": "Fire Elite",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_015.png",
    "position": {
      "x": 1420,
      "y": 220
    }
  },
  {
    "id": "mage_node_016",
    "name": "Mage Node 16",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 16,
    "tier": 4,
    "branch": "Arcane",
    "requires": [
      "mage_node_010"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_016.png",
    "position": {
      "x": 120,
      "y": 640
    }
  },
  {
    "id": "mage_node_017",
    "name": "Mage Node 17",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 17,
    "tier": 4,
    "branch": "Fire",
    "requires": [
      "mage_node_011"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_017.png",
    "position": {
      "x": 380,
      "y": 500
    }
  },
  {
    "id": "mage_node_018",
    "name": "Mage Node 18",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 18,
    "tier": 4,
    "branch": "Ice",
    "requires": [
      "mage_node_012"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_018.png",
    "position": {
      "x": 640,
      "y": 500
    }
  },
  {
    "id": "mage_node_019",
    "name": "Mage Node 19",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 19,
    "tier": 4,
    "branch": "Lightning",
    "requires": [
      "mage_node_013"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_019.png",
    "position": {
      "x": 900,
      "y": 500
    }
  },
  {
    "id": "mage_node_020",
    "name": "Mage Node 20",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 20,
    "tier": 4,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_014"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_020.png",
    "position": {
      "x": 1160,
      "y": 360
    }
  },
  {
    "id": "mage_node_021",
    "name": "Mage Node 21",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 21,
    "tier": 5,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_015"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_021.png",
    "position": {
      "x": 1420,
      "y": 360
    }
  },
  {
    "id": "mage_node_022",
    "name": "Mage Node 22",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 22,
    "tier": 5,
    "branch": "Arcane",
    "requires": [
      "mage_node_016"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_022.png",
    "position": {
      "x": 120,
      "y": 780
    }
  },
  {
    "id": "mage_node_023",
    "name": "Mage Node 23",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 23,
    "tier": 5,
    "branch": "Fire",
    "requires": [
      "mage_node_017"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_023.png",
    "position": {
      "x": 380,
      "y": 640
    }
  },
  {
    "id": "mage_node_024",
    "name": "Mage Node 24",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 24,
    "tier": 5,
    "branch": "Ice",
    "requires": [
      "mage_node_018"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_024.png",
    "position": {
      "x": 640,
      "y": 640
    }
  },
  {
    "id": "mage_node_025",
    "name": "Mage Node 25",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 25,
    "tier": 5,
    "branch": "Lightning",
    "requires": [
      "mage_node_019"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_025.png",
    "position": {
      "x": 900,
      "y": 640
    }
  },
  {
    "id": "mage_node_026",
    "name": "Mage Node 26",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 26,
    "tier": 6,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_020"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_026.png",
    "position": {
      "x": 1160,
      "y": 500
    }
  },
  {
    "id": "mage_node_027",
    "name": "Mage Node 27",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_021"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_027.png",
    "position": {
      "x": 1420,
      "y": 500
    }
  },
  {
    "id": "mage_node_028",
    "name": "Mage Node 28",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Arcane",
    "requires": [
      "mage_node_022"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_028.png",
    "position": {
      "x": 120,
      "y": 920
    }
  },
  {
    "id": "mage_node_029",
    "name": "Mage Node 29",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 29,
    "tier": 6,
    "branch": "Fire",
    "requires": [
      "mage_node_023"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_029.png",
    "position": {
      "x": 380,
      "y": 780
    }
  },
  {
    "id": "mage_node_030",
    "name": "Mage Node 30",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 30,
    "tier": 6,
    "branch": "Ice",
    "requires": [
      "mage_node_024"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_030.png",
    "position": {
      "x": 640,
      "y": 780
    }
  },
  {
    "id": "mage_node_031",
    "name": "Mage Node 31",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 31,
    "tier": 7,
    "branch": "Lightning",
    "requires": [
      "mage_node_025"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_031.png",
    "position": {
      "x": 900,
      "y": 780
    }
  },
  {
    "id": "mage_node_032",
    "name": "Mage Node 32",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 32,
    "tier": 7,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_026"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_032.png",
    "position": {
      "x": 1160,
      "y": 640
    }
  },
  {
    "id": "mage_node_033",
    "name": "Mage Node 33",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 33,
    "tier": 7,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_027"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_033.png",
    "position": {
      "x": 1420,
      "y": 640
    }
  },
  {
    "id": "mage_node_034",
    "name": "Mage Node 34",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 34,
    "tier": 7,
    "branch": "Arcane",
    "requires": [
      "mage_node_028"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_034.png",
    "position": {
      "x": 120,
      "y": 1060
    }
  },
  {
    "id": "mage_node_035",
    "name": "Mage Node 35",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 35,
    "tier": 7,
    "branch": "Fire",
    "requires": [
      "mage_node_029"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_035.png",
    "position": {
      "x": 380,
      "y": 920
    }
  },
  {
    "id": "mage_node_036",
    "name": "Mage Node 36",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 36,
    "tier": 8,
    "branch": "Ice",
    "requires": [
      "mage_node_030"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_036.png",
    "position": {
      "x": 640,
      "y": 920
    }
  },
  {
    "id": "mage_node_037",
    "name": "Mage Node 37",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 37,
    "tier": 8,
    "branch": "Lightning",
    "requires": [
      "mage_node_031"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_037.png",
    "position": {
      "x": 900,
      "y": 920
    }
  },
  {
    "id": "mage_node_038",
    "name": "Mage Node 38",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 38,
    "tier": 8,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_032"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_038.png",
    "position": {
      "x": 1160,
      "y": 780
    }
  },
  {
    "id": "mage_node_039",
    "name": "Mage Node 39",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 39,
    "tier": 8,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_033"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_039.png",
    "position": {
      "x": 1420,
      "y": 780
    }
  },
  {
    "id": "mage_node_040",
    "name": "Mage Node 40",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 40,
    "tier": 8,
    "branch": "Arcane",
    "requires": [
      "mage_node_034"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_040.png",
    "position": {
      "x": 120,
      "y": 1200
    }
  },
  {
    "id": "mage_node_041",
    "name": "Mage Node 41",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 41,
    "tier": 9,
    "branch": "Fire",
    "requires": [
      "mage_node_035"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_041.png",
    "position": {
      "x": 380,
      "y": 1060
    }
  },
  {
    "id": "mage_node_042",
    "name": "Mage Node 42",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 42,
    "tier": 9,
    "branch": "Ice",
    "requires": [
      "mage_node_036"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_042.png",
    "position": {
      "x": 640,
      "y": 1060
    }
  },
  {
    "id": "mage_node_043",
    "name": "Mage Node 43",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 43,
    "tier": 9,
    "branch": "Lightning",
    "requires": [
      "mage_node_037"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_043.png",
    "position": {
      "x": 900,
      "y": 1060
    }
  },
  {
    "id": "mage_node_044",
    "name": "Mage Node 44",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 44,
    "tier": 9,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_038"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_044.png",
    "position": {
      "x": 1160,
      "y": 920
    }
  },
  {
    "id": "mage_node_045",
    "name": "Mage Node 45",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 45,
    "tier": 9,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_039"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_045.png",
    "position": {
      "x": 1420,
      "y": 920
    }
  },
  {
    "id": "mage_node_046",
    "name": "Mage Node 46",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 46,
    "tier": 10,
    "branch": "Arcane",
    "requires": [
      "mage_node_040"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_046.png",
    "position": {
      "x": 120,
      "y": 1340
    }
  },
  {
    "id": "mage_node_047",
    "name": "Mage Node 47",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 47,
    "tier": 10,
    "branch": "Fire",
    "requires": [
      "mage_node_041"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_047.png",
    "position": {
      "x": 380,
      "y": 1200
    }
  },
  {
    "id": "mage_node_048",
    "name": "Mage Node 48",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 48,
    "tier": 10,
    "branch": "Ice",
    "requires": [
      "mage_node_042"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_048.png",
    "position": {
      "x": 640,
      "y": 1200
    }
  },
  {
    "id": "mage_node_049",
    "name": "Mage Node 49",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 49,
    "tier": 10,
    "branch": "Lightning",
    "requires": [
      "mage_node_043"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_049.png",
    "position": {
      "x": 900,
      "y": 1200
    }
  },
  {
    "id": "mage_node_050",
    "name": "Mage Node 50",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 50,
    "tier": 10,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_044"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_050.png",
    "position": {
      "x": 1160,
      "y": 1060
    }
  },
  {
    "id": "mage_node_051",
    "name": "Mage Node 51",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 51,
    "tier": 11,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_045"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_051.png",
    "position": {
      "x": 1420,
      "y": 1060
    }
  },
  {
    "id": "mage_node_052",
    "name": "Mage Node 52",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 52,
    "tier": 11,
    "branch": "Arcane",
    "requires": [
      "mage_node_046"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_052.png",
    "position": {
      "x": 120,
      "y": 1480
    }
  },
  {
    "id": "mage_node_053",
    "name": "Mage Node 53",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 53,
    "tier": 11,
    "branch": "Fire",
    "requires": [
      "mage_node_047"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_053.png",
    "position": {
      "x": 380,
      "y": 1340
    }
  },
  {
    "id": "mage_node_054",
    "name": "Mage Node 54",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Ice",
    "requires": [
      "mage_node_048"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_054.png",
    "position": {
      "x": 640,
      "y": 1340
    }
  },
  {
    "id": "mage_node_055",
    "name": "Mage Node 55",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Lightning",
    "requires": [
      "mage_node_049"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_055.png",
    "position": {
      "x": 900,
      "y": 1340
    }
  },
  {
    "id": "mage_node_056",
    "name": "Mage Node 56",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 56,
    "tier": 12,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_050"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_056.png",
    "position": {
      "x": 1160,
      "y": 1200
    }
  },
  {
    "id": "mage_node_057",
    "name": "Mage Node 57",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 57,
    "tier": 12,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_051"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_057.png",
    "position": {
      "x": 1420,
      "y": 1200
    }
  },
  {
    "id": "mage_node_058",
    "name": "Mage Node 58",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 58,
    "tier": 12,
    "branch": "Arcane",
    "requires": [
      "mage_node_052"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_058.png",
    "position": {
      "x": 120,
      "y": 1620
    }
  },
  {
    "id": "mage_node_059",
    "name": "Mage Node 59",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Fire",
    "requires": [
      "mage_node_053"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_059.png",
    "position": {
      "x": 380,
      "y": 1480
    }
  },
  {
    "id": "mage_node_060",
    "name": "Mage Node 60",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Ice",
    "requires": [
      "mage_node_054"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_060.png",
    "position": {
      "x": 640,
      "y": 1480
    }
  },
  {
    "id": "mage_node_061",
    "name": "Mage Node 61",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 61,
    "tier": 13,
    "branch": "Lightning",
    "requires": [
      "mage_node_055"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_061.png",
    "position": {
      "x": 900,
      "y": 1480
    }
  },
  {
    "id": "mage_node_062",
    "name": "Mage Node 62",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 62,
    "tier": 13,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_056"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_062.png",
    "position": {
      "x": 1160,
      "y": 1340
    }
  },
  {
    "id": "mage_node_063",
    "name": "Mage Node 63",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 63,
    "tier": 13,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_057"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_063.png",
    "position": {
      "x": 1420,
      "y": 1340
    }
  },
  {
    "id": "mage_node_064",
    "name": "Mage Node 64",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 64,
    "tier": 13,
    "branch": "Arcane",
    "requires": [
      "mage_node_058"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_064.png",
    "position": {
      "x": 120,
      "y": 1760
    }
  },
  {
    "id": "mage_node_065",
    "name": "Mage Node 65",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 65,
    "tier": 13,
    "branch": "Fire",
    "requires": [
      "mage_node_059"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_065.png",
    "position": {
      "x": 380,
      "y": 1620
    }
  },
  {
    "id": "mage_node_066",
    "name": "Mage Node 66",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 66,
    "tier": 14,
    "branch": "Ice",
    "requires": [
      "mage_node_060"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_066.png",
    "position": {
      "x": 640,
      "y": 1620
    }
  },
  {
    "id": "mage_node_067",
    "name": "Mage Node 67",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 67,
    "tier": 14,
    "branch": "Lightning",
    "requires": [
      "mage_node_061"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_067.png",
    "position": {
      "x": 900,
      "y": 1620
    }
  },
  {
    "id": "mage_node_068",
    "name": "Mage Node 68",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 68,
    "tier": 14,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_062"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_068.png",
    "position": {
      "x": 1160,
      "y": 1480
    }
  },
  {
    "id": "mage_node_069",
    "name": "Mage Node 69",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 69,
    "tier": 14,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_063"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_069.png",
    "position": {
      "x": 1420,
      "y": 1480
    }
  },
  {
    "id": "mage_node_070",
    "name": "Mage Node 70",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 70,
    "tier": 14,
    "branch": "Arcane",
    "requires": [
      "mage_node_064"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_070.png",
    "position": {
      "x": 120,
      "y": 1900
    }
  },
  {
    "id": "mage_node_071",
    "name": "Mage Node 71",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 71,
    "tier": 15,
    "branch": "Fire",
    "requires": [
      "mage_node_065"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_071.png",
    "position": {
      "x": 380,
      "y": 1760
    }
  },
  {
    "id": "mage_node_072",
    "name": "Mage Node 72",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 72,
    "tier": 15,
    "branch": "Ice",
    "requires": [
      "mage_node_066"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_072.png",
    "position": {
      "x": 640,
      "y": 1760
    }
  },
  {
    "id": "mage_node_073",
    "name": "Mage Node 73",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 73,
    "tier": 15,
    "branch": "Lightning",
    "requires": [
      "mage_node_067"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_073.png",
    "position": {
      "x": 900,
      "y": 1760
    }
  },
  {
    "id": "mage_node_074",
    "name": "Mage Node 74",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 74,
    "tier": 15,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_068"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_074.png",
    "position": {
      "x": 1160,
      "y": 1620
    }
  },
  {
    "id": "mage_node_075",
    "name": "Mage Node 75",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 75,
    "tier": 15,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_069"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_075.png",
    "position": {
      "x": 1420,
      "y": 1620
    }
  },
  {
    "id": "mage_node_076",
    "name": "Mage Node 76",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 76,
    "tier": 16,
    "branch": "Arcane",
    "requires": [
      "mage_node_070"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_076.png",
    "position": {
      "x": 120,
      "y": 2040
    }
  },
  {
    "id": "mage_node_077",
    "name": "Mage Node 77",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 77,
    "tier": 16,
    "branch": "Fire",
    "requires": [
      "mage_node_071"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_077.png",
    "position": {
      "x": 380,
      "y": 1900
    }
  },
  {
    "id": "mage_node_078",
    "name": "Mage Node 78",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 78,
    "tier": 16,
    "branch": "Ice",
    "requires": [
      "mage_node_072"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_078.png",
    "position": {
      "x": 640,
      "y": 1900
    }
  },
  {
    "id": "mage_node_079",
    "name": "Mage Node 79",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 79,
    "tier": 16,
    "branch": "Lightning",
    "requires": [
      "mage_node_073"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_079.png",
    "position": {
      "x": 900,
      "y": 1900
    }
  },
  {
    "id": "mage_node_080",
    "name": "Mage Node 80",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 80,
    "tier": 16,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_074"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_080.png",
    "position": {
      "x": 1160,
      "y": 1760
    }
  },
  {
    "id": "mage_node_081",
    "name": "Mage Node 81",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 81,
    "tier": 17,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_075"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_081.png",
    "position": {
      "x": 1420,
      "y": 1760
    }
  },
  {
    "id": "mage_node_082",
    "name": "Mage Node 82",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 82,
    "tier": 17,
    "branch": "Arcane",
    "requires": [
      "mage_node_076"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_082.png",
    "position": {
      "x": 120,
      "y": 2180
    }
  },
  {
    "id": "mage_node_083",
    "name": "Mage Node 83",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 83,
    "tier": 17,
    "branch": "Fire",
    "requires": [
      "mage_node_077"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_083.png",
    "position": {
      "x": 380,
      "y": 2040
    }
  },
  {
    "id": "mage_node_084",
    "name": "Mage Node 84",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 84,
    "tier": 17,
    "branch": "Ice",
    "requires": [
      "mage_node_078"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_084.png",
    "position": {
      "x": 640,
      "y": 2040
    }
  },
  {
    "id": "mage_node_085",
    "name": "Mage Node 85",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 85,
    "tier": 17,
    "branch": "Lightning",
    "requires": [
      "mage_node_079"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_085.png",
    "position": {
      "x": 900,
      "y": 2040
    }
  },
  {
    "id": "mage_node_086",
    "name": "Mage Node 86",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 86,
    "tier": 18,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_080"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_086.png",
    "position": {
      "x": 1160,
      "y": 1900
    }
  },
  {
    "id": "mage_node_087",
    "name": "Mage Node 87",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 87,
    "tier": 18,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_081"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_087.png",
    "position": {
      "x": 1420,
      "y": 1900
    }
  },
  {
    "id": "mage_node_088",
    "name": "Mage Node 88",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 88,
    "tier": 18,
    "branch": "Arcane",
    "requires": [
      "mage_node_082"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_088.png",
    "position": {
      "x": 120,
      "y": 2320
    }
  },
  {
    "id": "mage_node_089",
    "name": "Mage Node 89",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 89,
    "tier": 18,
    "branch": "Fire",
    "requires": [
      "mage_node_083"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_089.png",
    "position": {
      "x": 380,
      "y": 2180
    }
  },
  {
    "id": "mage_node_090",
    "name": "Mage Node 90",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 90,
    "tier": 18,
    "branch": "Ice",
    "requires": [
      "mage_node_084"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_090.png",
    "position": {
      "x": 640,
      "y": 2180
    }
  },
  {
    "id": "mage_node_091",
    "name": "Mage Node 91",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 91,
    "tier": 19,
    "branch": "Lightning",
    "requires": [
      "mage_node_085"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_091.png",
    "position": {
      "x": 900,
      "y": 2180
    }
  },
  {
    "id": "mage_node_092",
    "name": "Mage Node 92",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 92,
    "tier": 19,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_086"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_092.png",
    "position": {
      "x": 1160,
      "y": 2040
    }
  },
  {
    "id": "mage_node_093",
    "name": "Mage Node 93",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 93,
    "tier": 19,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_087"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_093.png",
    "position": {
      "x": 1420,
      "y": 2040
    }
  },
  {
    "id": "mage_node_094",
    "name": "Mage Node 94",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 94,
    "tier": 19,
    "branch": "Arcane",
    "requires": [
      "mage_node_088"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_094.png",
    "position": {
      "x": 120,
      "y": 2460
    }
  },
  {
    "id": "mage_node_095",
    "name": "Mage Node 95",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 95,
    "tier": 19,
    "branch": "Fire",
    "requires": [
      "mage_node_089"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_095.png",
    "position": {
      "x": 380,
      "y": 2320
    }
  },
  {
    "id": "mage_node_096",
    "name": "Mage Node 96",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 96,
    "tier": 20,
    "branch": "Ice",
    "requires": [
      "mage_node_090"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_096.png",
    "position": {
      "x": 640,
      "y": 2320
    }
  },
  {
    "id": "mage_node_097",
    "name": "Mage Node 97",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 97,
    "tier": 20,
    "branch": "Lightning",
    "requires": [
      "mage_node_091"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_097.png",
    "position": {
      "x": 900,
      "y": 2320
    }
  },
  {
    "id": "mage_node_098",
    "name": "Mage Node 98",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 98,
    "tier": 20,
    "branch": "Arcane Mastery",
    "requires": [
      "mage_node_092"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_098.png",
    "position": {
      "x": 1160,
      "y": 2180
    }
  },
  {
    "id": "mage_node_099",
    "name": "Mage Node 99",
    "description": "Placeholder node for Mage. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 99,
    "tier": 20,
    "branch": "Fire Elite",
    "requires": [
      "mage_node_093"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/mage/mage_node_099.png",
    "position": {
      "x": 1420,
      "y": 2180
    }
  }
] as SkillNodeTemplate[]
