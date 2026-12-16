import type { SkillNodeTemplate } from "../../models/skillNode"

// Summoner skill tree definition.
// Authoring guide: edit names/descriptions/costs/prereqs/positions/images here.
// - id: stable unique id (do not rename once referenced)
// - effect: connects to existing ability/stat systems
// - requires: prerequisite node ids
// - position: {x,y} layout coordinates for the skill tree canvas
// - implementationStatus: "implemented" | "placeholder" (placeholders cannot be learned)
export const summonerTree: SkillNodeTemplate[] = [
  {
    "id": "raven",
    "name": "Raven",
    "description": "A raven strike that may blind the target. Learned at level 1.",
    "cost": 0,
    "maxRank": 1,
    "minLevel": 1,
    "tier": 0,
    "branch": "Summoning",
    "effect": {
      "type": "ability",
      "abilityId": "raven"
    },
    "effectDescription": "Grants ability: raven",
    "category": "starter",
    "implementationStatus": "implemented",
    "imagePath": "/skills/summoner/raven.png",
    "position": {
      "x": 120,
      "y": 80
    }
  },
  {
    "id": "spirit_wolf",
    "name": "Spirit Wolf",
    "description": "Calls a spirit to rend the enemy. Higher ranks hit harder.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 1,
    "tier": 1,
    "branch": "Summoning",
    "effect": {
      "type": "ability",
      "abilityId": "spirit_wolf",
      "rankedAbilityIds": [
        "spirit_wolf",
        "spirit_wolf_ii",
        "spirit_wolf_ii"
      ]
    },
    "effectDescription": "Grants ability: spirit_wolf / spirit_wolf_ii / spirit_wolf_ii",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/summoner/spirit_wolf.png",
    "position": {
      "x": 120,
      "y": 220
    }
  },
  {
    "id": "summoner_vigor",
    "name": "Shared Vigor",
    "description": "Increases maximum HP. Scaling improves each rank.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 2,
    "tier": 2,
    "branch": "Bond",
    "effect": {
      "type": "stat",
      "stat": "maxHp",
      "value": 8,
      "perRank": 4
    },
    "effectDescription": "MAXHP +8 (+4/rank)",
    "category": "passive",
    "implementationStatus": "implemented",
    "imagePath": "/skills/summoner/summoner_vigor.png",
    "position": {
      "x": 380,
      "y": 360
    }
  },
  {
    "id": "summoner_focus",
    "name": "Summoning Focus",
    "description": "Increases attack. Scaling improves each rank.",
    "cost": 1,
    "maxRank": 3,
    "minLevel": 2,
    "tier": 2,
    "branch": "Bond",
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 3,
      "perRank": 2
    },
    "effectDescription": "ATTACK +3 (+2/rank)",
    "category": "passive",
    "implementationStatus": "implemented",
    "imagePath": "/skills/summoner/summoner_focus.png",
    "position": {
      "x": 380,
      "y": 360
    }
  },
  {
    "id": "ifrit",
    "name": "Ifrit",
    "description": "Summons a lord of flame.",
    "cost": 2,
    "maxRank": 1,
    "minLevel": 4,
    "tier": 3,
    "branch": "Summoning",
    "requires": [
      "spirit_wolf"
    ],
    "effect": {
      "type": "ability",
      "abilityId": "ifrit"
    },
    "effectDescription": "Grants ability: ifrit",
    "category": "active",
    "implementationStatus": "implemented",
    "imagePath": "/skills/summoner/ifrit.png",
    "position": {
      "x": 120,
      "y": 500
    }
  },
  {
    "id": "summoner_evolution_25",
    "name": "Summoner Evolution 25",
    "description": "Placeholder evolution milestone for Summoner at level 25. Define class evolution details here.",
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
    "imagePath": "/skills/summoner/summoner_evolution_25.png",
    "position": {
      "x": 1160,
      "y": 500
    },
    "evolution": {
      "label": "Evolution 25"
    }
  },
  {
    "id": "summoner_evolution_50",
    "name": "Summoner Evolution 50",
    "description": "Placeholder evolution milestone for Summoner at level 50. Define class evolution details here.",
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
    "imagePath": "/skills/summoner/summoner_evolution_50.png",
    "position": {
      "x": 1160,
      "y": 920
    },
    "evolution": {
      "label": "Evolution 50"
    }
  },
  {
    "id": "summoner_evolution_75",
    "name": "Summoner Evolution 75",
    "description": "Placeholder evolution milestone for Summoner at level 75. Define class evolution details here.",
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
    "imagePath": "/skills/summoner/summoner_evolution_75.png",
    "position": {
      "x": 1160,
      "y": 1340
    },
    "evolution": {
      "label": "Evolution 75"
    }
  },
  {
    "id": "summoner_evolution_99",
    "name": "Summoner Evolution 99",
    "description": "Placeholder evolution milestone for Summoner at level 99. Define class evolution details here.",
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
    "imagePath": "/skills/summoner/summoner_evolution_99.png",
    "position": {
      "x": 1160,
      "y": 1760
    },
    "evolution": {
      "label": "Evolution 99"
    }
  },
  {
    "id": "summoner_node_010",
    "name": "Summoner Node 10",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 10,
    "tier": 2,
    "branch": "Summoning",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_010.png",
    "position": {
      "x": 120,
      "y": 640
    }
  },
  {
    "id": "summoner_node_011",
    "name": "Summoner Node 11",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 11,
    "tier": 3,
    "branch": "Bond",
    "requires": [
      "summoner_focus"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_011.png",
    "position": {
      "x": 380,
      "y": 500
    }
  },
  {
    "id": "summoner_node_012",
    "name": "Summoner Node 12",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 12,
    "tier": 3,
    "branch": "Summoning Mastery",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_012.png",
    "position": {
      "x": 640,
      "y": 220
    }
  },
  {
    "id": "summoner_node_013",
    "name": "Summoner Node 13",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 13,
    "tier": 3,
    "branch": "Bond Elite",
    "requires": [],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_013.png",
    "position": {
      "x": 900,
      "y": 220
    }
  },
  {
    "id": "summoner_node_014",
    "name": "Summoner Node 14",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 14,
    "tier": 3,
    "branch": "Summoning",
    "requires": [
      "summoner_node_010"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_014.png",
    "position": {
      "x": 120,
      "y": 780
    }
  },
  {
    "id": "summoner_node_015",
    "name": "Summoner Node 15",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 15,
    "tier": 3,
    "branch": "Bond",
    "requires": [
      "summoner_node_011"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_015.png",
    "position": {
      "x": 380,
      "y": 640
    }
  },
  {
    "id": "summoner_node_016",
    "name": "Summoner Node 16",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 16,
    "tier": 4,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_012"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_016.png",
    "position": {
      "x": 640,
      "y": 360
    }
  },
  {
    "id": "summoner_node_017",
    "name": "Summoner Node 17",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 17,
    "tier": 4,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_013"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_017.png",
    "position": {
      "x": 900,
      "y": 360
    }
  },
  {
    "id": "summoner_node_018",
    "name": "Summoner Node 18",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 18,
    "tier": 4,
    "branch": "Summoning",
    "requires": [
      "summoner_node_014"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_018.png",
    "position": {
      "x": 120,
      "y": 920
    }
  },
  {
    "id": "summoner_node_019",
    "name": "Summoner Node 19",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 19,
    "tier": 4,
    "branch": "Bond",
    "requires": [
      "summoner_node_015"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_019.png",
    "position": {
      "x": 380,
      "y": 780
    }
  },
  {
    "id": "summoner_node_020",
    "name": "Summoner Node 20",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 20,
    "tier": 4,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_016"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_020.png",
    "position": {
      "x": 640,
      "y": 500
    }
  },
  {
    "id": "summoner_node_021",
    "name": "Summoner Node 21",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 21,
    "tier": 5,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_017"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_021.png",
    "position": {
      "x": 900,
      "y": 500
    }
  },
  {
    "id": "summoner_node_022",
    "name": "Summoner Node 22",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 22,
    "tier": 5,
    "branch": "Summoning",
    "requires": [
      "summoner_node_018"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_022.png",
    "position": {
      "x": 120,
      "y": 1060
    }
  },
  {
    "id": "summoner_node_023",
    "name": "Summoner Node 23",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 23,
    "tier": 5,
    "branch": "Bond",
    "requires": [
      "summoner_node_019"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_023.png",
    "position": {
      "x": 380,
      "y": 920
    }
  },
  {
    "id": "summoner_node_024",
    "name": "Summoner Node 24",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 24,
    "tier": 5,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_020"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_024.png",
    "position": {
      "x": 640,
      "y": 640
    }
  },
  {
    "id": "summoner_node_025",
    "name": "Summoner Node 25",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 25,
    "tier": 5,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_021"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_025.png",
    "position": {
      "x": 900,
      "y": 640
    }
  },
  {
    "id": "summoner_node_026",
    "name": "Summoner Node 26",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 26,
    "tier": 6,
    "branch": "Summoning",
    "requires": [
      "summoner_node_022"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_026.png",
    "position": {
      "x": 120,
      "y": 1200
    }
  },
  {
    "id": "summoner_node_027",
    "name": "Summoner Node 27",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Bond",
    "requires": [
      "summoner_node_023"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_027.png",
    "position": {
      "x": 380,
      "y": 1060
    }
  },
  {
    "id": "summoner_node_028",
    "name": "Summoner Node 28",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 27,
    "tier": 6,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_024"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_028.png",
    "position": {
      "x": 640,
      "y": 780
    }
  },
  {
    "id": "summoner_node_029",
    "name": "Summoner Node 29",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 29,
    "tier": 6,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_025"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_029.png",
    "position": {
      "x": 900,
      "y": 780
    }
  },
  {
    "id": "summoner_node_030",
    "name": "Summoner Node 30",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 30,
    "tier": 6,
    "branch": "Summoning",
    "requires": [
      "summoner_node_026"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_030.png",
    "position": {
      "x": 120,
      "y": 1340
    }
  },
  {
    "id": "summoner_node_031",
    "name": "Summoner Node 31",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 31,
    "tier": 7,
    "branch": "Bond",
    "requires": [
      "summoner_node_027"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_031.png",
    "position": {
      "x": 380,
      "y": 1200
    }
  },
  {
    "id": "summoner_node_032",
    "name": "Summoner Node 32",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 32,
    "tier": 7,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_028"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_032.png",
    "position": {
      "x": 640,
      "y": 920
    }
  },
  {
    "id": "summoner_node_033",
    "name": "Summoner Node 33",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 33,
    "tier": 7,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_029"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_033.png",
    "position": {
      "x": 900,
      "y": 920
    }
  },
  {
    "id": "summoner_node_034",
    "name": "Summoner Node 34",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 34,
    "tier": 7,
    "branch": "Summoning",
    "requires": [
      "summoner_node_030"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_034.png",
    "position": {
      "x": 120,
      "y": 1480
    }
  },
  {
    "id": "summoner_node_035",
    "name": "Summoner Node 35",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 35,
    "tier": 7,
    "branch": "Bond",
    "requires": [
      "summoner_node_031"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_035.png",
    "position": {
      "x": 380,
      "y": 1340
    }
  },
  {
    "id": "summoner_node_036",
    "name": "Summoner Node 36",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 36,
    "tier": 8,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_032"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_036.png",
    "position": {
      "x": 640,
      "y": 1060
    }
  },
  {
    "id": "summoner_node_037",
    "name": "Summoner Node 37",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 37,
    "tier": 8,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_033"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_037.png",
    "position": {
      "x": 900,
      "y": 1060
    }
  },
  {
    "id": "summoner_node_038",
    "name": "Summoner Node 38",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 38,
    "tier": 8,
    "branch": "Summoning",
    "requires": [
      "summoner_node_034"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_038.png",
    "position": {
      "x": 120,
      "y": 1620
    }
  },
  {
    "id": "summoner_node_039",
    "name": "Summoner Node 39",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 39,
    "tier": 8,
    "branch": "Bond",
    "requires": [
      "summoner_node_035"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_039.png",
    "position": {
      "x": 380,
      "y": 1480
    }
  },
  {
    "id": "summoner_node_040",
    "name": "Summoner Node 40",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 40,
    "tier": 8,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_036"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_040.png",
    "position": {
      "x": 640,
      "y": 1200
    }
  },
  {
    "id": "summoner_node_041",
    "name": "Summoner Node 41",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 41,
    "tier": 9,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_037"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_041.png",
    "position": {
      "x": 900,
      "y": 1200
    }
  },
  {
    "id": "summoner_node_042",
    "name": "Summoner Node 42",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 42,
    "tier": 9,
    "branch": "Summoning",
    "requires": [
      "summoner_node_038"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_042.png",
    "position": {
      "x": 120,
      "y": 1760
    }
  },
  {
    "id": "summoner_node_043",
    "name": "Summoner Node 43",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 43,
    "tier": 9,
    "branch": "Bond",
    "requires": [
      "summoner_node_039"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_043.png",
    "position": {
      "x": 380,
      "y": 1620
    }
  },
  {
    "id": "summoner_node_044",
    "name": "Summoner Node 44",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 44,
    "tier": 9,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_040"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_044.png",
    "position": {
      "x": 640,
      "y": 1340
    }
  },
  {
    "id": "summoner_node_045",
    "name": "Summoner Node 45",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 45,
    "tier": 9,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_041"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_045.png",
    "position": {
      "x": 900,
      "y": 1340
    }
  },
  {
    "id": "summoner_node_046",
    "name": "Summoner Node 46",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 46,
    "tier": 10,
    "branch": "Summoning",
    "requires": [
      "summoner_node_042"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_046.png",
    "position": {
      "x": 120,
      "y": 1900
    }
  },
  {
    "id": "summoner_node_047",
    "name": "Summoner Node 47",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 47,
    "tier": 10,
    "branch": "Bond",
    "requires": [
      "summoner_node_043"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_047.png",
    "position": {
      "x": 380,
      "y": 1760
    }
  },
  {
    "id": "summoner_node_048",
    "name": "Summoner Node 48",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 48,
    "tier": 10,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_044"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_048.png",
    "position": {
      "x": 640,
      "y": 1480
    }
  },
  {
    "id": "summoner_node_049",
    "name": "Summoner Node 49",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 49,
    "tier": 10,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_045"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_049.png",
    "position": {
      "x": 900,
      "y": 1480
    }
  },
  {
    "id": "summoner_node_050",
    "name": "Summoner Node 50",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 50,
    "tier": 10,
    "branch": "Summoning",
    "requires": [
      "summoner_node_046"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_050.png",
    "position": {
      "x": 120,
      "y": 2040
    }
  },
  {
    "id": "summoner_node_051",
    "name": "Summoner Node 51",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 51,
    "tier": 11,
    "branch": "Bond",
    "requires": [
      "summoner_node_047"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_051.png",
    "position": {
      "x": 380,
      "y": 1900
    }
  },
  {
    "id": "summoner_node_052",
    "name": "Summoner Node 52",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 52,
    "tier": 11,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_048"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_052.png",
    "position": {
      "x": 640,
      "y": 1620
    }
  },
  {
    "id": "summoner_node_053",
    "name": "Summoner Node 53",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 53,
    "tier": 11,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_049"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_053.png",
    "position": {
      "x": 900,
      "y": 1620
    }
  },
  {
    "id": "summoner_node_054",
    "name": "Summoner Node 54",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Summoning",
    "requires": [
      "summoner_node_050"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_054.png",
    "position": {
      "x": 120,
      "y": 2180
    }
  },
  {
    "id": "summoner_node_055",
    "name": "Summoner Node 55",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 54,
    "tier": 11,
    "branch": "Bond",
    "requires": [
      "summoner_node_051"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_055.png",
    "position": {
      "x": 380,
      "y": 2040
    }
  },
  {
    "id": "summoner_node_056",
    "name": "Summoner Node 56",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 56,
    "tier": 12,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_052"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_056.png",
    "position": {
      "x": 640,
      "y": 1760
    }
  },
  {
    "id": "summoner_node_057",
    "name": "Summoner Node 57",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 57,
    "tier": 12,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_053"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_057.png",
    "position": {
      "x": 900,
      "y": 1760
    }
  },
  {
    "id": "summoner_node_058",
    "name": "Summoner Node 58",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 58,
    "tier": 12,
    "branch": "Summoning",
    "requires": [
      "summoner_node_054"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_058.png",
    "position": {
      "x": 120,
      "y": 2320
    }
  },
  {
    "id": "summoner_node_059",
    "name": "Summoner Node 59",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Bond",
    "requires": [
      "summoner_node_055"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_059.png",
    "position": {
      "x": 380,
      "y": 2180
    }
  },
  {
    "id": "summoner_node_060",
    "name": "Summoner Node 60",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 59,
    "tier": 12,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_056"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_060.png",
    "position": {
      "x": 640,
      "y": 1900
    }
  },
  {
    "id": "summoner_node_061",
    "name": "Summoner Node 61",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 61,
    "tier": 13,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_057"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_061.png",
    "position": {
      "x": 900,
      "y": 1900
    }
  },
  {
    "id": "summoner_node_062",
    "name": "Summoner Node 62",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 62,
    "tier": 13,
    "branch": "Summoning",
    "requires": [
      "summoner_node_058"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_062.png",
    "position": {
      "x": 120,
      "y": 2460
    }
  },
  {
    "id": "summoner_node_063",
    "name": "Summoner Node 63",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 63,
    "tier": 13,
    "branch": "Bond",
    "requires": [
      "summoner_node_059"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_063.png",
    "position": {
      "x": 380,
      "y": 2320
    }
  },
  {
    "id": "summoner_node_064",
    "name": "Summoner Node 64",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 64,
    "tier": 13,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_060"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_064.png",
    "position": {
      "x": 640,
      "y": 2040
    }
  },
  {
    "id": "summoner_node_065",
    "name": "Summoner Node 65",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 65,
    "tier": 13,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_061"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_065.png",
    "position": {
      "x": 900,
      "y": 2040
    }
  },
  {
    "id": "summoner_node_066",
    "name": "Summoner Node 66",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 66,
    "tier": 14,
    "branch": "Summoning",
    "requires": [
      "summoner_node_062"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_066.png",
    "position": {
      "x": 120,
      "y": 2600
    }
  },
  {
    "id": "summoner_node_067",
    "name": "Summoner Node 67",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 67,
    "tier": 14,
    "branch": "Bond",
    "requires": [
      "summoner_node_063"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_067.png",
    "position": {
      "x": 380,
      "y": 2460
    }
  },
  {
    "id": "summoner_node_068",
    "name": "Summoner Node 68",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 68,
    "tier": 14,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_064"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_068.png",
    "position": {
      "x": 640,
      "y": 2180
    }
  },
  {
    "id": "summoner_node_069",
    "name": "Summoner Node 69",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 69,
    "tier": 14,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_065"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_069.png",
    "position": {
      "x": 900,
      "y": 2180
    }
  },
  {
    "id": "summoner_node_070",
    "name": "Summoner Node 70",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 70,
    "tier": 14,
    "branch": "Summoning",
    "requires": [
      "summoner_node_066"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_070.png",
    "position": {
      "x": 120,
      "y": 2740
    }
  },
  {
    "id": "summoner_node_071",
    "name": "Summoner Node 71",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 71,
    "tier": 15,
    "branch": "Bond",
    "requires": [
      "summoner_node_067"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_071.png",
    "position": {
      "x": 380,
      "y": 2600
    }
  },
  {
    "id": "summoner_node_072",
    "name": "Summoner Node 72",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 72,
    "tier": 15,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_068"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_072.png",
    "position": {
      "x": 640,
      "y": 2320
    }
  },
  {
    "id": "summoner_node_073",
    "name": "Summoner Node 73",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 73,
    "tier": 15,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_069"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_073.png",
    "position": {
      "x": 900,
      "y": 2320
    }
  },
  {
    "id": "summoner_node_074",
    "name": "Summoner Node 74",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 74,
    "tier": 15,
    "branch": "Summoning",
    "requires": [
      "summoner_node_070"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_074.png",
    "position": {
      "x": 120,
      "y": 2880
    }
  },
  {
    "id": "summoner_node_075",
    "name": "Summoner Node 75",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 75,
    "tier": 15,
    "branch": "Bond",
    "requires": [
      "summoner_node_071"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_075.png",
    "position": {
      "x": 380,
      "y": 2740
    }
  },
  {
    "id": "summoner_node_076",
    "name": "Summoner Node 76",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 76,
    "tier": 16,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_072"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_076.png",
    "position": {
      "x": 640,
      "y": 2460
    }
  },
  {
    "id": "summoner_node_077",
    "name": "Summoner Node 77",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 77,
    "tier": 16,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_073"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_077.png",
    "position": {
      "x": 900,
      "y": 2460
    }
  },
  {
    "id": "summoner_node_078",
    "name": "Summoner Node 78",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 78,
    "tier": 16,
    "branch": "Summoning",
    "requires": [
      "summoner_node_074"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_078.png",
    "position": {
      "x": 120,
      "y": 3020
    }
  },
  {
    "id": "summoner_node_079",
    "name": "Summoner Node 79",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 79,
    "tier": 16,
    "branch": "Bond",
    "requires": [
      "summoner_node_075"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_079.png",
    "position": {
      "x": 380,
      "y": 2880
    }
  },
  {
    "id": "summoner_node_080",
    "name": "Summoner Node 80",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 80,
    "tier": 16,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_076"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_080.png",
    "position": {
      "x": 640,
      "y": 2600
    }
  },
  {
    "id": "summoner_node_081",
    "name": "Summoner Node 81",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 81,
    "tier": 17,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_077"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_081.png",
    "position": {
      "x": 900,
      "y": 2600
    }
  },
  {
    "id": "summoner_node_082",
    "name": "Summoner Node 82",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 82,
    "tier": 17,
    "branch": "Summoning",
    "requires": [
      "summoner_node_078"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_082.png",
    "position": {
      "x": 120,
      "y": 3160
    }
  },
  {
    "id": "summoner_node_083",
    "name": "Summoner Node 83",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 83,
    "tier": 17,
    "branch": "Bond",
    "requires": [
      "summoner_node_079"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_083.png",
    "position": {
      "x": 380,
      "y": 3020
    }
  },
  {
    "id": "summoner_node_084",
    "name": "Summoner Node 84",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 84,
    "tier": 17,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_080"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_084.png",
    "position": {
      "x": 640,
      "y": 2740
    }
  },
  {
    "id": "summoner_node_085",
    "name": "Summoner Node 85",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 85,
    "tier": 17,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_081"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_085.png",
    "position": {
      "x": 900,
      "y": 2740
    }
  },
  {
    "id": "summoner_node_086",
    "name": "Summoner Node 86",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 86,
    "tier": 18,
    "branch": "Summoning",
    "requires": [
      "summoner_node_082"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_086.png",
    "position": {
      "x": 120,
      "y": 3300
    }
  },
  {
    "id": "summoner_node_087",
    "name": "Summoner Node 87",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 87,
    "tier": 18,
    "branch": "Bond",
    "requires": [
      "summoner_node_083"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_087.png",
    "position": {
      "x": 380,
      "y": 3160
    }
  },
  {
    "id": "summoner_node_088",
    "name": "Summoner Node 88",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 88,
    "tier": 18,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_084"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_088.png",
    "position": {
      "x": 640,
      "y": 2880
    }
  },
  {
    "id": "summoner_node_089",
    "name": "Summoner Node 89",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 89,
    "tier": 18,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_085"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_089.png",
    "position": {
      "x": 900,
      "y": 2880
    }
  },
  {
    "id": "summoner_node_090",
    "name": "Summoner Node 90",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 90,
    "tier": 18,
    "branch": "Summoning",
    "requires": [
      "summoner_node_086"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_090.png",
    "position": {
      "x": 120,
      "y": 3440
    }
  },
  {
    "id": "summoner_node_091",
    "name": "Summoner Node 91",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 91,
    "tier": 19,
    "branch": "Bond",
    "requires": [
      "summoner_node_087"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_091.png",
    "position": {
      "x": 380,
      "y": 3300
    }
  },
  {
    "id": "summoner_node_092",
    "name": "Summoner Node 92",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 92,
    "tier": 19,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_088"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_092.png",
    "position": {
      "x": 640,
      "y": 3020
    }
  },
  {
    "id": "summoner_node_093",
    "name": "Summoner Node 93",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 93,
    "tier": 19,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_089"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_093.png",
    "position": {
      "x": 900,
      "y": 3020
    }
  },
  {
    "id": "summoner_node_094",
    "name": "Summoner Node 94",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 94,
    "tier": 19,
    "branch": "Summoning",
    "requires": [
      "summoner_node_090"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_094.png",
    "position": {
      "x": 120,
      "y": 3580
    }
  },
  {
    "id": "summoner_node_095",
    "name": "Summoner Node 95",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 95,
    "tier": 19,
    "branch": "Bond",
    "requires": [
      "summoner_node_091"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_095.png",
    "position": {
      "x": 380,
      "y": 3440
    }
  },
  {
    "id": "summoner_node_096",
    "name": "Summoner Node 96",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 96,
    "tier": 20,
    "branch": "Summoning Mastery",
    "requires": [
      "summoner_node_092"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_096.png",
    "position": {
      "x": 640,
      "y": 3160
    }
  },
  {
    "id": "summoner_node_097",
    "name": "Summoner Node 97",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 97,
    "tier": 20,
    "branch": "Bond Elite",
    "requires": [
      "summoner_node_093"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_097.png",
    "position": {
      "x": 900,
      "y": 3160
    }
  },
  {
    "id": "summoner_node_098",
    "name": "Summoner Node 98",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 98,
    "tier": 20,
    "branch": "Summoning",
    "requires": [
      "summoner_node_094"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_098.png",
    "position": {
      "x": 120,
      "y": 3720
    }
  },
  {
    "id": "summoner_node_099",
    "name": "Summoner Node 99",
    "description": "Placeholder node for Summoner. Customize this skill in the class tree definition.",
    "effectDescription": "Placeholder. Define effect and connect to an ability/stat when implemented.",
    "cost": 1,
    "maxRank": 1,
    "minLevel": 99,
    "tier": 20,
    "branch": "Bond",
    "requires": [
      "summoner_node_095"
    ],
    "effect": {
      "type": "stat",
      "stat": "attack",
      "value": 0
    },
    "category": "placeholder",
    "implementationStatus": "placeholder",
    "imagePath": "/skills/summoner/summoner_node_099.png",
    "position": {
      "x": 380,
      "y": 3580
    }
  }
] as SkillNodeTemplate[]
