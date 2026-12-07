export type EnvironmentalRegion = {
  left: number
  top: number
  width: number
  height: number
}

export type EnvironmentalObjectId =
  | "twell-windmills"
  | "twell-fountain"
  | "twell-welcome-sign"
  | "weapon-shop-stone"
  | "inn-hearth"
  | "inn-crest"
  | "mayors-papers"
  | "mayors-book"
  | "garrick-home"
  | "tavern-shelves"
  | "tavern-alcove"

export type BackgroundFit =
  | "cover"
  | "contain"

export type EnvironmentalObjectDefinition = {
  id: EnvironmentalObjectId
  backgroundId: string
  backgroundImage: string
  imageWidth: number
  imageHeight: number
  fit: BackgroundFit
  region: EnvironmentalRegion
  name: string
  prompt: string
  description: string
  firstTimeDescription?: string
}

export const ENVIRONMENTAL_OBJECTS: Readonly<
  Record<
    EnvironmentalObjectId,
    EnvironmentalObjectDefinition
  >
> = {
  "twell-windmills": {
    id: "twell-windmills",
    backgroundId: "twell",
    backgroundImage: "/Twell.png",
    imageWidth: 1536,
    imageHeight: 1024,
    fit: "cover",
    region: {
      left: 0.16,
      top: 0.14,
      width: 0.13,
      height: 0.19
    },
    name: "Windmill Row",
    prompt: "First Windmill of Twell",
    description:
      "The sails keep turning even when the path below them is still. Flour dust hangs in the warm air, and the whole row seems to breathe with the hill.",
    firstTimeDescription:
      "You watch the blades turn above Twell. The rhythm is older than any mayor, and the millers swear it has never once stopped."
  },
  "twell-fountain": {
    id: "twell-fountain",
    backgroundId: "twell",
    backgroundImage: "/Twell.png",
    imageWidth: 1536,
    imageHeight: 1024,
    fit: "cover",
    region: {
      left: 0.42,
      top: 0.59,
      width: 0.09,
      height: 0.13
    },
    name: "Square Fountain",
    prompt: "Listen to the fountain",
    description:
      "Water slips over the carved rim in two thin threads. Coins glint beneath the surface, small wishes kept by the square.",
    firstTimeDescription:
      "You pause by the fountain. Travelers say a coin dropped here returns home faster than the traveler does."
  },
    "twell-welcome-sign": {
    id: "twell-welcome-sign",
    backgroundId: "twell",
    backgroundImage: "/Twell.png",
    imageWidth: 2536,
    imageHeight: 2024,
    fit: "cover",
    region: {
      left: 0.09,
      top: 0.57,
      width: 0.14,
      height: 0.14
    },
    name: "Twell-Welcome-Sign",
    prompt: "Examine Twell Sign",
    description:
      "Twell.  The Wind's Embrace",
    firstTimeDescription:
      "Welcome home.  Home to each of your heroes at one point, the heroes now find themselves back in the peaceful rural hill town."
  },
  "weapon-shop-stone": {
    id: "weapon-shop-stone",
    backgroundId: "weaponShop",
    backgroundImage: "/WeaponShop.png",
    imageWidth: 1536,
    imageHeight: 1024,
    fit: "contain",
    region: {
      left: 0.8,
      top: 0.44,
      width: 0.11,
      height: 0.19
    },
    name: "Twellian Stone Display",
    prompt: "Examine the stone display",
    description:
      "The stone rests on worn velvet, its surface catching the lamplight. Cleo has arranged the relics as though each one were a story waiting to be told.",
    firstTimeDescription:
      "You study the display beside Cleo's counter. She notices your interest and smiles, but says nothing."
  },
  "inn-hearth": {
    id: "inn-hearth",
    backgroundId: "inn",
    backgroundImage: "/TwellInn.png",
    imageWidth: 1536,
    imageHeight: 1024,
    fit: "cover",
    region: {
      left: 0.09,
      top: 0.55,
      width: 0.1,
      height: 0.19
    },
    name: "Inn Hearth",
    prompt: "Warm yourself by the hearth",
    description:
      "The fire cracks softly beneath the blackened mantel. A circle of chairs faces it, each one worn smooth by travelers who needed a quiet place to land.",
    firstTimeDescription:
      "You stand before the hearth. For a moment the noise of the common room fades, and the fire sounds almost like a voice."
  },
    "inn-crest": {
    id: "inn-crest",
    backgroundId: "inn",
    backgroundImage: "/TwellInn.png",
    imageWidth: 1536,
    imageHeight: 1024,
    fit: "cover",
    region: {
      left: 0.09,
      top: 0.15,
      width: 0.1,
      height: 0.19
    },
    name: "Inn Crest",
    prompt: "Twell Crest",
    description:
      "There is something carved into the wood.  Find Garrick.",
    firstTimeDescription:
      "The Twell Crest.  The people of twell are a kind people who have gone to battle to defend their neighbors and who have supplied grain to the regions for as long as can be remembered."
  },
      "mayors-papers": {
    id: "mayors-papers",
    backgroundId: "mayor",
    backgroundImage: "/ MayorsOffice.png",
    imageWidth: 1536,
    imageHeight: 1024,
    fit: "cover",
    region: {
      left: 0.67,
      top: 0.53,
      width: 0.12,
      height: 0.1
    },
    name: "Mayor's Notes",
    prompt: "Mayor's Notes",
    description:
      "You catch a glimpse of the Mayor's notes. 'Northern Alliance' is all you can make out",
    firstTimeDescription:
      "You really shouldn't be looking at this"
},
      "mayors-book": {
    id: "mayors-book",
    backgroundId: "mayor",
    backgroundImage: "/ MayorsOffice.png",
    imageWidth: 1536,
    imageHeight: 1024,
    fit: "cover",
    region: {
      left: 0.13,
      top: 0.73,
      width: 0.14,
      height: 0.1
    },
    name: "History of Twell",
    prompt: "The Twell Tradition",
    description:
      "For generations, the fertile hills of Twell have fed the kingdoms of the realm. From its golden fields and tireless windmills comes the greater share of the world's grain. Its people are hearty farmers, humble in their prosperity and steadfast in their devotion to their brethren. Though peaceful by nature, the people of Twell have never shied away from the call to arms. During the great war of ages past, its farmers laid down their scythes and marched beside their neighbors, earning a place of honor in the histories of the realm. Yet there are passages missing from the chronicles of those years. The oldest families of Twell speak little of what transpired beneath these hills, and some maintain that the town's greatest contribution to the world was neither its grain nor its courage, but something entrusted to its people long ago. What became of it remains unwritten.",
    firstTimeDescription:
      "You pick up the leather bound book, not a spec of dust upon it."
},
      "garrick-home": {
    id: "garrick-home",
    backgroundId: "windmillRow",
    backgroundImage: "/WindmillRow.png",
    imageWidth: 1536,
    imageHeight: 1024,
    fit: "cover",
    region: {
      left: 0.79,
      top: 0.11,
      width: 0.14,
      height: 0.3
    },
    name: "Garrick Residence",
    prompt: "Home of Miller Garrick",
    description:
      "The Miller is not at home.",
    firstTimeDescription:
      "This is the home of Miller Garrick."
},
      "tavern-shelves": {
    id: "tavern-shelves",
    backgroundId: "tavern",
    backgroundImage: "/TavernInterior.png",
    imageWidth: 1536,
    imageHeight: 1024,
    fit: "cover",
    region: {
      left: 0.67,
      top: 0.36,
      width: 0.09,
      height: 0.2
    },
    name: "Tavern Shelf",
    prompt: "Tavern Spirits",
    description:
      "Many of these spirits come from the grains and vineyards of the region. The fertile lands have kept Twell from seeing famin for ages",
    firstTimeDescription:
      "A number of fine looking spirits line the shelves."
},
      "tavern-alcove": {
    id: "tavern-alcove",
    backgroundId: "tavern",
    backgroundImage: "/TavernInterior.png",
    imageWidth: 1536,
    imageHeight: 1024,
    fit: "cover",
    region: {
      left: 0.19,
      top: 0.13,
      width: 0.11,
      height: 0.2
    },
    name: "Kind Old Traveler",
    prompt: "A kind old man",
    description:
      "He mumbles....",
    firstTimeDescription:
      "There is a kind old man seated in the alcove lost in thought."
},
}

export const ENVIRONMENTAL_OBJECT_IDS =
  Object.keys(
    ENVIRONMENTAL_OBJECTS
  ) as EnvironmentalObjectId[]

export function getEnvironmentalObjectsForBackground(
  backgroundId: string
): EnvironmentalObjectDefinition[] {
  return ENVIRONMENTAL_OBJECT_IDS
    .map(id => ENVIRONMENTAL_OBJECTS[id])
    .filter(
      object =>
        object.backgroundId === backgroundId
    )
}
