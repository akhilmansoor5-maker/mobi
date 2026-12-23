/**
 * Moby — site configuration
 * -------------------------
 * Contact details, the production domain, and stay names live here.
 * Leave a contact field empty and it stays hidden.
 * Do not invent phone numbers, email addresses, street addresses, or prices.
 *
 * whatsapp: digits only, international format, no plus sign.
 * Example: "919876543210"
 *
 * Production domain is proposed as https://mobyhub.in.
 * Set NEXT_PUBLIC_SITE_URL to override it for a specific host.
 */

type SiteConfig = {
  name: string;
  parent: string;
  descriptor: string;
  tagline: string;
  promise: string;
  closing: string;
  positioning: string;
  url: string;
  location: string;
  hubName: string;
  hubPlace: string;
  /** Opening year of the Hub. Empty until the client confirms it. Do not render while empty. */
  hubOpenedYear: string;
  description: string;
  footerLine: string;
  phone: string;
  email: string;
  whatsapp: string;
  instagram: string;
};

export const site: SiteConfig = {
  name: "The Hills by Moby",
  parent: "Moby",
  descriptor: "A Moby Wellness Retreat",
  tagline: "Rest. Restore. Rise.",
  promise: "She is cared for, so she can care.",
  closing: "Held in the hills. Cared for, always.",
  positioning: "A Kerala hilltop wellness retreat",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://mobyhub.in",
  location: "A Kerala hilltop wellness retreat",
  hubName: "Moby Perinatal Hub",
  hubPlace: "Manjeri, Malappuram, Kerala",
  hubOpenedYear: "",
  description:
    "The Hills by Moby is a Kerala hilltop wellness retreat, where a mother is cared for so she can care.",
  footerLine: "She is cared for, so she can care.",
  /** Display phone, for example "+91 00000 00000". Leave empty to hide. */
  phone: "",
  /** Email address. Leave empty to hide. */
  email: "",
  /** WhatsApp number, digits only. Leave empty until the line is confirmed. */
  whatsapp: "",
  /** Full Instagram profile URL. Leave empty to hide the link. */
  instagram: "https://www.instagram.com/mobyperinatalhub/",
} as const;

export const values = [
  {
    name: "Nurture",
    text: "Care that begins with her.",
  },
  {
    name: "Grace",
    text: "Warm, assured, and never rushed.",
  },
  {
    name: "Trust",
    text: "Kept quietly, from one mother to the next.",
  },
  {
    name: "Roots",
    text: "The prasavaraksha tradition, held on a hilltop.",
  },
] as const;

/**
 * Gem Collection. Publish `days` and `price` only after the client confirms them.
 * Null values are not rendered.
 */
export const stays: { name: string; days: number | null; price: string | null; line: string }[] = [
  { name: "Pearl", days: null, price: null, line: "A softer beginning." },
  { name: "Rose Quartz", days: null, price: null, line: "Time to be held." },
  { name: "Emerald", days: null, price: null, line: "The signature stay." },
  { name: "Diamond", days: null, price: null, line: "The complete prasavaraksha." },
];

/** Floors of The Hills, from the ground upward. No room lists are attached. */
export const floors = [
  { name: "The Garden", level: "Ground" },
  { name: "The Grove", level: "First" },
  { name: "The Midstream", level: "Third" },
  { name: "The Sky", level: "Top" },
] as const;

/** Named stays of accommodation. Amenities, sizes, and prices stay unpublished. */
export const suites = [{ name: "Grand Suite" }, { name: "Premier Suite" }] as const;

export const departments = [
  {
    name: "MoChef",
    line: "Where Chef Meets Mother.",
    text: "The kitchen of The Hills. Amma’s Recipe, and dining on the roof.",
    tone: "sage" as const,
  },
  {
    name: "Atmosphere",
    line: "Two Hearts, One Atmosphere.",
    text: "The spa. Rituals include The First Bath and The Mother’s Rest.",
    tone: "linen" as const,
  },
  {
    name: "Fresh Fabrics",
    line: "Cared for, down to the last thread.",
    text: "Laundry held to a baby-safe standard.",
    tone: "rose" as const,
  },
  {
    name: "The Welcome Team",
    line: "The first smile, the last goodbye.",
    text: "Front office, administration, security, and transport.",
    tone: "welcome" as const,
  },
] as const;

