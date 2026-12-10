import { LegacyRedirect, legacyMetadata } from "@/components/LegacyRedirect";

export const metadata = legacyMetadata("/the-hills/the-retreat", "The Retreat");

export default function LegacyRetreat() {
  return <LegacyRedirect to="/the-hills/the-retreat" title="The Retreat" />;
}
