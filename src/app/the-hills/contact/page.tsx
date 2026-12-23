import { CinematicHero } from "@/components/CinematicHero";
import { ContactSections } from "@/components/PageSections";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact",
  description: "Begin a conversation with The Hills by Moby, a Kerala hilltop wellness retreat.",
  path: "/the-hills/contact",
});

export default function ContactPage() {
  return (
    <>
      <CinematicHero
        photo={media.rest}
        eyebrow="Contact"
        title="Let’s begin a conversation."
        height="compact"
        focus="object-[center_30%]"
      >
        <p>We would love to hear from you.</p>
      </CinematicHero>
      <ContactSections house="hills" />
    </>
  );
}
