import { CinematicHero } from "@/components/CinematicHero";
import { ContactSections } from "@/components/PageSections";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact",
  description: `Write to ${site.hubName} in ${site.hubPlace}.`,
  path: "/perinatal-hub/contact",
  siteName: site.hubName,
});

export default function HubContactPage() {
  return (
    <>
      <CinematicHero photo={media.hero} eyebrow="Contact" title="Write to the Hub." height="compact" focus="object-[center_40%]">
        <p>{site.hubPlace}</p>
      </CinematicHero>
      <ContactSections house="hub" />
    </>
  );
}
