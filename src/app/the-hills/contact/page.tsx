import { ContactForm } from "@/components/ContactForm";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact",
  description: "Begin a conversation with The Hills by Moby, a Kerala hilltop wellness retreat.",
  path: "/the-hills/contact",
});

export default function ContactPage() {
  const wa = whatsappLink("Hello, The Hills by Moby. I would like to know more.");

  return (
    <>
      <CinematicHero
        photo={media.rest}
        eyebrow="Contact"
        title="Let’s begin a conversation."
        focus="object-[center_30%]"
      >
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Whether you’re preparing to welcome your little one or simply want to know more about Moby, we’d love to
          hear from you.
        </p>
      </CinematicHero>

      <section className="px-6 py-16 md:px-12 md:py-20 lg:px-16">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>The Hills</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.7rem,2.6vw,2.3rem)]">{site.positioning}.</h2>
            <p className="mt-5 max-w-sm text-[1.02rem] leading-relaxed text-plum/80">
              Tell us a little about you. We will take the conversation from there.
            </p>
            {site.phone ? (
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-4 block text-sm underline">
                {site.phone}
              </a>
            ) : null}
            {site.email ? (
              <a href={`mailto:${site.email}`} className="mt-2 block text-sm underline">
                {site.email}
              </a>
            ) : null}
            {wa ? (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm underline">
                Enquire on WhatsApp
              </a>
            ) : null}
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-[2rem] border border-gold/50 bg-linen px-6 py-8 md:px-9 md:py-10">
              <h2 className="text-2xl">Write to us</h2>
              <p className="mt-2 text-sm leading-relaxed text-plum">
                {site.whatsapp
                  ? "Share a little about yourself. This note opens a WhatsApp conversation."
                  : site.email
                    ? "Share a little about yourself. This note opens an email."
                    : "Share a little about yourself, and we will take the conversation from there."}
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
