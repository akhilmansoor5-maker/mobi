import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { TeamSections } from "@/components/Sections";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Care team",
  description: `The care team at ${site.hubName}.`,
  path: "/perinatal-hub/team",
  siteName: site.hubName,
});

export default function HubTeamPage() {
  return (
    <>
      <CinematicHero photo={media.twoWomen} eyebrow="Care Team" title="The hands she sees each day.">
        <p>Begun by friends, and carried by people who know her name.</p>
      </CinematicHero>
      <TeamSections house="hub" photo={media.motherHold} contactHref="/perinatal-hub/contact" contactLabel="Write to the Hub" />
      <ClosingInvite
        title="Ask us who would be with you."
        text="Write to the Hub and we will tell you about the team in Manjeri."
        href="/perinatal-hub/contact"
        label="Write to the Hub"
      />
    </>
  );
}
