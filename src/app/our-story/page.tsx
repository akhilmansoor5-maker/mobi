import { LegacyRedirect, legacyMetadata } from "@/components/LegacyRedirect";

export const metadata = legacyMetadata("/the-hills/our-story", "Our Story");

export default function LegacyOurStory() {
  return <LegacyRedirect to="/the-hills/our-story" title="Our Story" />;
}
