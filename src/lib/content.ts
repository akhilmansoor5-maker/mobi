/**
 * Scope content
 * -------------
 * Everything the website scope expects Moby to supply lives here.
 * Empty strings and empty arrays render as designed "pending" states, never as invented facts.
 * Fill a field and the page shows it; no layout change is needed.
 */

import { media, type Photo } from "@/lib/media";

type Link = { href: string; label: string };

export type Branch = {
  id: string;
  /** Unpublished branches are not linked, built, or listed in the sitemap. */
  published: boolean;
  name: string;
  place: string;
  href: string;
  summary: string;
  /** Street address. Leave empty until Moby confirms it. */
  address: string;
  /** Google Maps share link for "Open in Maps". */
  mapUrl: string;
  /** Google Maps embed URL (https://www.google.com/maps/embed?...). */
  mapEmbed: string;
  /** Display phone, for example "+91 00000 00000". */
  phone: string;
  /** Digits only, international format, no plus sign. */
  whatsapp: string;
  hours: string;
  photo: Photo | null;
  nav: Link[];
};

export const manjeri: Branch = {
  id: "manjeri",
  published: true,
  name: "Moby Perinatal Hub",
  place: "Manjeri, Malappuram, Kerala",
  href: "/perinatal-hub",
  summary: "Where Moby’s care began — a place where a new mother can rest, heal and be looked after.",
  address: "",
  mapUrl: "",
  mapEmbed: "",
  phone: "",
  whatsapp: "",
  hours: "",
  photo: media.bedTogether,
  nav: [
    { href: "/perinatal-hub", label: "Branch overview" },
    { href: "/perinatal-hub/services", label: "Care" },
    { href: "/perinatal-hub/services#residential-care", label: "Residential care" },
    { href: "/perinatal-hub/facilities", label: "Facilities" },
    { href: "/perinatal-hub/gallery", label: "Gallery" },
    { href: "/perinatal-hub/contact", label: "Contact & map" },
  ],
};

/**
 * The scope’s second branch. No name, place, copy, or photographs have been supplied.
 * Set `published: true` and fill the fields once Moby confirms them.
 */
export const secondBranch: Branch = {
  id: "second-branch",
  published: false,
  name: "",
  place: "",
  href: "/second-branch",
  summary: "",
  address: "",
  mapUrl: "",
  mapEmbed: "",
  phone: "",
  whatsapp: "",
  hours: "",
  photo: null,
  nav: [
    { href: "/second-branch", label: "Branch overview" },
    { href: "/second-branch/services", label: "Care" },
    { href: "/second-branch/residential-care", label: "Residential care" },
    { href: "/second-branch/facilities", label: "Facilities" },
    { href: "/second-branch/gallery", label: "Gallery" },
    { href: "/second-branch/contact", label: "Contact & map" },
  ],
};

export const branches: Branch[] = [manjeri, secondBranch];

/** The Hills is a separate Moby experience, not a scope branch. Its contact fields live here too. */
export const hillsContact = {
  name: "The Hills by Moby",
  place: "A Kerala hilltop wellness retreat",
  href: "/the-hills",
  address: "",
  mapUrl: "",
  mapEmbed: "",
};

/**
 * Service areas named in the scope. `details` holds approved inclusions from Moby;
 * while empty, each section shows a pending panel instead of invented treatments.
 */
export type CareArea = {
  id: string;
  name: string;
  eyebrow: string;
  line: string;
  lead: string;
  photo: Photo;
  details: string[];
};

export const serviceAreas: CareArea[] = [
  {
    id: "pregnancy-maternity",
    name: "Pregnancy & Maternity Care",
    eyebrow: "Before the birth",
    line: "The months before, with someone paying attention.",
    lead: "Expert pregnancy care, personalised for the mother it is for. What it includes is agreed with you.",
    photo: media.motherWindow,
    details: [],
  },
  {
    id: "postnatal",
    name: "Postnatal Care",
    eyebrow: "After the birth",
    line: "The weeks after, taken at her pace.",
    lead: "When a baby is born, a mother is born too. Postnatal care gives her room to rest, recover and find her rhythm.",
    photo: media.bedTogether,
    details: [],
  },
  {
    id: "mother-baby-wellness",
    name: "Mother & Baby Wellness",
    eyebrow: "Both of them",
    line: "Both of them, looked after together.",
    lead: "Personalised care for you and your little one — the mother and the baby held in the same attention.",
    photo: media.finger,
    details: [],
  },
];

