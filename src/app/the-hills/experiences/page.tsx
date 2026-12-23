import { TextLink } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Head, Ledger, Split, SubNav } from "@/components/Sections";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { departments } from "@/lib/site";

export const metadata = pageMeta({
  title: "Experiences",
  description:
    "Care and facilities at The Hills by Moby: pregnancy, postnatal, mother and baby wellness, dining, and common spaces.",
  path: "/the-hills/experiences",
});

const sections = [
  { id: "services", label: "Services" },
  { id: "pregnancy", label: "Pregnancy" },
  { id: "postnatal", label: "Postnatal" },
  { id: "wellness", label: "Wellness" },
  { id: "dining", label: "Dining" },
  { id: "care-areas", label: "Care areas" },
  { id: "common", label: "Common spaces" },
  { id: "facilities-gallery", label: "Gallery" },
  { id: "enquiry", label: "Enquiry" },
];

export default function ExperiencesPage() {
  const [kitchen, spa, fabrics, welcome] = departments;

  return (
    <>
      <CinematicHero
        photo={media.motherCarry}
        eyebrow="Experiences"
        title="Four departments. One hill."
        focus="object-[center_35%]"
      >
        <p>MoChef, Atmosphere, Fresh Fabrics, and The Welcome Team. Care, held in one house.</p>
      </CinematicHero>

      <SubNav items={sections} />

      <section id="services" className="section">
        <div className="wrap">
          <Head
            eyebrow="Services overview"
            title="One standard of care."
            lede="Each department keeps one part of her day. Together they are the village she came for."
          />
          <Ledger items={departments.map((item) => ({ name: item.name, text: `${item.line} ${item.text}` }))} />
        </div>
      </section>

      <Split id="pregnancy" eyebrow="Pregnancy and maternity care" title="The months before." photo={media.motherWindow} banner>
        <p>A time to be listened to, and to plan the weeks after the birth before they arrive.</p>
        <p>Tell us where you are, and we will set out what is possible for you.</p>
      </Split>
      <Split id="postnatal" eyebrow="Postnatal care" title="The weeks after, taken at her pace." photo={media.bedTogether} reverse>
        <p>Rest, warm food and quiet company while her body recovers and a new rhythm forms.</p>
      </Split>
      <Split id="wellness" eyebrow="Mother and baby wellness" title="Both of them, together." photo={media.finger} banner>
        <p>Care that keeps mother and baby in view at once, with room for both to settle.</p>
      </Split>

      <Split id="dining" eyebrow="Dining" title={kitchen.line} photo={media.motherHold} reverse>
        <p>{kitchen.text}</p>
      </Split>
      <Split id="care-areas" eyebrow="Care and treatment areas" title={spa.line} photo={media.rest}>
        <p>{spa.text}</p>
      </Split>

      <section id="common" className="section">
        <div className="wrap">
          <Head eyebrow="Common facilities" title="The rest of the house." />
          <Ledger items={[fabrics, welcome].map((item) => ({ name: item.name, text: `${item.line} ${item.text}` }))} />
          <div className="mt-10">
            <TextLink href="/the-hills/our-team">Meet Our Team</TextLink>
          </div>
        </div>
      </section>

      <section id="facilities-gallery" className="section-tight">
        <div className="wrap">
          <Head eyebrow="Facilities gallery" title="Small moments from the house." />
          <div className="mt-12">
            <GalleryGrid />
          </div>
        </div>
      </section>

      <ClosingInvite
        id="enquiry"
        eyebrow="Service enquiry"
        title="Care begins with a conversation."
        text="When you are ready, we would love to hear what you are hoping for."
      />
    </>
  );
}
