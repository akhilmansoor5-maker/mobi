/**
 * Photographs
 * -----------
 * Drop a new file into /public/images and change the path here.
 * These are royalty-free stand-ins. Replace them with photography of The Hills.
 * Alt text describes the picture. It does not claim the photo is the property.
 */

export type Photo = {
  src: string;
  alt: string;
  caption?: string;
};

export const media = {
  hero: {
    src: "/images/hero-mother.jpg",
    alt: "A newborn’s feet resting in a soft white wrap",
    caption: "The smallest rest",
  },
  mist: {
    src: "/images/tea-fog.jpg",
    alt: "Mist lying across green tea hills",
    caption: "A quieter weather",
  },
  gardens: {
    src: "/images/munnar-mist.jpg",
    alt: "Lush tea gardens folding into the mist",
    caption: "Green, and greener",
  },
  motherWindow: {
    src: "/images/window-mother.jpg",
    alt: "A mother holding her baby beside a sunlit window",
    caption: "Held, in the quiet",
  },
  motherClose: {
    src: "/images/white-shirt-baby.jpg",
    alt: "A mother holding her baby close in warm light",
    caption: "Close enough to learn each other",
  },
  motherCarry: {
    src: "/images/mother-carry.jpg",
    alt: "A mother cradling a sleeping newborn by a window",
    caption: "The newness of both of them",
  },
  motherHold: {
    src: "/images/mother-hold.jpg",
    alt: "Two women gathered around a newborn",
    caption: "Someone else in the room",
  },
  twoWomen: {
    src: "/images/two-women-baby.jpg",
    alt: "Two women looking at a baby held between them",
    caption: "Who gathers around her",
  },
  bedTogether: {
    src: "/images/bed-together.jpg",
    alt: "A mother and her baby resting together on white linen",
    caption: "An unhurried hour",
  },
  tinyHand: {
    src: "/images/tiny-hand.jpg",
    alt: "A newborn’s hand resting in an adult palm",
    caption: "A very small hand",
  },
  finger: {
    src: "/images/finger-hold.jpg",
    alt: "A baby holding an adult’s finger",
    caption: "Held, and holding",
  },
  feet: {
    src: "/images/mother-embrace.jpg",
    alt: "A newborn’s feet tucked into a soft white wrap",
    caption: "The smallest rest",
  },
  rest: {
    src: "/images/robe-rest.jpg",
    alt: "A woman resting on a bed in morning light",
    caption: "Permission to be still",
  },
  linenRoom: {
    src: "/images/window-linen.jpg",
    alt: "A white canopy bed opening toward bright doors",
    caption: "A room arranged for rest",
  },
  forestBed: {
    src: "/images/forest-bed.jpg",
    alt: "A bed beside a wooden window looking into coconut palms",
    caption: "Morning, and the palms outside",
  },
  fanRoom: {
    src: "/images/fan-room.jpg",
    alt: "A calm bedroom in linen, cane and soft daylight",
    caption: "Quiet furnishings",
  },
  veranda: {
    src: "/images/veranda.jpg",
    alt: "A timber veranda under a thatched roof, opening onto a garden",
    caption: "Shade, timber, and the garden beyond",
  },
  palms: {
    src: "/images/coconut-mist.jpg",
    alt: "Coconut palms standing in a soft morning mist",
    caption: "The green of the coast",
  },
  house: {
    src: "/images/home-green.jpg",
    alt: "A traditional tiled-roof house set among trees in Kerala",
    caption: "The architecture of home",
  },
  forest: {
    src: "/images/forest-sun.jpg",
    alt: "Sunlight falling through a stand of tall trees",
    caption: "Light, finding its way",
  },
} as const satisfies Record<string, Photo>;

export type GalleryCategory = "Retreat" | "Motherhood" | "Spaces" | "Moments";

export type GalleryItem = Photo & {
  category: GalleryCategory;
};

/**
 * Only close details are shown. Rooms, windows, beds, and landscapes are omitted
 * so a stock interior cannot be read as The Hills or the Hub.
 * Add a photograph here only when it is actually of Moby.
 */
export const gallery: GalleryItem[] = [
  { ...media.tinyHand, category: "Moments" },
  { ...media.finger, category: "Moments" },
  { ...media.feet, category: "Moments" },
];

/** Real films of Moby. Empty until a file is added. */
export const films: { src: string; title: string; poster?: string }[] = [];

/**
 * Property and portrait slots. Leave null until the file is a real photograph of Moby.
 * Pages keep their layout and show a colour field while a slot is empty.
 */
export const place: {
  parentHero: Photo | null;
  hillsHero: Photo | null;
  retreatHero: Photo | null;
  storyHero: Photo | null;
  storyGathering: Photo | null;
  storyChapter: Photo | null;
  pause: Photo | null;
  contact: Photo | null;
  share: Photo | null;
} = {
  parentHero: null,
  hillsHero: null,
  retreatHero: null,
  storyHero: null,
  storyGathering: null,
  storyChapter: null,
  pause: null,
  contact: null,
  share: null,
};