/**
 * Areas of care named in the Hub website scope. Names only, with a plain line
 * about what the area means. No treatments, durations, staffing or medical
 * claims are added until Moby supplies them.
 */
export const hubCare = [
  { name: "Pregnancy and maternity", line: "The months before, with someone paying attention." },
  { name: "Postnatal", line: "The weeks after, taken at her pace." },
  { name: "Mother and baby wellness", line: "Both of them, looked after together." },
  { name: "Residential care", line: "A stay in Manjeri, where she is not on her own." },
] as const;

/** Facility areas named in the Hub scope. Names only until photographs and detail arrive. */
export const hubFacilities = ["Rooms", "Dining", "Care & Treatment", "Common Facilities"] as const;

/**
 * Approved logo exports that are not in the project yet.
 * Set `src` when the file is added. Do not redraw the artwork in code.
 */
export const pendingLogos = {
  horizontal: null as string | null,
  allGold: null as string | null,
  favicon: null as string | null,
};

export const parentNav = [
  { href: "/the-hills", label: "The Hills" },
  { href: "/perinatal-hub", label: "Perinatal Hub" },
] as const;

/** Hills primary nav. Moby sits immediately before Home and returns to the parent site. */
export const hillsNav = [
  { href: "/", label: "Moby" },
  { href: "/the-hills", label: "Home" },
  { href: "/the-hills/our-story", label: "Our Story" },
  { href: "/the-hills/the-retreat", label: "Retreat Experience" },
  { href: "/the-hills/experiences", label: "Experiences" },
  { href: "/the-hills/our-team", label: "Our Team" },
  { href: "/the-hills/gallery", label: "Gallery" },
  { href: "/the-hills/contact", label: "Contact" },
] as const;

/** Hub primary nav. Moby sits immediately before Home and returns to the parent site. */
export const hubNav = [
  { href: "/", label: "Moby" },
  { href: "/perinatal-hub", label: "Home" },
  { href: "/perinatal-hub/our-story", label: "Our Story" },
  { href: "/perinatal-hub/services", label: "Care" },
  { href: "/perinatal-hub/facilities", label: "Facilities" },
  { href: "/perinatal-hub/team", label: "Care Team" },
  { href: "/perinatal-hub/gallery", label: "Gallery" },
  { href: "/perinatal-hub/contact", label: "Contact" },
] as const;

/**
 * The scope’s second branch. No name, place, copy, or photographs have been supplied.
 * `published` stays false so these paths are not built, linked, or added to the public sitemap.
 */
export const secondBranch = {
  published: false,
  name: "Second branch",
  routes: [
    "/second-branch",
    "/second-branch/services",
    "/second-branch/residential-care",
    "/second-branch/facilities",
    "/second-branch/gallery",
    "/second-branch/contact",
  ],
} as const;

export const legacyRoutes = [
  { from: "/our-story", to: "/the-hills/our-story" },
  { from: "/the-retreat", to: "/the-hills/the-retreat" },
  { from: "/experiences", to: "/the-hills/experiences" },
] as const;

/** @deprecated Use hillsNav. Kept so older imports still resolve to The Hills. */
export const nav = hillsNav;

export function whatsappLink(text?: string) {
  if (!site.whatsapp) return "";
  const base = `https://wa.me/${site.whatsapp}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

/**
 * Real words from mothers, published only with their permission.
 * While this is empty, the testimonial section shows no quotes.
 */
export const testimonials: { quote: string; name: string; detail?: string }[] = [];

/**
 * Approved team profiles. While a house has none, its team page shows roles only.
 * `photo` is a path inside /public, for example "/images/team/name.jpg".
 */
export const team: {
  house: "hills" | "hub";
  name: string;
  role: string;
  credentials: string;
  photo: string;
}[] = [];

/** Street addresses. Leave empty until confirmed. */
export const addresses = { hills: "", hub: "" };
