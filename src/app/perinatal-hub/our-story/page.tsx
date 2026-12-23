import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { StorySections } from "@/components/PageSections";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Our Story",
  description: `How ${site.hubName} began in Manjeri.`,
  path: "/perinatal-hub/our-story",
  siteName: site.hubName,
});

export default function HubStoryPage() {
  return (
    <>
      <CinematicHero photo={media.twoWomen} eyebrow="Our Story" title="It takes a village to raise a mother.">
        <p>Just as it takes a village to raise a child.</p>
      </CinematicHero>
      <StorySections house="hub" />
      <ClosingInvite
        title="Come and be looked after."
        text="Write to the Hub and we will arrange a visit to Manjeri."
        href="/perinatal-hub/contact"
        label="Write to the Hub"
      />
    </>
  );
}