/**
 * Residential care. Verified lines come from the brand book department descriptions.
 * `pending` lists what Moby still needs to confirm for that section.
 */
export const residentialCare = {
  mother: {
    title: "Mother Care",
    line: "She is cared for, so she can care.",
    text: "Rest, recovery, reassurance, and space to find her rhythm. The prasavaraksha tradition, held as hospitality, with medical care quietly close by.",
    verified: [
      { name: "Atmosphere", text: "The spa. Rituals include The Mother’s Rest." },
      { name: "The care team", text: "The hands she sees each day." },
    ],
    details: [] as string[],
  },
  baby: {
    title: "Baby Care",
    line: "The newness of both of them.",
    text: "The baby is held in the same attention as the mother, with care arranged around her rhythm and his.",
    verified: [
      { name: "Atmosphere", text: "Rituals include The First Bath." },
      { name: "Fresh Fabrics", text: "Laundry held to a baby-safe standard." },
    ],
    details: [] as string[],
  },
  daily: {
    title: "Daily Support & Meals",
    line: "Where Chef Meets Mother.",
    verified: [
      { name: "MoChef", text: "The kitchen of The Hills. Amma’s Recipe, and dining on the roof." },
      { name: "Fresh Fabrics", text: "Cared for, down to the last thread." },
      { name: "The Welcome Team", text: "Front office, administration, security, and transport." },
    ],
    /** Daily routine and menu details, once Moby approves them. */
    details: [] as string[],
  },
};

/** Facilities named in the scope. Photographs stay empty until they are of Moby itself. */
export type FacilityArea = {
  id: string;
  name: string;
  line: string;
  hills: { title: string; text: string }[];
  hub: string[];
  photo: Photo | null;
  tone: "sage" | "rose" | "plum" | "linen";
};

export const facilityAreas: FacilityArea[] = [
  {
    id: "rooms",
    name: "Rooms & Stay Options",
    line: "Somewhere arranged for rest.",
    hills: [
      { title: "The Gem Collection", text: "Pearl, Rose Quartz, Emerald, and Diamond — four stays, one promise of care." },
      { title: "Four floors", text: "The Garden, The Grove, The Midstream, and The Sky — one climb, from the ground up." },
    ],
    hub: [],
    photo: null,
    tone: "sage",
  },
  {
    id: "dining",
    name: "Dining",
    line: "Where Chef Meets Mother.",
    hills: [{ title: "MoChef", text: "The kitchen of The Hills. Amma’s Recipe, and dining on the roof." }],
    hub: [],
    photo: null,
    tone: "rose",
  },
  {
    id: "care-treatment",
    name: "Care & Treatment Areas",
    line: "Two Hearts, One Atmosphere.",
    hills: [{ title: "Atmosphere", text: "The spa. Rituals include The First Bath and The Mother’s Rest." }],
    hub: [],
    photo: null,
    tone: "plum",
  },
  {
    id: "common",
    name: "Common Facilities",
    line: "The first smile, the last goodbye.",
    hills: [
      { title: "Fresh Fabrics", text: "Laundry held to a baby-safe standard." },
      { title: "The Welcome Team", text: "Front office, administration, security, and transport." },
    ],
    hub: [],
    photo: null,
    tone: "linen",
  },
];

/** Facility photographs of the actual properties. Empty until the shoot. */
export const facilityPhotos: Photo[] = [];

/** Team profiles. Add an entry only with Moby’s approval to publish it. */
export type Profile = {
  name: string;
  role: string;
  group: "doctors" | "nursing" | "hospitality";
  qualifications: string;
  experience: string;
  photo: Photo | null;
};

export const profiles: Profile[] = [];

export const teamGroups = [
  { id: "doctors", name: "Doctors & Specialists", line: "Medical care, quietly close by.", tone: "sage" },
  { id: "nursing", name: "Nursing & Care Team", line: "The hands she sees each day.", tone: "rose" },
  { id: "hospitality", name: "Hospitality & Welcome", line: "The first smile, the last goodbye.", tone: "gold" },
] as const;

/** Consented Google Reviews. Empty until the review feed or approved quotes arrive. */
export const reviews: { author: string; text: string; rating?: number }[] = [];
