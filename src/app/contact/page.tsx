import { CinematicHero } from "@/components/CinematicHero";
import { ContactChannels } from "@/components/ContactChannels";
import { ContactForm } from "@/components/ContactForm";
import { Eyebrow } from "@/components/Eyebrow";
import { MapPanel } from "@/components/MapPanel";
import { ParentChrome } from "@/components/ParentChrome";
import { PendingTag } from "@/components/Pending";
import { Reveal } from "@/components/Reveal";
import { branches, hillsContact } from "@/lib/content";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact Us",
  description: `Contact Moby: ${site.hubName} in Manjeri, Malappuram, Kerala, and The Hills by Moby. Enquiry form, call and WhatsApp.`,
  path: "/contact",
  siteName: "Moby",
});

export default function ContactPage() {
  const open = branches.filter((branch) => branch.published);
  const numbersPending = !site.phone && !site.whatsapp;

  return (
    <ParentChrome>
      <CinematicHero photo={media.rest} eyebrow="Contact Us" title="Let’s begin a conversation.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Share a little about yourself. We will take the conversation from there.
        </p>
      </CinematicHero>

      {/* Contact information */}
      <section className="px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Contact information</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-tight">Call, WhatsApp, or write.</h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-plum/80">
            One Moby, two ways in: {site.hubName} in Manjeri, and The Hills by Moby on the hilltop.
          </p>
        </Reveal>
        <Reveal className="mx-auto mt-9 max-w-[1100px]">
          <ContactChannels />
        </Reveal>
      </section>

      {/* Branch addresses & maps */}
      <section id="addresses" className="scroll-mt-24 px-5 pb-12 sm:px-6 md:px-12 md:pb-16 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Branch addresses &amp; maps</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.8rem,5vw,2.7rem)]">Where to find us.</h2>
        </Reveal>
        <div className="mx-auto mt-9 grid max-w-[1100px] gap-5 md:grid-cols-2">
          {open.map((branch) => (
            <Reveal key={branch.id} className="h-full">
              <MapPanel
                name={branch.name}
                place={branch.place}
                address={branch.address}
                mapUrl={branch.mapUrl}
                mapEmbed={branch.mapEmbed}
                hours={branch.hours}
              />
            </Reveal>
          ))}
          <Reveal delay={0.06} className="h-full">
            <MapPanel
              name={hillsContact.name}
              place={hillsContact.place}
              address={hillsContact.address}
              mapUrl={hillsContact.mapUrl}
              mapEmbed={hillsContact.mapEmbed}
              tone="rose"
            />
          </Reveal>
        </div>
      </section>

      {/* Enquiry form + call & WhatsApp */}
      <section className="px-5 pb-14 sm:px-6 md:px-12 md:pb-20 lg:px-16">
        <div className="mx-auto grid max-w-[1100px] gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-[1.75rem] border border-sage/20 bg-linen px-6 py-8 md:px-9 md:py-10">
              <Eyebrow>Enquiry form</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.7rem,5vw,2.3rem)]">Write to Moby.</h2>
              <div className="mt-6">
                <ContactForm brand="Moby" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-[1.75rem] bg-sage px-6 py-8 text-linen md:px-9 md:py-10">
              <Eyebrow on="sage">Call &amp; WhatsApp</Eyebrow>
              <h2 className="mt-5 text-[clamp(1.7rem,5vw,2.3rem)]">Prefer to talk?</h2>
              {numbersPending ? (
                <>
                  <p className="mt-4 text-[1rem] leading-relaxed text-linen/85">
                    Direct call and WhatsApp lines open here as soon as Moby confirms the numbers. Until then, the
                    enquiry form prepares your note so nothing is lost.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <PendingTag light>Call · number pending</PendingTag>
                    <PendingTag light>WhatsApp · number pending</PendingTag>
                  </div>
                </>
              ) : (
                <div className="mt-6 flex flex-col gap-3">
                  {site.phone ? (
                    <a
                      href={`tel:${site.phone.replace(/\s/g, "")}`}
                      className="inline-flex min-h-11 items-center justify-center rounded-full bg-linen px-7 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-sage"
                    >
                      Call {site.phone}
                    </a>
                  ) : null}
                  {site.whatsapp ? (
                    <a
                      href={`https://wa.me/${site.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center rounded-full border border-linen/70 px-7 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-linen"
                    >
                      WhatsApp us
                    </a>
                  ) : null}
                </div>
              )}
              <p className="mt-auto pt-8 font-serif text-[1.3rem] leading-snug text-linen/90">{site.promise}</p>
            </div>
          </Reveal>
        </div>
      </section>
    </ParentChrome>
  );
}
