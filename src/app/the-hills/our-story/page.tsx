import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { StorySections } from "@/components/PageSections";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Story",
  description:
    "The story of Moby: friends in Malabar who rebuilt the village around new mothers, from Moby Perinatal Hub in Manjeri to The Hills.",
  path: "/the-hills/our-story",
});

export default function OurStoryPage() {
  return (
    <>
      <CinematicHero photo={media.twoWomen} eyebrow="Our Story" title="It takes a village to raise a mother.">
        <p>Just as it takes a village to raise a child.</p>
      </CinematicHero>
      <StorySections house="hills" />
      <ClosingInvite
        title="The village is waiting on the hilltop."
        text="Tell us when you are due, and we will plan the stay around her."
      />
    </>
  );
}
