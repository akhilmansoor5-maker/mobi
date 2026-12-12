import Link from "next/link";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { stays } from "@/lib/site";

/**
 * The Gem Collection. Each stay carries its own ground drawn from the brand
 * palette, so the four read as four rather than one list. Durations and prices
 * stay hidden until Moby confirms them.
 */

const grounds = [
  "bg-plum/[0.06] border-plum/20",
  "bg-rose/15 border-rose/40",
  "bg-sage/18 border-sage/40",
  "bg-gold/30 border-gold/60",
] as const;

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
    <section className="px-6 py-20 md:px-12 md:py-24 lg:px-16">
      <Reveal className="mx-auto max-w-3xl text-center">
        <Eyebrow center>{eyebrow}</Eyebrow>
        <h2 className="mt-6 text-[clamp(1.9rem,3.2vw,3rem)] lg:whitespace-nowrap">{title}</h2>
        {intro ? <p className="mx-auto mt-5 max-w-xl text-[1.05rem] leading-relaxed">{intro}</p> : null}
      </Reveal>

      <ul className="mx-auto mt-14 grid max-w-[1300px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stays.map((stay, index) => (
          <li key={stay.name} className="h-full">
            <Reveal delay={index * 0.08} className="h-full">
              <Link
                href={href}
                className={`lift group flex h-full flex-col justify-between gap-7 rounded-[1.5rem] border px-6 py-7 hover:border-gold sm:min-h-[14rem] sm:gap-10 sm:py-8 ${grounds[index]}`}
              >
                <span
                  aria-hidden="true"
                  className="block h-3.5 w-3.5 rotate-45 border border-gold transition-transform duration-500 group-hover:rotate-[135deg]"
                />
                <span className="block">
                  <h3 className="font-serif text-[clamp(1.6rem,2.2vw,2.1rem)] leading-none">{stay.name}</h3>
                  <p className="mt-3 text-[0.98rem] leading-relaxed text-plum/80">{stay.line}</p>
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
