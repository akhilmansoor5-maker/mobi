import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Head, Split, SubNav } from "@/components/Sections";
import { gallery, media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Facilities",
  description: `Rooms, dining, care areas and common spaces at ${site.hubName}, ${site.hubPlace}.`,
  path: "/perinatal-hub/facilities",
  siteName: site.hubName,
});

const sections = [
  { id: "rooms", label: "Rooms" },
  { id: "dining", label: "Dining" },
  { id: "care-areas", label: "Care areas" },
  { id: "common", label: "Common spaces" },
  { id: "facilities-gallery", label: "Gallery" },
];

export default function HubFacilitiesPage() {
  return (
    <>
      <CinematicHero photo={media.palms} eyebrow="Facilities" title="A place to rest, and be looked after.">
        <p>{site.hubPlace}</p>
      </CinematicHero>

      <SubNav items={sections} />

      <div className="pt-16 md:pt-24">
        <Split id="rooms" eyebrow="Rooms and stay options" title="Somewhere quiet that is yours." photo={media.bedTogether} banner>
          <p>Ask about the rooms and stay options open for your dates. We will walk you through them in person.</p>
        </Split>
        <Split id="dining" eyebrow="Dining" title="Food for the weeks of recovery." photo={media.motherWindow} reverse>
          <p>Tell us what you eat at home and what you need now, and we will talk through how meals work.</p>
        </Split>
        <Split id="care-areas" eyebrow="Care and treatment areas" title="Where care happens." photo={media.finger} banner>
          <p>Kept calm and unhurried. See them when you visit.</p>
        </Split>
        <Split id="common" eyebrow="Common facilities" title="Room for company." photo={media.motherHold} reverse>
          <p>Shared space for family visits and for the company of other women.</p>
        </Split>
      </div>

      <section id="facilities-gallery" className="section">
        <div className="wrap">
          <Head eyebrow="Facilities gallery" title="Small moments from the house." />
          <div className="mt-12">
            <GalleryGrid items={gallery} />
          </div>
        </div>
      </section>

      <ClosingInvite
        eyebrow="Visiting"
        title="Come and see it for yourself."
        text="Write to the Hub and we will arrange a time to walk you through the house in Manjeri."
        href="/perinatal-hub/contact"
        label="Write to the Hub"
      />
    </>
  );
}
