import type { SkillNodeTemplate } from "../../models/skillNode"

// Elven Ranger skill tree definition.
// Authoring guide: edit names/descriptions/costs/prereqs/positions/images here.
// - id: stable unique id (do not rename once referenced)
// - effect: connects to existing ability/stat systems
// - requires: prerequisite node ids
// - position: {x,y} layout coordinates for the skill tree canvas
// - implementationStatus: "implemented" | "placeholder" (placeholders cannot be learned)
export const elvenRangerTree: SkillNodeTemplate[] = [
  {
    "id": "celerity",
    "name": "Celerity",
    "description": "A quick strike that boosts the ranger's SPD. Learned at level 1.",
    "cost": 0,
    "maxRank": 1,
    "minLevel": 1,
    "tier": 0,
    "branch": "Wilds",
    "effect": {
      "type": "ability",
      "abilityId": "celerity"
    },
    "effectDescription": "Grants ability: celerity",
    "category": "starter",
    "implementationStatus": "implemented",
    "imagePath": "/skills/elven_ranger/celerity.png",
    "position": {
      "x": 120,
      "y": 80
    }
  },
  {
    "id": "bullseye",
    "name": "Bullseye",
    "description": "A precise shot that improves with each rank.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 1,
    "tier": 1,
    "branch": "Archery",
    "effect": {
      "type": "ability",
      "abilityId": "bullseye",
      "rankedAbilityIds": [
        "bullseye",
        "bullseye",
        "bullseye"
      ]
    },
    "effectDescription": "Grants ability: bullseye / bullseye / bullseye",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/elven_ranger/bullseye.png",
    "position": {
      "x": 380,
      "y": 220
    }
  },
  {
    "id": "feather_flight",
    "name": "Feather Flight",
    "description": "A quick arrow carried by the wind.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 2,
    "tier": 2,
    "branch": "Archery",
    "effect": {
      "type": "ability",
      "abilityId": "feather_flight"
    },
    "effectDescription": "Grants ability: feather_flight",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/elven_ranger/feather_flight.png",
    "position": {
      "x": 380,
      "y": 360
    }
  },
  {
    "id": "ranger_agility",
    "name": "Woodland Agility",
    "description": "Increases speed. Scaling improves each rank.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 2,
    "tier": 2,
    "branch": "Wilds",
    "effect": {
      "type": "stat",
      "stat": "speed",
      "value": 3,
      "perRank": 2
    },
    "effectDescription": "SPEED +3 (+2/rank)",
    "category": "passive",
    "implementationStatus": "implemented",
    "imagePath": "/skills/elven_ranger/ranger_agility.png",
    "position": {
      "x": 120,
      "y": 360
    }
  },
  {
    "id": "falcon",
    "name": "Falcon Dive",
    "description": "Calls a falcon to strike from above.",
    "cost": 2,
    "maxRank": 1,
    "minLevel": 4,
    "tier": 3,
    "branch": "Wilds",
    "requires": [
      "bullseye"
    ],
    "effect": {
      "type": "ability",
      "abilityId": "falcon"
    },
    "effectDescription": "Grants ability: falcon",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/elven_ranger/falcon.png",
    "position": {
      "x": 120,
      "y": 500
    }
  },
  {
    "id": "elven_ranger_evolution_25",
    "name": "Elven Ranger Evolution 25",
    "description": "Placeholder evolution milestone for Elven Ranger at level 25. Define class evolution details here.",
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
    "imagePath": "/skills/elven_ranger/elven_ranger_evolution_25.png",
    "position": {
      "x": 1160,
      "y": 500
    },
    "evolution": {
      "label": "Evolution 25"
    }
  },
  {
    "id": "elven_ranger_evolution_50",
    "name": "Elven Ranger Evolution 50",
    "description": "Placeholder evolution milestone for Elven Ranger at level 50. Define class evolution details here.",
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
    "imagePath": "/skills/elven_ranger/elven_ranger_evolution_50.png",
    "position": {
      "x": 1160,
      "y": 920
    },
    "evolution": {
      "label": "Evolution 50"
    }
  },
  {
    "id": "elven_ranger_evolution_75",
    "name": "Elven Ranger Evolution 75",
    "description": "Placeholder evolution milestone for Elven Ranger at level 75. Define class evolution details here.",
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
    "imagePath": "/skills/elven_ranger/elven_ranger_evolution_75.png",
    "position": {
      "x": 1160,
      "y": 1340
    },
    "evolution": {
      "label": "Evolution 75"
    }
  },
  {
    "id": "elven_ranger_evolution_99",
    "name": "Elven Ranger Evolution 99",
    "description": "Placeholder evolution milestone for Elven Ranger at level 99. Define class evolution details here.",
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
    "imagePath": "/skills/elven_ranger/elven_ranger_evolution_99.png",
    "position": {
      "x": 1160,
      "y": 1760
    },
    "evolution": {
      "label": "Evolution 99"
    }
  },
  {
    "id": "elven_ranger_node_010",
    "name": "Elven Ranger Node 10",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 10,
    "tier": 2,
    "branch": "Wilds",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_010.png",
    "position": {
      "x": 120,
      "y": 640
    }
  },
  {
    "id": "elven_ranger_node_011",
    "name": "Elven Ranger Node 11",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 11,
    "tier": 3,
    "branch": "Archery",
    "requires": [
      "feather_flight"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_011.png",
    "position": {
      "x": 380,
      "y": 500
    }
  },
  {
    "id": "elven_ranger_node_012",
    "name": "Elven Ranger Node 12",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 12,
    "tier": 3,
    "branch": "Wilds Mastery",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_012.png",
    "position": {
      "x": 640,
      "y": 220
    }
  },
  {
    "id": "elven_ranger_node_013",
    "name": "Elven Ranger Node 13",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 13,
    "tier": 3,
    "branch": "Archery Elite",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_013.png",
    "position": {
      "x": 900,
      "y": 220
    }
  },
  {
    "id": "elven_ranger_node_014",
    "name": "Elven Ranger Node 14",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 14,
    "tier": 3,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_010"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_014.png",
    "position": {
      "x": 120,
      "y": 780
    }
  },
  {
    "id": "elven_ranger_node_015",
    "name": "Elven Ranger Node 15",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 15,
    "tier": 3,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_011"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_015.png",
    "position": {
      "x": 380,
      "y": 640
    }
  },
  {
    "id": "elven_ranger_node_016",
    "name": "Elven Ranger Node 16",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 16,
    "tier": 4,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_012"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_016.png",
    "position": {
      "x": 640,
      "y": 360
    }
  },
  {
    "id": "elven_ranger_node_017",
    "name": "Elven Ranger Node 17",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 17,
    "tier": 4,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_013"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_017.png",
    "position": {
      "x": 900,
      "y": 360
    }
  },
  {
    "id": "elven_ranger_node_018",
    "name": "Elven Ranger Node 18",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 18,
    "tier": 4,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_014"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_018.png",
    "position": {
      "x": 120,
      "y": 920
    }
  },
  {
    "id": "elven_ranger_node_019",
    "name": "Elven Ranger Node 19",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 19,
    "tier": 4,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_015"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_019.png",
    "position": {
      "x": 380,
      "y": 780
    }
  },
  {
    "id": "elven_ranger_node_020",
    "name": "Elven Ranger Node 20",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 20,
    "tier": 4,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_016"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_020.png",
    "position": {
      "x": 640,
      "y": 500
    }
  },
  {
    "id": "elven_ranger_node_021",
    "name": "Elven Ranger Node 21",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 21,
    "tier": 5,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_017"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_021.png",
    "position": {
      "x": 900,
      "y": 500
    }
  },
  {
    "id": "elven_ranger_node_022",
    "name": "Elven Ranger Node 22",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 22,
    "tier": 5,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_018"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_022.png",
    "position": {
      "x": 120,
      "y": 1060
    }
  },
  {
    "id": "elven_ranger_node_023",
    "name": "Elven Ranger Node 23",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 23,
    "tier": 5,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_019"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_023.png",
    "position": {
      "x": 380,
      "y": 920
    }
  },
  {
    "id": "elven_ranger_node_024",
    "name": "Elven Ranger Node 24",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 24,
    "tier": 5,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_020"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_024.png",
    "position": {
      "x": 640,
      "y": 640
    }
  },
  {
    "id": "elven_ranger_node_025",
    "name": "Elven Ranger Node 25",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 25,
    "tier": 5,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_021"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_025.png",
    "position": {
      "x": 900,
      "y": 640
    }
  },
  {
    "id": "elven_ranger_node_026",
    "name": "Elven Ranger Node 26",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 26,
    "tier": 6,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_022"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_026.png",
    "position": {
      "x": 120,
      "y": 1200
    }
  },
  {
    "id": "elven_ranger_node_027",
    "name": "Elven Ranger Node 27",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_023"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_027.png",
    "position": {
      "x": 380,
      "y": 1060
    }
  },
  {
    "id": "elven_ranger_node_028",
    "name": "Elven Ranger Node 28",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_024"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_028.png",
    "position": {
      "x": 640,
      "y": 780
    }
  },
  {
    "id": "elven_ranger_node_029",
    "name": "Elven Ranger Node 29",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 29,
    "tier": 6,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_025"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_029.png",
    "position": {
      "x": 900,
      "y": 780
    }
  },
  {
    "id": "elven_ranger_node_030",
    "name": "Elven Ranger Node 30",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 30,
    "tier": 6,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_026"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_030.png",
    "position": {
      "x": 120,
      "y": 1340
    }
  },
  {
    "id": "elven_ranger_node_031",
    "name": "Elven Ranger Node 31",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 31,
    "tier": 7,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_027"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_031.png",
    "position": {
      "x": 380,
      "y": 1200
    }
  },
  {
    "id": "elven_ranger_node_032",
    "name": "Elven Ranger Node 32",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 32,
    "tier": 7,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_028"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_032.png",
    "position": {
      "x": 640,
      "y": 920
    }
  },
  {
    "id": "elven_ranger_node_033",
    "name": "Elven Ranger Node 33",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 33,
    "tier": 7,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_029"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_033.png",
    "position": {
      "x": 900,
      "y": 920
    }
  },
  {
    "id": "elven_ranger_node_034",
    "name": "Elven Ranger Node 34",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 34,
    "tier": 7,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_030"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_034.png",
    "position": {
      "x": 120,
      "y": 1480
    }
  },
  {
    "id": "elven_ranger_node_035",
    "name": "Elven Ranger Node 35",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 35,
    "tier": 7,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_031"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_035.png",
    "position": {
      "x": 380,
      "y": 1340
    }
  },
  {
    "id": "elven_ranger_node_036",
    "name": "Elven Ranger Node 36",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 36,
    "tier": 8,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_032"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_036.png",
    "position": {
      "x": 640,
      "y": 1060
    }
  },
  {
    "id": "elven_ranger_node_037",
    "name": "Elven Ranger Node 37",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 37,
    "tier": 8,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_033"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_037.png",
    "position": {
      "x": 900,
      "y": 1060
    }
  },
  {
    "id": "elven_ranger_node_038",
    "name": "Elven Ranger Node 38",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 38,
    "tier": 8,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_034"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_038.png",
    "position": {
      "x": 120,
      "y": 1620
    }
  },
  {
    "id": "elven_ranger_node_039",
    "name": "Elven Ranger Node 39",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 39,
    "tier": 8,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_035"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_039.png",
    "position": {
      "x": 380,
      "y": 1480
    }
  },
  {
    "id": "elven_ranger_node_040",
    "name": "Elven Ranger Node 40",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 40,
    "tier": 8,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_036"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_040.png",
    "position": {
      "x": 640,
      "y": 1200
    }
  },
  {
    "id": "elven_ranger_node_041",
    "name": "Elven Ranger Node 41",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 41,
    "tier": 9,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_037"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_041.png",
    "position": {
      "x": 900,
      "y": 1200
    }
  },
  {
    "id": "elven_ranger_node_042",
    "name": "Elven Ranger Node 42",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 42,
    "tier": 9,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_038"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_042.png",
    "position": {
      "x": 120,
      "y": 1760
    }
  },
  {
    "id": "elven_ranger_node_043",
    "name": "Elven Ranger Node 43",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 43,
    "tier": 9,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_039"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_043.png",
    "position": {
      "x": 380,
      "y": 1620
    }
  },
  {
    "id": "elven_ranger_node_044",
    "name": "Elven Ranger Node 44",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 44,
    "tier": 9,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_040"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_044.png",
    "position": {
      "x": 640,
      "y": 1340
    }
  },
  {
    "id": "elven_ranger_node_045",
    "name": "Elven Ranger Node 45",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 45,
    "tier": 9,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_041"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_045.png",
    "position": {
      "x": 900,
      "y": 1340
    }
  },
  {
    "id": "elven_ranger_node_046",
    "name": "Elven Ranger Node 46",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 46,
    "tier": 10,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_042"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_046.png",
    "position": {
      "x": 120,
      "y": 1900
    }
  },
  {
    "id": "elven_ranger_node_047",
    "name": "Elven Ranger Node 47",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 47,
    "tier": 10,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_043"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_047.png",
    "position": {
      "x": 380,
      "y": 1760
    }
  },
  {
    "id": "elven_ranger_node_048",
    "name": "Elven Ranger Node 48",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 48,
    "tier": 10,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_044"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_048.png",
    "position": {
      "x": 640,
      "y": 1480
    }
  },
  {
    "id": "elven_ranger_node_049",
    "name": "Elven Ranger Node 49",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 49,
    "tier": 10,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_045"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_049.png",
    "position": {
      "x": 900,
      "y": 1480
    }
  },
  {
    "id": "elven_ranger_node_050",
    "name": "Elven Ranger Node 50",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 50,
    "tier": 10,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_046"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_050.png",
    "position": {
      "x": 120,
      "y": 2040
    }
  },
  {
    "id": "elven_ranger_node_051",
    "name": "Elven Ranger Node 51",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 51,
    "tier": 11,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_047"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_051.png",
    "position": {
      "x": 380,
      "y": 1900
    }
  },
  {
    "id": "elven_ranger_node_052",
    "name": "Elven Ranger Node 52",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 52,
    "tier": 11,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_048"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_052.png",
    "position": {
      "x": 640,
      "y": 1620
    }
  },
  {
    "id": "elven_ranger_node_053",
    "name": "Elven Ranger Node 53",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 53,
    "tier": 11,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_049"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_053.png",
    "position": {
      "x": 900,
      "y": 1620
    }
  },
  {
    "id": "elven_ranger_node_054",
    "name": "Elven Ranger Node 54",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_050"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_054.png",
    "position": {
      "x": 120,
      "y": 2180
    }
  },
  {
    "id": "elven_ranger_node_055",
    "name": "Elven Ranger Node 55",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_051"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_055.png",
    "position": {
      "x": 380,
      "y": 2040
    }
  },
  {
    "id": "elven_ranger_node_056",
    "name": "Elven Ranger Node 56",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 56,
    "tier": 12,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_052"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_056.png",
    "position": {
      "x": 640,
      "y": 1760
    }
  },
  {
    "id": "elven_ranger_node_057",
    "name": "Elven Ranger Node 57",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 57,
    "tier": 12,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_053"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_057.png",
    "position": {
      "x": 900,
      "y": 1760
    }
  },
  {
    "id": "elven_ranger_node_058",
    "name": "Elven Ranger Node 58",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 58,
    "tier": 12,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_054"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_058.png",
    "position": {
      "x": 120,
      "y": 2320
    }
  },
  {
    "id": "elven_ranger_node_059",
    "name": "Elven Ranger Node 59",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_055"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_059.png",
    "position": {
      "x": 380,
      "y": 2180
    }
  },
  {
    "id": "elven_ranger_node_060",
    "name": "Elven Ranger Node 60",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_056"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_060.png",
    "position": {
      "x": 640,
      "y": 1900
    }
  },
  {
    "id": "elven_ranger_node_061",
    "name": "Elven Ranger Node 61",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 61,
    "tier": 13,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_057"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_061.png",
    "position": {
      "x": 900,
      "y": 1900
    }
  },
  {
    "id": "elven_ranger_node_062",
    "name": "Elven Ranger Node 62",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 62,
    "tier": 13,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_058"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_062.png",
    "position": {
      "x": 120,
      "y": 2460
    }
  },
  {
    "id": "elven_ranger_node_063",
    "name": "Elven Ranger Node 63",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 63,
    "tier": 13,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_059"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_063.png",
    "position": {
      "x": 380,
      "y": 2320
    }
  },
  {
    "id": "elven_ranger_node_064",
    "name": "Elven Ranger Node 64",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 64,
    "tier": 13,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_060"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_064.png",
    "position": {
      "x": 640,
      "y": 2040
    }
  },
  {
    "id": "elven_ranger_node_065",
    "name": "Elven Ranger Node 65",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 65,
    "tier": 13,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_061"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_065.png",
    "position": {
      "x": 900,
      "y": 2040
    }
  },
  {
    "id": "elven_ranger_node_066",
    "name": "Elven Ranger Node 66",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 66,
    "tier": 14,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_062"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_066.png",
    "position": {
      "x": 120,
      "y": 2600
    }
  },
  {
    "id": "elven_ranger_node_067",
    "name": "Elven Ranger Node 67",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 67,
    "tier": 14,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_063"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_067.png",
    "position": {
      "x": 380,
      "y": 2460
    }
  },
  {
    "id": "elven_ranger_node_068",
    "name": "Elven Ranger Node 68",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 68,
    "tier": 14,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_064"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_068.png",
    "position": {
      "x": 640,
      "y": 2180
    }
  },
  {
    "id": "elven_ranger_node_069",
    "name": "Elven Ranger Node 69",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 69,
    "tier": 14,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_065"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_069.png",
    "position": {
      "x": 900,
      "y": 2180
    }
  },
  {
    "id": "elven_ranger_node_070",
    "name": "Elven Ranger Node 70",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 70,
    "tier": 14,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_066"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_070.png",
    "position": {
      "x": 120,
      "y": 2740
    }
  },
  {
    "id": "elven_ranger_node_071",
    "name": "Elven Ranger Node 71",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 71,
    "tier": 15,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_067"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_071.png",
    "position": {
      "x": 380,
      "y": 2600
    }
  },
  {
    "id": "elven_ranger_node_072",
    "name": "Elven Ranger Node 72",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 72,
    "tier": 15,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_068"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_072.png",
    "position": {
      "x": 640,
      "y": 2320
    }
  },
  {
    "id": "elven_ranger_node_073",
    "name": "Elven Ranger Node 73",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 73,
    "tier": 15,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_069"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_073.png",
    "position": {
      "x": 900,
      "y": 2320
    }
  },
  {
    "id": "elven_ranger_node_074",
    "name": "Elven Ranger Node 74",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 74,
    "tier": 15,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_070"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_074.png",
    "position": {
      "x": 120,
      "y": 2880
    }
  },
  {
    "id": "elven_ranger_node_075",
    "name": "Elven Ranger Node 75",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 75,
    "tier": 15,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_071"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_075.png",
    "position": {
      "x": 380,
      "y": 2740
    }
  },
  {
    "id": "elven_ranger_node_076",
    "name": "Elven Ranger Node 76",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 76,
    "tier": 16,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_072"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_076.png",
    "position": {
      "x": 640,
      "y": 2460
    }
  },
  {
    "id": "elven_ranger_node_077",
    "name": "Elven Ranger Node 77",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 77,
    "tier": 16,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_073"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_077.png",
    "position": {
      "x": 900,
      "y": 2460
    }
  },
  {
    "id": "elven_ranger_node_078",
    "name": "Elven Ranger Node 78",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 78,
    "tier": 16,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_074"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_078.png",
    "position": {
      "x": 120,
      "y": 3020
    }
  },
  {
    "id": "elven_ranger_node_079",
    "name": "Elven Ranger Node 79",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 79,
    "tier": 16,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_075"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_079.png",
    "position": {
      "x": 380,
      "y": 2880
    }
  },
  {
    "id": "elven_ranger_node_080",
    "name": "Elven Ranger Node 80",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 80,
    "tier": 16,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_076"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_080.png",
    "position": {
      "x": 640,
      "y": 2600
    }
  },
  {
    "id": "elven_ranger_node_081",
    "name": "Elven Ranger Node 81",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 81,
    "tier": 17,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_077"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_081.png",
    "position": {
      "x": 900,
      "y": 2600
    }
  },
  {
    "id": "elven_ranger_node_082",
    "name": "Elven Ranger Node 82",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 82,
    "tier": 17,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_078"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_082.png",
    "position": {
      "x": 120,
      "y": 3160
    }
  },
  {
    "id": "elven_ranger_node_083",
    "name": "Elven Ranger Node 83",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 83,
    "tier": 17,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_079"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_083.png",
    "position": {
      "x": 380,
      "y": 3020
    }
  },
  {
    "id": "elven_ranger_node_084",
    "name": "Elven Ranger Node 84",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 84,
    "tier": 17,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_080"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_084.png",
    "position": {
      "x": 640,
      "y": 2740
    }
  },
  {
    "id": "elven_ranger_node_085",
    "name": "Elven Ranger Node 85",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 85,
    "tier": 17,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_081"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_085.png",
    "position": {
      "x": 900,
      "y": 2740
    }
  },
  {
    "id": "elven_ranger_node_086",
    "name": "Elven Ranger Node 86",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 86,
    "tier": 18,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_082"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_086.png",
    "position": {
      "x": 120,
      "y": 3300
    }
  },
  {
    "id": "elven_ranger_node_087",
    "name": "Elven Ranger Node 87",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 87,
    "tier": 18,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_083"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_087.png",
    "position": {
      "x": 380,
      "y": 3160
    }
  },
  {
    "id": "elven_ranger_node_088",
    "name": "Elven Ranger Node 88",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 88,
    "tier": 18,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_084"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_088.png",
    "position": {
      "x": 640,
      "y": 2880
    }
  },
  {
    "id": "elven_ranger_node_089",
    "name": "Elven Ranger Node 89",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 89,
    "tier": 18,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_085"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_089.png",
    "position": {
      "x": 900,
      "y": 2880
    }
  },
  {
    "id": "elven_ranger_node_090",
    "name": "Elven Ranger Node 90",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 90,
    "tier": 18,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_086"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_090.png",
    "position": {
      "x": 120,
      "y": 3440
    }
  },
  {
    "id": "elven_ranger_node_091",
    "name": "Elven Ranger Node 91",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 91,
    "tier": 19,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_087"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_091.png",
    "position": {
      "x": 380,
      "y": 3300
    }
  },
  {
    "id": "elven_ranger_node_092",
    "name": "Elven Ranger Node 92",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 92,
    "tier": 19,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_088"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_092.png",
    "position": {
      "x": 640,
      "y": 3020
    }
  },
  {
    "id": "elven_ranger_node_093",
    "name": "Elven Ranger Node 93",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 93,
    "tier": 19,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_089"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_093.png",
    "position": {
      "x": 900,
      "y": 3020
    }
  },
  {
    "id": "elven_ranger_node_094",
    "name": "Elven Ranger Node 94",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 94,
    "tier": 19,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_090"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_094.png",
    "position": {
      "x": 120,
      "y": 3580
    }
  },
  {
    "id": "elven_ranger_node_095",
    "name": "Elven Ranger Node 95",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 95,
    "tier": 19,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_091"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_095.png",
    "position": {
      "x": 380,
      "y": 3440
    }
  },
  {
    "id": "elven_ranger_node_096",
    "name": "Elven Ranger Node 96",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 96,
    "tier": 20,
    "branch": "Wilds Mastery",
    "requires": [
      "elven_ranger_node_092"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_096.png",
    "position": {
      "x": 640,
      "y": 3160
    }
  },
  {
    "id": "elven_ranger_node_097",
    "name": "Elven Ranger Node 97",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 97,
    "tier": 20,
    "branch": "Archery Elite",
    "requires": [
      "elven_ranger_node_093"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_097.png",
    "position": {
      "x": 900,
      "y": 3160
    }
  },
  {
    "id": "elven_ranger_node_098",
    "name": "Elven Ranger Node 98",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 98,
    "tier": 20,
    "branch": "Wilds",
    "requires": [
      "elven_ranger_node_094"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_098.png",
    "position": {
      "x": 120,
      "y": 3720
    }
  },
  {
    "id": "elven_ranger_node_099",
    "name": "Elven Ranger Node 99",
    "description": "Placeholder node for Elven Ranger. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 99,
    "tier": 20,
    "branch": "Archery",
    "requires": [
      "elven_ranger_node_095"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/elven_ranger/elven_ranger_node_099.png",
    "position": {
      "x": 380,
      "y": 3580
    }
  }
] as SkillNodeTemplate[]
