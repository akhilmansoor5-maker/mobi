import type { Metadata } from "next";
import { Button, TextLink } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { ArchCards, Head, Split, Testimonials } from "@/components/Sections";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { hubCare, site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMeta({
    title: site.hubName,
    description: `${site.hubName} in ${site.hubPlace}. Pregnancy and postnatal care, personalised for a mother and her little one.`,
    path: "/perinatal-hub",
    siteName: site.hubName,
  }),
  title: { absolute: `${site.hubName} | ${site.hubPlace}` },
};

const carePhotos = [media.motherWindow, media.bedTogether, media.finger, media.motherHold];

export default function HubHomePage() {
  return (
    <>
      <CinematicHero
        photo={media.bedTogether}
        eyebrow={site.hubPlace}
        title={site.hubName}
        tagline="The first Moby."
        height="tall"
        focus="object-[center_40%]"
      >
        <p>Pregnancy and postnatal care, personalised for you and your little one.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/perinatal-hub/contact" variant="linen">
            Write to the Hub
          </Button>
          <Button href="/perinatal-hub/services" variant="lineLight">
            Care
          </Button>
        </div>
      </CinematicHero>

      <div className="pt-12 md:pt-24">
        <Split eyebrow="About Moby" title="Where the first Moby opened its doors." photo={media.motherHold} arch>
          <p>A place in Manjeri where a new mother could finally rest, heal and be looked after the way she deserves.</p>
          <p>There was no grand launch. One mother told her sister, and trust travelled from one conversation to the next.</p>
          <div className="flex flex-wrap gap-8 pt-4">
            <TextLink href="/perinatal-hub/our-story">Our Story</TextLink>
            <TextLink href="/the-hills">The Hills by Moby</TextLink>
          </div>
        </Split>
      </div>

      <section className="section">
        <div className="wrap">
          <Head
            eyebrow="Service highlights"
            title="Four areas of care."
            lede="What each one includes is set out with you, for the mother it is for."
          />
          <ArchCards
            items={hubCare.map((item, index) => ({
              name: item.name,
              text: item.line,
              photo: carePhotos[index],
              href: "/perinatal-hub/services",
            }))}
          />
        </div>
      </section>

      <div className="bg-sage py-12 text-linen md:py-20 [&_.lede]:text-linen/85 [&_p.label]:text-linen">
        <Split eyebrow="Residential care" title="A stay where she is not on her own." photo={media.motherCarry} reverse>
          <p>Stay in Manjeri through the weeks that ask the most of you, with daily support around you.</p>
          <div className="pt-4">
            <Button href="/perinatal-hub/services#residential" variant="linen">
              Residential care
            </Button>
          </div>
        </Split>
      </div>

      <Testimonials />

      <ClosingInvite
        title="Tell us where you are in it."
        text="What care looks like is agreed with you: the weeks you need, and who is with you."
        href="/perinatal-hub/contact"
        label="Write to the Hub"
        photo={media.motherWindow}
      />
    </>
  );
}
