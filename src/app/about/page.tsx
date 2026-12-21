import Link from "next/link";
import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ParentChrome } from "@/components/ParentChrome";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { SwipeRail } from "@/components/SwipeRail";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site, values } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Us",
  description: "Moby is a maternal and baby wellness brand — The Hills by Moby and Moby Perinatal Hub in Manjeri.",
  path: "/about",
  siteName: "Moby",
});

const valueTones = ["bg-sage text-linen", "bg-rose text-linen", "border border-gold/60 bg-linen text-plum", "bg-plum text-linen"];

const circle = [
  { who: "The mother", text: "Rest, recovery, reassurance, and space to find her rhythm." },
  { who: "Her husband", text: "Confidence in her safety, and in the quality of her care." },
  { who: "Her mother", text: "The prasavaraksha tradition, respected and not replaced." },
];

function ValueCard({ item, index }: { item: (typeof values)[number]; index: number }) {
  return (
    <article className={`lift flex h-full min-h-[13rem] flex-col justify-between rounded-[1.5rem] px-6 py-7 ${valueTones[index]}`}>
      <p className="font-serif text-[1.35rem] leading-none text-gold">{String(index + 1).padStart(2, "0")}</p>
      <div className="mt-8">
        <h3 className="font-serif text-[1.8rem] leading-none">{item.name}</h3>
        <p className="mt-3 text-[0.98rem] leading-relaxed opacity-85">{item.text}</p>
      </div>
    </article>
  );
}

export default function AboutPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.twoWomen} eyebrow="About Us" title="A village, rebuilt around her.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Moby gathers for the mother — through two experiences under one brand.
        </p>
      </CinematicHero>

      {/* Brand story */}
      <section className="px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:px-16">
        <Reveal className="mx-auto grid max-w-[1200px] items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Eyebrow>Brand story</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-tight">
              When a baby is born,
              <span className="block text-rose">a mother is born too.</span>
            </h2>
          </div>
          <div className="space-y-5 text-[1.05rem] leading-relaxed text-plum/85 lg:col-span-7">
            <p>
              It takes a village to raise a mother. As homes and families changed, that village quietly disappeared.
              The world gathers for the baby. Who gathers for the mother?
            </p>
            <p>
              Moby began when friends in Malabar chose to rebuild it together. In Malabar, women stepping into business
              is uncommon — they began anyway.
            </p>
            <p>
              The first home of that care was{" "}
              <Link href="/perinatal-hub" className="border-b border-gold text-sage">
                Moby Perinatal Hub
              </Link>{" "}
              in Manjeri. There was no grand launch; trust travelled from one conversation to the next.{" "}
              <Link href="/the-hills" className="border-b border-gold text-sage">
                The Hills by Moby
              </Link>{" "}
              is the next chapter.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Care philosophy */}
      <section className="px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:px-16">
        <div className="mx-auto max-w-[1300px] rounded-[1.75rem] bg-sage/[0.07] px-5 py-12 sm:rounded-[2rem] sm:px-8 md:px-12 md:py-16">
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow center>Care philosophy</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-tight">Hospitality, not hospital.</h2>
            <p className="mt-4 font-serif text-[clamp(1.2rem,3.5vw,1.6rem)] text-rose">{site.promise}</p>
            <p className="mx-auto mt-5 max-w-xl text-[1.02rem] leading-relaxed text-plum/80">
              The prasavaraksha tradition, brought into a considered hospitality experience — warm, assured and never
              rushed — with medical care quietly close by. Four values hold it together.
            </p>
          </Reveal>

          <div className="mt-10">
            <SwipeRail
              hint="Swipe the values"
              desktop={
                <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {values.map((item, index) => (
                    <li key={item.name}>
                      <Reveal delay={index * 0.06} className="h-full">
                        <ValueCard item={item} index={index} />
                      </Reveal>
                    </li>
                  ))}
                </ul>
              }
            >
              {values.map((item, index) => (
                <ValueCard key={item.name} item={item} index={index} />
              ))}
            </SwipeRail>
          </div>
        </div>
      </section>

      {/* Mother & baby wellness */}
      <section className="px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:px-16">
        <Reveal className="mx-auto grid max-w-[1300px] items-stretch gap-5 lg:grid-cols-12 lg:gap-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] sm:aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[30rem]">
            <PlaceImage photo={media.motherClose} className="drift" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div className="flex flex-col justify-center lg:col-span-6 lg:px-4">
            <Eyebrow>Mother &amp; baby wellness</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.9rem,5vw,2.9rem)] leading-tight">Both of them, looked after together.</h2>
            <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-plum/85">
              Moby is a maternal and baby wellness brand. Care is personalised for the mother and her little one, and
              it reaches the people gathered around her.
            </p>
            <ul className="mt-7 divide-y divide-sage/15 border-y border-sage/15">
              {circle.map((item) => (
                <li key={item.who} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-4">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sage">{item.who}</p>
                  <p className="text-[0.98rem] leading-relaxed text-plum/85">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Our approach */}
      <section className="px-4 pb-14 pt-6 sm:px-5 md:px-10 md:pb-20 lg:px-16">
        <Reveal className="mx-auto max-w-[1300px] rounded-[1.75rem] bg-rose px-6 py-12 text-center text-linen sm:rounded-[2rem] md:px-16 md:py-16">
          <Eyebrow on="sage" center>
            Our approach
          </Eyebrow>
          <h2 className="mx-auto mt-5 max-w-2xl text-[clamp(1.85rem,5vw,3rem)] leading-tight">
            Care that begins with her — agreed with her, never assumed.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[1.02rem] leading-relaxed text-linen/90">
            What each stay and each area of care includes is set out with you, for the mother it is for.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/contact" variant="linen">
              Enquire
            </Button>
            <Button href="/services" variant="lineLight">
              Our services
            </Button>
          </div>
        </Reveal>
      </section>
    </ParentChrome>
  );
}
