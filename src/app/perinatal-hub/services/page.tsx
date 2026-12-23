import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Button } from "@/components/Button";
import { Head, Ledger, Split, SubNav } from "@/components/Sections";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { hubCare, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Care",
  description: `Pregnancy, postnatal and residential care at ${site.hubName} in Manjeri.`,
  path: "/perinatal-hub/services",
  siteName: site.hubName,
});

const sections = [
  { id: "services", label: "Services" },
  { id: "pregnancy", label: "Pregnancy" },
  { id: "postnatal", label: "Postnatal" },
  { id: "wellness", label: "Wellness" },
  { id: "residential", label: "Residential care" },
  { id: "stay", label: "The stay" },
  { id: "mother", label: "Mother care" },
  { id: "baby", label: "Baby care" },
  { id: "meals", label: "Support & meals" },
  { id: "enquiry", label: "Enquiry" },
];

export default function HubCarePage() {
  return (
    <>
      <CinematicHero photo={media.finger} eyebrow="Care" title="Care that begins with her.">
        <p>Pregnancy and postnatal care, personalised for a mother and her little one.</p>
      </CinematicHero>

      <SubNav items={sections} />

      <section id="services" className="section">
        <div className="wrap">
          <Head
            eyebrow="Services overview"
            title="Begun by women, for women."
            lede="What each area includes is set out with you, for the mother it is for."
          />
          <Ledger items={hubCare.map((item) => ({ name: item.name, text: item.line }))} />
        </div>
      </section>

      <Split id="pregnancy" eyebrow="Pregnancy and maternity care" title="The months before." photo={media.motherWindow} arch>
        <p>Someone paying attention while you prepare, with space to ask what you have been wondering about.</p>
      </Split>
      <Split id="postnatal" eyebrow="Postnatal care" title="The weeks after, taken at her pace." photo={media.bedTogether} reverse>
        <p>Rest and recovery, with care that follows how you are from week to week.</p>
      </Split>
      <Split id="wellness" eyebrow="Mother and baby wellness" title="Both of them, together." photo={media.finger} arch>
        <p>Care that keeps mother and baby in view at once, with room for both to settle.</p>
      </Split>

      <section className="section-tight text-center">
        <div className="wrap">
          <Button href="#enquiry">Service enquiry</Button>
        </div>
      </section>

      <section id="residential" className="section bg-sage text-linen">
        <div className="wrap">
          <Head
            light
            eyebrow="Residential care overview"
            title="A stay where she is not on her own."
            lede="For the weeks when home is not enough, stay with us in Manjeri and let the days be held for you."
          />
        </div>
      </section>

      <div className="pt-12 md:pt-20">
        <Split id="stay" eyebrow="Stay experience" title="Slower days, arranged for rest." photo={media.rest}>
          <p>The length of the stay and what it includes are agreed with you before you arrive.</p>
        </Split>
        <Split id="mother" eyebrow="Mother care" title="Time to be held." photo={media.motherCarry} reverse arch>
          <p>Her days are arranged around rest and recovery, with someone paying attention to how she is.</p>
        </Split>
        <Split id="baby" eyebrow="Baby care" title="Close, while she learns her baby." photo={media.tinyHand}>
          <p>Company and an extra pair of hands, so feeding, settling and sleeping are not figured out alone.</p>
        </Split>
        <Split id="meals" eyebrow="Daily support and meals" title="Looked after, all day." photo={media.motherHold} reverse arch>
          <p>Meals and daily help are part of the conversation. Tell us what you eat and what your days need.</p>
        </Split>
      </div>

      <ClosingInvite
        id="enquiry"
        eyebrow="Enquiry"
        title="Tell us where you are in it."
        text="What care looks like is agreed with you: the weeks you need, and who is with you."
        href="/perinatal-hub/contact"
        label="Write to the Hub"
      />
    </>
  );
}
