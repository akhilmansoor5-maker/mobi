import { LegacyRedirect, legacyMetadata } from "@/components/LegacyRedirect";

export const metadata = legacyMetadata("/the-hills/experiences", "Experiences");

export default function LegacyExperiences() {
  return <LegacyRedirect to="/the-hills/experiences" title="Experiences" />;
}
