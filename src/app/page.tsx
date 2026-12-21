import type { Metadata } from "next";
import Link from "next/link";
import { Button, TextLink } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { SwipeRail } from "@/components/SwipeRail";
import { reviews, serviceAreas, type CareArea } from "@/lib/content";
import { media } from "@/lib/media";
import { parentNav, site } from "@/lib/site";

const highlightOverlays = [
  "from-sage/85 via-sage/40 to-transparent",
  "from-rose/85 via-rose/40 to-transparent",
  "from-plum/85 via-plum/40 to-transparent",
];

function ServiceHighlight({ area, index }: { area: CareArea; index: number }) {
  return (
    <Link
      href={`/services#${area.id}`}
      className="lift group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.5rem] text-linen md:min-h-[26rem]"
    >
      <PlaceImage
        photo={area.photo}
        className="drift transition duration-700 group-hover:scale-[1.04] motion-reduce:transform-none"
        sizes="(min-width: 768px) 33vw, 85vw"
      />
      <div className={`absolute inset-0 bg-gradient-to-t ${highlightOverlays[index % 3]}`} aria-hidden="true" />
      <div className="relative z-10 px-6 pb-7 pt-20">
        <p className="font-serif text-[1.35rem] leading-none text-gold">{String(index + 1).padStart(2, "0")}</p>
        <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-linen/80">{area.eyebrow}</p>
        <h3 className="mt-2 font-serif text-[clamp(1.5rem,5vw,1.95rem)] leading-tight">{area.name}</h3>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-linen/90">{area.line}</p>
      </div>
    </Link>
  );
}

const description =
  "Moby gathers for the mother. The Hills by Moby is a Kerala hilltop wellness retreat. Moby Perinatal Hub is in Manjeri.";

const footerItems = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/residential-care", label: "Residential Care" },
  { href: "/facilities", label: "Facilities" },
  { href: "/locations", label: "Our Locations" },
  { href: "/team", label: "Our Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
] as const;

const footerElsewhere = [
  { href: "/the-hills", label: "The Hills by Moby" },
  { href: "/perinatal-hub", label: "Moby Perinatal Hub" },
] as const;

export const metadata: Metadata = {
  title: { absolute: "Moby | The Hills by Moby and the Perinatal Hub" },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Moby | The Hills by Moby and the Perinatal Hub",
    description,
    url: "/",
  },
};

