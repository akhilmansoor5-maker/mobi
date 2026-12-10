import { LegacyRedirect, legacyMetadata } from "@/components/LegacyRedirect";

export const metadata = legacyMetadata("/the-hills/gallery", "Gallery");

export default function LegacyGallery() {
  return <LegacyRedirect to="/the-hills/gallery" title="Gallery" />;
}
