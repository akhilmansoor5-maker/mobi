import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { TeamSections } from "@/components/Sections";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Our Team",
  description: `The care team at ${site.name}.`,
  path: "/the-hills/our-team",
});

export default function HillsOurTeamPage() {
  return (
    <>
      <CinematicHero photo={media.twoWomen} eyebrow="Our Team" title="The hands she sees each day.">
        <p>Begun by friends, and carried by people who know her name.</p>
      </CinematicHero>
      <TeamSections house="hills" photo={media.motherHold} contactHref="/the-hills/contact" contactLabel="Plan your stay" />
      <ClosingInvite
        title="Ask us who would be with you."
        text="Write to The Hills and we will tell you about the team on the hilltop."
      />
    </>
  );
}
