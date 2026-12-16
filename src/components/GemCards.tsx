import Link from "next/link";
import { Eyebrow } from "@/components/Eyebrow";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { SwipeRail } from "@/components/SwipeRail";
import { media, type Photo } from "@/lib/media";
import { stays } from "@/lib/site";

/**
 * The Gem Collection. Each stay uses an approved photograph with a brand overlay.
 * Durations and prices stay hidden until Moby confirms them.
 */

const grounds: { photo: Photo; overlay: string }[] = [
  { photo: media.motherClose, overlay: "from-plum/80 via-plum/55 to-plum/35" },
  { photo: media.bedTogether, overlay: "from-rose/85 via-rose/60 to-plum/45" },
  { photo: media.motherCarry, overlay: "from-sage/85 via-sage/60 to-plum/40" },
  { photo: media.rest, overlay: "from-plum/75 via-plum/50 to-gold/35" },
];

function StayCard({
  stay,
  ground,
  href,
  sizes,
}: {
  stay: (typeof stays)[number];
  ground: (typeof grounds)[number];
  href: string;
  sizes: string;
}) {
  return (
    <Link
      href={href}
      className="lift group relative flex h-full min-h-[18rem] flex-col justify-end overflow-hidden rounded-[1.5rem] text-linen sm:min-h-[22rem]"
    >
      <PlaceImage
        photo={ground.photo}
        className="drift transition duration-700 group-hover:scale-[1.04] motion-reduce:transform-none"
        sizes={sizes}
      />
      <div className={`absolute inset-0 bg-gradient-to-t ${ground.overlay}`} aria-hidden="true" />
      <span className="relative z-10 flex flex-col gap-3 px-6 pb-7 pt-16">
        <span
          aria-hidden="true"
          className="block h-3.5 w-3.5 rotate-45 border border-gold transition-transform duration-500 group-hover:rotate-[135deg]"
        />
        <h3 className="font-serif text-[clamp(1.6rem,2.2vw,2.1rem)] leading-none">{stay.name}</h3>
        <p className="text-[0.98rem] leading-relaxed text-linen/90">{stay.line}</p>
      </span>
    </Link>
  );
}

export function GemCards({
  eyebrow = "The Gem Collection",
  title = "Four Stays. One Promise of Care.",
  intro,
  href = "/the-hills/the-retreat",
}: {
  eyebrow?: string;
  title?: string;
  intro?: string;
  href?: string;
}) {
  return (
    <section className="px-5 py-10 sm:px-6 md:px-12 md:py-16 lg:px-16">
      <Reveal className="mx-auto max-w-3xl text-center">
        <Eyebrow center>{eyebrow}</Eyebrow>
        <h2 className="mt-4 text-[clamp(1.7rem,5vw,3rem)] sm:mt-5 lg:whitespace-nowrap">{title}</h2>
        {intro ? <p className="mx-auto mt-3 max-w-xl text-[1rem] leading-relaxed sm:mt-4 sm:text-[1.05rem]">{intro}</p> : null}
      </Reveal>

      <div className="mx-auto mt-8 max-w-[1300px] sm:mt-10">
        <SwipeRail
          hint="Swipe to explore"
          desktop={
            <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {stays.map((stay, index) => {
                const ground = grounds[index];
                return (
                  <li key={stay.name} className="h-full">
                    <Reveal delay={index * 0.08} className="h-full">
                      <StayCard
                        stay={stay}
                        ground={ground}
                        href={href}
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      />
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          }
        >
          {stays.map((stay, index) => (
            <StayCard
              key={stay.name}
              stay={stay}
              ground={grounds[index]}
              href={href}
              sizes="85vw"
            />
          ))}
        </SwipeRail>
      </div>
    </section>
  );
}
