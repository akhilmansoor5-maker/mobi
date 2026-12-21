import { ContactChannels } from "@/components/ContactChannels";
import { ContactForm } from "@/components/ContactForm";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { MapPanel } from "@/components/MapPanel";
import { Reveal } from "@/components/Reveal";
import { manjeri } from "@/lib/content";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site, whatsappLink } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact",
  description: `Write to ${site.hubName} in ${site.hubPlace}.`,
  path: "/perinatal-hub/contact",
  siteName: site.hubName,
});

export default function HubContactPage() {
  const wa = whatsappLink(`Hello, ${site.hubName}. I would like to know more.`);

  return (
    <>
      <CinematicHero photo={media.hero} eyebrow="Contact" title="Write to the Hub." focus="object-[center_40%]">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          A note for {site.hubName}. Share a little about yourself, and the conversation can begin from there.
        </p>
      </CinematicHero>

      <section className="px-6 py-16 md:px-12 md:py-20 lg:px-16">
        <div className="mx-auto grid max-w-[1200px] gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Manjeri</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.7rem,2.6vw,2.3rem)]">{site.hubPlace}</h2>
            <p className="mt-5 max-w-sm text-[1.02rem] leading-relaxed text-plum/80">
              The first home of Moby’s care for a new mother.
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
            <div className="rounded-[2rem] border border-rose/30 bg-rose/10 px-6 py-8 text-plum md:px-9 md:py-10">
              <h2 className="text-2xl">Write to us</h2>
              <div className="mt-6">
                <ContactForm brand={site.hubName} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-5 pb-16 sm:px-6 md:px-12 md:pb-20 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Contact &amp; map</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.8rem,5vw,2.7rem)]">Finding the Hub.</h2>
        </Reveal>
        <div className="mx-auto mt-9 grid max-w-[1200px] gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <MapPanel
              name={manjeri.name}
              place={manjeri.place}
              address={manjeri.address}
              mapUrl={manjeri.mapUrl}
              mapEmbed={manjeri.mapEmbed}
              hours={manjeri.hours}
              tone="rose"
            />
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-5">
            <div className="h-full rounded-[1.75rem] border border-sage/20 bg-sage/[0.05] px-6 py-7">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sage">Call &amp; WhatsApp</p>
              <div className="mt-5">
                <ContactChannels
                  phone={manjeri.phone || site.phone}
                  whatsapp={manjeri.whatsapp || site.whatsapp}
                  message={`Hello, ${site.hubName}. I would like to know more.`}
                  compact
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
