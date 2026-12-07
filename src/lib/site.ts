/**
 * The Hills by Moby — site configuration
 * --------------------------------------
 * Update contact details here. Leave a field empty and it will stay hidden.
 * Do not invent phone numbers, email addresses or street addresses.
 *
 * whatsapp: digits only, international format, no plus sign.
 * Example: "919876543210"
 */

type SiteConfig = {
  name: string;
  parent: string;
  url: string;
  location: string;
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
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://thehillsbymoby.com",
  location: "Manjeri, Malappuram, Kerala",
  description:
    "A premium postnatal retreat in Manjeri, Malappuram, where new mothers rest, heal and find their village.",
  footerLine: "Care for her, so she can care.",
  /** Display phone, for example "+91 00000 00000". Leave empty to hide. */
  phone: "",
  /** Email address. Leave empty to hide. */
  email: "",
  /** WhatsApp number, digits only. Leave empty until the line is confirmed. */
  whatsapp: "",
  /** Full Instagram profile URL. Leave empty to hide the link. */
  instagram: "",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/our-story", label: "Our Story" },
  { href: "/the-retreat", label: "The Retreat" },
  { href: "/experiences", label: "Experiences" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;

export function whatsappLink(text?: string) {
  if (!site.whatsapp) return "";
  const base = `https://wa.me/${site.whatsapp}`;
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}
