import Link from "next/link";
import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { FeatureSection } from "@/components/FeatureSection";
import { ParentChrome } from "@/components/ParentChrome";
import { Reveal } from "@/components/Reveal";
import { serviceAreas } from "@/lib/content";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Services",
  description:
    "Pregnancy and maternity care, postnatal care, and mother and baby wellness at Moby Perinatal Hub in Manjeri and The Hills by Moby.",
  path: "/services",
  siteName: "Moby",
});

const tones = ["sage", "rose", "plum"] as const;

export default function ServicesPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.finger} eyebrow="Our Services" title="Care that begins with her.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Expert pregnancy and postnatal care. Personalised care for you and your little one.
        </p>
      </CinematicHero>

      {/* Services overview */}
      <section className="px-5 pb-6 pt-12 sm:px-6 md:px-12 md:pt-16 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Services overview</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-tight">Three areas of maternal care.</h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-plum/80">
            Each one is held at Moby Perinatal Hub in Manjeri, and shaped around the mother it is for.
          </p>
        </Reveal>

        <nav aria-label="Service areas" className="mx-auto mt-9 grid max-w-[1100px] gap-3 sm:grid-cols-3">
          {serviceAreas.map((area, index) => (
            <Link
              key={area.id}
              href={`#${area.id}`}
              className={`lift flex items-center gap-4 rounded-[1.25rem] px-5 py-5 ${
                index === 0 ? "bg-sage text-linen" : index === 1 ? "bg-rose text-linen" : "bg-plum text-linen"
              }`}
            >
              <span className="font-serif text-[1.6rem] leading-none text-gold">{String(index + 1).padStart(2, "0")}</span>
              <span className="font-serif text-[1.2rem] leading-tight">{area.name}</span>
            </Link>
          ))}
        </nav>
      </section>

      {serviceAreas.map((area, index) => (
        <FeatureSection
          key={area.id}
          id={area.id}
          index={index}
          eyebrow={area.eyebrow}
          title={area.name}
          line={area.line}
          lead={area.lead}
          photo={area.photo}
          tone={tones[index]}
          reverse={index % 2 === 1}
          details={area.details}
          pendingTitle="Care details from Moby"
          pendingText="Specific inclusions are agreed with you directly, and listed here once Moby approves them for publication."
          cta={{ href: "/perinatal-hub/services", label: "Care at the Hub" }}
        />
      ))}

      {/* Service enquiry */}
      <section className="px-4 pb-14 pt-8 sm:px-5 md:px-10 md:pb-20 lg:px-16">
        <Reveal className="mx-auto grid max-w-[1300px] gap-6 rounded-[1.75rem] border border-gold/60 px-6 py-10 sm:rounded-[2rem] md:px-12 md:py-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Eyebrow>Service enquiry</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.8rem,5vw,2.7rem)] leading-tight">Tell us where you are in it.</h2>
            <p className="mt-4 max-w-lg text-[1.02rem] leading-relaxed text-plum/80">
              Before the birth or after it — share a little about yourself, and the care team will take the conversation
              from there.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <Button href="/contact">Enquire</Button>
            <Button href="/residential-care" variant="line">
              Residential care
            </Button>
          </div>
        </Reveal>
      </section>
    </ParentChrome>
  );
}