export default function ParentPage() {
  return (
    <>
      <Navigation
        variant="parent"
        homeHref="/"
        items={parentNav}
        wordmark="Moby"
        cta={{ href: "/contact", label: "Enquire" }}
      />

      <CinematicHero
        photo={media.motherHold}
        eyebrow="Moby"
        tagline={site.tagline}
        title={
          <>
            Where a mother
            <span className="mt-1 block">finds her village.</span>
          </>
        }
        focus="object-[center_30%]"
      >
        <p className="text-[1.05rem] leading-relaxed text-linen/90">
          The Hills by Moby, and Moby Perinatal Hub in Manjeri.
        </p>
        <div className="mt-6 flex justify-center sm:mt-8">
          <Button href="/contact" className="w-full max-w-xs sm:w-auto">
            Enquire
          </Button>
        </div>
      </CinematicHero>

      <section className="px-5 pb-8 pt-10 sm:px-6 md:px-12 md:pb-10 md:pt-14 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-[clamp(1.85rem,6vw,3.1rem)] leading-tight">
            When a baby is born,
            <span className="mt-1 block text-rose">a mother is born too.</span>
          </h2>
          <div className="mx-auto mt-6 h-px w-12 bg-gold sm:mt-7" aria-hidden="true" />
          <p className="mt-6 text-base leading-relaxed text-plum/85 sm:mt-7 sm:text-lg">
            The world gathers for the baby. Moby gathers for her — through two experiences under one brand.
          </p>
        </Reveal>
      </section>

      <section className="px-4 pb-10 sm:px-5 md:px-10 md:pb-14 lg:px-16">
        <div className="mx-auto max-w-[1300px]">
          <SwipeRail
            hint="Swipe the experiences"
            desktop={
              <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
                <Reveal>
                  <Link
                    href="/the-hills"
                    className="lift group relative flex min-h-[20rem] flex-col justify-end overflow-hidden rounded-[2rem] text-linen md:min-h-[24rem]"
                  >
                    <PlaceImage
                      photo={media.mist}
                      className="drift transition duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-sage/75 via-sage/35 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="relative z-10 px-7 pb-9 pt-24 md:px-10">
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">
                        A Moby Wellness Retreat
                      </p>
                      <h3 className="mt-3 text-[clamp(1.7rem,5vw,2.6rem)] leading-tight">The Hills by Moby</h3>
                      <p className="mt-3 max-w-sm text-[1.02rem] leading-relaxed text-linen/90">
                        {site.positioning}. {site.tagline}
                      </p>
                      <span className="mt-7 inline-flex min-h-10 items-center rounded-full bg-linen px-6 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-sage">
                        Enter The Hills
                      </span>
                    </div>
                  </Link>
                </Reveal>
                <Reveal delay={0.08}>
                  <Link
                    href="/perinatal-hub"
                    className="lift group relative flex min-h-[20rem] flex-col justify-end overflow-hidden rounded-[2rem] text-linen md:min-h-[24rem]"
                  >
                    <PlaceImage
                      photo={media.bedTogether}
                      className="drift transition duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-plum/70 via-plum/30 to-transparent"
                      aria-hidden="true"
                    />
                    <div className="relative z-10 px-7 pb-9 pt-24 md:px-10">
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold">
                        Manjeri, Malappuram
                      </p>
                      <h3 className="mt-3 text-[clamp(1.7rem,5vw,2.6rem)] leading-tight">Moby Perinatal Hub</h3>
                      <p className="mt-3 max-w-sm text-[1.02rem] leading-relaxed text-linen/90">
                        The first home of Moby&apos;s care — where a new mother could rest and be looked after.
                      </p>
                      <span className="mt-7 inline-flex min-h-10 items-center rounded-full bg-linen px-6 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-sage">
                        Visit the Hub
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </div>
            }
          >
            <Link
              href="/the-hills"
              className="lift group relative flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-[1.5rem] text-linen"
            >
              <PlaceImage
                photo={media.mist}
                className="drift transition duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
                sizes="85vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-sage/75 via-sage/35 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 px-5 pb-7 pt-20">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold">
                  A Moby Wellness Retreat
                </p>
                <h3 className="mt-3 text-[clamp(1.55rem,6vw,2.1rem)] leading-tight">The Hills by Moby</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-linen/90">
                  {site.positioning}. {site.tagline}
                </p>
                <span className="mt-6 inline-flex min-h-10 items-center rounded-full bg-linen px-5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-sage">
                  Enter The Hills
                </span>
              </div>
            </Link>
            <Link
              href="/perinatal-hub"
              className="lift group relative flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-[1.5rem] text-linen"
            >
              <PlaceImage
                photo={media.bedTogether}
                className="drift transition duration-700 group-hover:scale-[1.03] motion-reduce:transform-none"
                sizes="85vw"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-plum/70 via-plum/30 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 px-5 pb-7 pt-20">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold">
                  Manjeri, Malappuram
                </p>
                <h3 className="mt-3 text-[clamp(1.55rem,6vw,2.1rem)] leading-tight">Moby Perinatal Hub</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-linen/90">
                  The first home of Moby&apos;s care — where a new mother could rest and be looked after.
                </p>
                <span className="mt-6 inline-flex min-h-10 items-center rounded-full bg-linen px-5 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-sage">
                  Visit the Hub
                </span>
              </div>
            </Link>
          </SwipeRail>
          <div className="mt-6 flex justify-center">
            <TextLink href="/locations">All Moby locations</TextLink>
          </div>
        </div>
      </section>

      <section className="px-6 pb-12 md:px-12 md:pb-14 lg:px-16">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow center>About Moby</Eyebrow>
          <h2 className="mt-5 text-[clamp(2rem,3.6vw,3.2rem)] leading-tight">A village, rebuilt around her.</h2>
        </Reveal>
        <Reveal className="mx-auto mt-10 max-w-2xl space-y-5 text-center text-[1.05rem] leading-relaxed text-plum/85">
          <p>
            Moby is a maternal and baby wellness brand. It began when friends in Malabar noticed that the village
            around a new mother had quietly disappeared — and chose to rebuild it together.
          </p>
          <p>
            Its purpose is simple: gather for the mother, so she can rest, recover, and rise into her new life with
            company beside her.
          </p>
          <p>
            Today that care lives in two experiences —{" "}
            <Link href="/the-hills" className="border-b border-gold text-sage">
              The Hills by Moby
            </Link>{" "}
            and{" "}
            <Link href="/perinatal-hub" className="border-b border-gold text-sage">
              Moby Perinatal Hub
            </Link>{" "}
            in Manjeri — both held under one brand.
          </p>
        </Reveal>
      </section>

      <section className="px-5 pb-12 sm:px-6 md:px-12 md:pb-16 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Service highlights</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-tight">Care that begins with her.</h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-plum/80">
            Expert pregnancy and postnatal care. Personalised care for you and your little one.
          </p>
        </Reveal>

        <div className="mx-auto mt-9 max-w-[1300px]">
          <SwipeRail
            hint="Swipe the care areas"
            desktop={
              <ul className="grid gap-5 md:grid-cols-3">
                {serviceAreas.map((area, index) => (
                  <li key={area.id}>
                    <Reveal delay={index * 0.07} className="h-full">
                      <ServiceHighlight area={area} index={index} />
                    </Reveal>
                  </li>
                ))}
              </ul>
            }
          >
            {serviceAreas.map((area, index) => (
              <ServiceHighlight key={area.id} area={area} index={index} />
            ))}
          </SwipeRail>
        </div>

        <div className="mt-8 flex justify-center">
          <TextLink href="/services">All services</TextLink>
        </div>
      </section>

      <section className="px-4 pb-12 sm:px-5 md:px-10 md:pb-16 lg:px-16">
        <Reveal className="mx-auto grid max-w-[1300px] overflow-hidden rounded-[1.75rem] bg-sage text-linen sm:rounded-[2rem] lg:grid-cols-12">
          <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:col-span-6 lg:aspect-auto lg:min-h-[30rem]">
            <PlaceImage photo={media.motherCarry} className="drift object-[center_35%]" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div className="flex flex-col justify-center px-6 py-10 sm:px-8 md:px-12 md:py-14 lg:col-span-6">
            <Eyebrow on="sage">Residential care</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.85rem,5vw,2.9rem)] leading-tight">A place to stay, and be looked after.</h2>
            <p className="mt-4 font-serif text-[clamp(1.2rem,3.5vw,1.55rem)] text-linen/90">{site.promise}</p>
            <ul className="mt-7 space-y-4">
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rotate-45 border border-gold" aria-hidden="true" />
                <p className="text-[0.98rem] leading-relaxed text-linen/85">
                  <span className="font-semibold text-linen">The Hills by Moby.</span> The Gem Collection — four stays,
                  one promise of care — on a Kerala hilltop.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rotate-45 border border-gold" aria-hidden="true" />
                <p className="text-[0.98rem] leading-relaxed text-linen/85">
                  <span className="font-semibold text-linen">Moby Perinatal Hub.</span> A stay in Manjeri, where she is
                  not on her own.
                </p>
              </li>
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="/residential-care" variant="linen">
                Residential care
              </Button>
              <Button href="/contact" variant="lineLight">
                Enquire about a stay
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="px-6 pb-12 md:px-12 md:pb-14 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Google Reviews</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,3.2vw,2.8rem)]">What mothers say</h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-plum/80">
            Live Google Reviews will appear here once the review feed is connected.
          </p>
        </Reveal>

        {reviews.length ? (
          <ul className="mx-auto mt-10 grid max-w-[1100px] gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <li key={`${review.author}-${review.text.slice(0, 16)}`}>
                <figure className="h-full rounded-[1.5rem] border border-sage/20 bg-linen px-6 py-7">
                  <blockquote className="font-serif text-[1.2rem] leading-snug">“{review.text}”</blockquote>
                  <figcaption className="mt-4 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-sage">
                    {review.author}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
        <Reveal className="mx-auto mt-10 max-w-[900px]">
          <div className="rounded-[2rem] border border-dashed border-sage/40 bg-sage/[0.05] px-7 py-14 text-center md:px-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-linen">
              <span className="font-serif text-2xl leading-none text-gold" aria-hidden="true">
                G
              </span>
            </div>
            <p className="mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">
              Awaiting Google Reviews integration
            </p>
            <p className="mx-auto mt-4 max-w-md text-[1.02rem] leading-relaxed text-plum/70">
              No sample ratings or invented quotes are shown. When Moby supplies the Google Business profile, this
              section will display real reviews.
            </p>
          </div>
        </Reveal>
        )}
      </section>

      <section className="px-4 py-10 sm:px-5 md:px-10 md:py-14 lg:px-16">
        <Reveal>
          <div className="mx-auto flex min-h-[36svh] max-w-[1300px] flex-col items-center justify-center rounded-[1.75rem] bg-rose px-5 py-14 text-center text-linen sm:rounded-[2rem] sm:px-6 sm:py-16 md:px-16 md:py-20">
            <span className="h-px w-12 bg-linen/60" aria-hidden="true" />
            <p className="mt-6 max-w-3xl font-serif text-[clamp(1.85rem,7vw,3.6rem)] leading-tight sm:mt-8">
              {site.promise}
            </p>
            <p className="mt-5 font-serif text-[clamp(1.25rem,4vw,1.8rem)] text-linen/90 sm:mt-7">
              Because every mother deserves a village.
            </p>
            <div className="mt-8 w-full max-w-xs sm:mt-10 sm:w-auto">
              <Button href="/contact" variant="linen" className="w-full sm:w-auto">
                Enquire
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      <Footer
        items={footerItems}
        elsewhere={footerElsewhere}
        showLogo
        title="Moby"
        detail="The Hills by Moby, and Moby Perinatal Hub in Manjeri."
        homeHref="/"
        closing="A village, rebuilt around her."
      />
    </>
  );
}
