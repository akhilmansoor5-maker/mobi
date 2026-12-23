import { CinematicHero } from "@/components/CinematicHero";
import { ContactSections } from "@/components/PageSections";
import { ParentChrome } from "@/components/ParentChrome";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us",
  description: "Enquire with Moby about The Hills by Moby or Moby Perinatal Hub.",
  path: "/contact",
  siteName: "Moby",
});

export default function ContactPage() {
  return (
    <ParentChrome invite={false}>
      <CinematicHero photo={media.rest} eyebrow="Contact Us" title="Let’s begin a conversation." height="compact">
        <p>We would love to hear from you.</p>
      </CinematicHero>
      <ContactSections house="parent" />
    </ParentChrome>
  );
}
