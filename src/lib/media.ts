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

export const gallery: GalleryItem[] = [
  { ...media.hero, category: "Retreat" },
  { ...media.motherWindow, category: "Motherhood" },
  { ...media.linenRoom, category: "Spaces" },
  { ...media.tinyHand, category: "Moments" },
  { ...media.veranda, category: "Retreat" },
  { ...media.motherCarry, category: "Motherhood" },
  { ...media.forestBed, category: "Spaces" },
  { ...media.twoWomen, category: "Motherhood" },
  { ...media.mist, category: "Retreat" },
  { ...media.bedTogether, category: "Motherhood" },
  { ...media.fanRoom, category: "Spaces" },
  { ...media.finger, category: "Moments" },
  { ...media.gardens, category: "Retreat" },
  { ...media.motherClose, category: "Motherhood" },
  { ...media.feet, category: "Moments" },
  { ...media.palms, category: "Retreat" },
  { ...media.motherHold, category: "Motherhood" },
  { ...media.rest, category: "Moments" },
  { ...media.house, category: "Retreat" },
  { ...media.forest, category: "Retreat" },
];

export const pillars = [
  {
    n: "01",
    title: "Rest",
    text: "A mother deserves time and space to slow down.",
    image: media.linenRoom,
  },
  {
    n: "02",
    title: "Heal",
    text: "A supportive environment for her journey into motherhood.",
    image: media.motherCarry,
  },
  {
    n: "03",
    title: "Connect",
    text: "A community where mothers feel understood and supported.",
    image: media.motherHold,
  },
  {
    n: "04",
    title: "Belong",
    text: "Rediscovering the warmth of having a village around you.",
    image: media.mist,
  },
] as const;

export const experiences = [
  {
    n: "01",
    title: "Motherhood and care",
    lede: "Being looked after, the way a village once did.",
    body: "The early days ask everything of a mother. This dimension of Moby is arranged around her: unhurried days, someone nearby, and the quiet assurance that she does not have to manage it all alone. Care, here, begins as presence.",
    image: media.motherCarry,
  },
  {
    n: "02",
    title: "Rest and relaxation",
    lede: "Time that is not asked of her.",
    body: "Rest is not a reward she must earn. It is the point. Soft surroundings, slow mornings, and permission to do very little while the world, for a while, is held by other hands.",
    image: media.linenRoom,
  },
  {
    n: "03",
    title: "Mother and baby, together",
    lede: "Unhurried hours in which they learn one another.",
    body: "Bonding does not need an audience. These are the quiet stretches — feeding, sleeping, simply being near — where a mother and her baby find their own rhythm, without being hurried toward the next thing.",
    image: media.bedTogether,
  },
  {
    n: "04",
    title: "Community and connection",
    lede: "Other mothers nearby. Conversations that do not need explaining.",
    body: "There is a particular relief in being understood without a long introduction. Moby is built for that company: women who know the hour, the doubt, and the love, and who can sit with all three.",
    image: media.motherHold,
  },
  {
    n: "05",
    title: "Wellness and recovery",
    lede: "A gentle environment for the early season of motherhood.",
    body: "Recovery, in the Moby sense, is the whole of her — rest, nourishment of spirit, and the comfort of a place that expects her to be tired. It is support for the journey, offered without hurry and without spectacle.",
    image: media.forestBed,
  },
] as const;

export const retreatQualities = [
  {
    title: "Quiet",
    text: "A setting meant for softer weather, greener views, and a pace that lets a person settle.",
  },
  {
    title: "Comfort",
    text: "Surroundings arranged for ease: light, linen, and the feeling of being looked after.",
  },
  {
    title: "Motherhood",
    text: "A place that begins with her, not only with the baby the world has come to see.",
  },
  {
    title: "Rest",
    text: "Permission to sleep, to be still, and to let someone else hold the edges of the day.",
  },
  {
    title: "Space",
    text: "Room enough to learn this new life without having to perform it.",
  },
  {
    title: "Belonging",
    text: "Other women nearby. The warmth of a village, rebuilt on purpose.",
  },
] as const;
