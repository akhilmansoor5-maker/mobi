import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CinematicHero } from "@/components/CinematicHero";
import { ClosingInvite } from "@/components/ClosingInvite";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { Head, Ledger, Split, Stays, SubNav } from "@/components/Sections";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { floors, site, suites } from "@/lib/site";

export const metadata = pageMeta({
  title: "Retreat Experience",
  description:
    "Residential care at The Hills by Moby: the Gem Collection stays, care for mother and baby, daily support and meals, rooms and suites.",
  path: "/the-hills/the-retreat",
});

const sections = [
  { id: "overview", label: "Residential care" },
  { id: "stays", label: "Stays" },
  { id: "mother", label: "Mother care" },
  { id: "baby", label: "Baby care" },
  { id: "meals", label: "Support & meals" },
  { id: "rooms", label: "Rooms" },
  { id: "enquiry", label: "Enquiry" },
];

const suitePhotos = [media.motherClose, media.bedTogether] as const;

export default function RetreatPage() {
  return (
    <>
      <CinematicHero
        photo={media.mist}
        eyebrow="Retreat Experience"
        title="Find your quiet. Find your village."
        tagline={site.tagline}
      >
        <p>{site.positioning}, with medical care quietly close by.</p>
      </CinematicHero>

      <SubNav items={sections} />

      <section id="overview" className="section">
        <div className="wrap">
          <Head
            eyebrow="Residential care"
            title="A place to stay, and be looked after."
            lede="The prasavaraksha tradition, held as hospitality. This chapter is a place to come and stay, inside a slower kind of attention."
          />
        </div>
      </section>

      <Stays id="stays" href="#enquiry" />

      <div className="pt-12 md:pt-20">
        <Split id="mother" eyebrow="Mother care" title="Time to be held." photo={media.rest} banner>
          <p>Her days are arranged around rest and recovery, with someone paying attention to how she is.</p>
          <p>Rituals at Atmosphere include The First Bath and The Mother’s Rest.</p>
        </Split>
        <Split id="baby" eyebrow="Baby care" title="Close, while she learns her baby." photo={media.tinyHand} reverse>
          <p>Company and an extra pair of hands, so feeding, settling and sleeping are not figured out alone.</p>
          <p>What your baby’s care includes is set out with you before the stay.</p>
        </Split>
        <Split id="meals" eyebrow="Daily support and meals" title="Where Chef Meets Mother." photo={media.motherWindow} banner>
          <p>MoChef is the kitchen of The Hills, with Amma’s Recipe and dining on the roof.</p>
          <p>Fresh Fabrics holds the laundry to a baby-safe standard, and The Welcome Team looks after the rest.</p>
        </Split>
      </div>

      <section id="rooms" className="section">
        <div className="wrap">
          <Head
            eyebrow="Rooms and stay options"
            title="Four floors. One climb."
            lede="One house, read from the ground up: four floors, one progression of care."
          />
          <Ledger
            items={floors.map((floor) => ({ name: floor.name, text: `${floor.level} floor` }))}
          />
          <ul className="mt-14 grid gap-6 md:grid-cols-2">
            {suites.map((suite, index) => (
              <li key={suite.name}>
                <Reveal delay={index * 0.08}>
                  <Link
                    href="#enquiry"
                    className="group relative flex aspect-[4/5] items-end overflow-hidden rounded-lg text-linen sm:aspect-[5/4]"
                  >
                    <PlaceImage photo={suitePhotos[index]} className="drift" sizes="(min-width: 768px) 50vw, 100vw" />
                    <span className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/25 to-transparent" />
                    <span className="relative flex w-full items-end justify-between gap-4 p-7 md:p-10">
                      <span>
                        <span className="label block text-gold">Ask about this suite</span>
                        <span className="mt-3 block font-serif text-[clamp(2rem,3.4vw,3rem)] leading-none">
                          {suite.name}
                        </span>
                      </span>
                      <ArrowUpRight className="h-7 w-7 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingInvite
        id="enquiry"
        eyebrow="Enquiry"
        title="Begin here."
        text="Tell us a little about you. We will take the conversation from there."
      />
    </>
  );
}
