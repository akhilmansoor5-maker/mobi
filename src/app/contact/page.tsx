import { CinematicHero } from "@/components/CinematicHero";
import { ContactForm } from "@/components/ContactForm";
import { Eyebrow } from "@/components/Eyebrow";
import { ParentChrome } from "@/components/ParentChrome";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Us",
  description: "Enquire with Moby about The Hills by Moby or Moby Perinatal Hub.",
  path: "/contact",
  siteName: "Moby",
});

export default function ContactPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.rest} eyebrow="Contact Us" title="Let’s begin a conversation.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Share a little about yourself. We will take the conversation from there.
        </p>
      </CinematicHero>

      <section className="px-6 py-16 md:px-12 md:py-20 lg:px-16">
        <div className="mx-auto grid max-w-[1100px] gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Contact information</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.7rem,2.6vw,2.3rem)]">Call, WhatsApp, or write.</h2>
            <p className="mt-4 text-[1.05rem] leading-relaxed text-plum/80">
              Phone, WhatsApp, and maps appear when Moby confirms them. Until then the enquiry form prepares your note
              honestly — it does not pretend a message was sent.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-plum/75">
              <li>The Hills by Moby — {site.positioning}</li>
              <li>
                {site.hubName} — {site.hubPlace}
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-7">
            <div className="rounded-[2rem] border border-sage/20 bg-linen px-6 py-8 md:px-8 md:py-10">
              <ContactForm brand="Moby" />
            </div>
          </Reveal>
        </div>
      </section>
    </ParentChrome>
  );
}
