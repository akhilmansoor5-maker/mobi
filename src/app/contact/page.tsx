import { LegacyRedirect, legacyMetadata } from "@/components/LegacyRedirect";

export const metadata = legacyMetadata("/the-hills/contact", "Contact");

export default function LegacyContact() {
  return <LegacyRedirect to="/the-hills/contact" title="Contact" />;
}
