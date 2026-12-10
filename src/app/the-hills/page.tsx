import Link from "next/link";
import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { HomeHero } from "@/components/HomeHero";
import { Statement } from "@/components/Statement";
import { stays, values } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="px-6 py-16 md:px-12 md:py-20 lg:px-16">
        <div className="mx-auto max-w-[1100px]">
          <Eyebrow>The heart of The Hills</Eyebrow>
          <h2 className="mt-4 max-w-2xl text-[clamp(2.1rem,4vw,3.4rem)]">When a baby is born, a mother is born too.</h2>
          <p className="mt-5 max-w-xl text-[1.05rem] leading-relaxed">
            Everyone gathers for the baby. Moby gathers for her — a village of rest, care and company, begun by women
            in Malabar.
          </p>
          <ol className="mt-10 divide-y divide-sage/20 border-y border-sage/20">
            {values.map((item) => (
              <li key={item.name} className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline">
                <h3 className="font-serif text-3xl sm:col-span-4">{item.name}</h3>
                <p className="text-[1.02rem] leading-relaxed sm:col-span-8">{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-sage/15 px-6 py-16 md:px-12 md:py-20 lg:px-16">
        <div className="mx-auto max-w-[1100px]">
          <Eyebrow>The Gem Collection</Eyebrow>
          <h2 className="mt-4 max-w-xl text-[clamp(2.1rem,4vw,3.4rem)]">Four stays. One promise of care.</h2>
          <ul className="mt-8 divide-y divide-gold/50 border-y border-gold/50">
            {stays.map((stay) => (
              <li key={stay.name}>
                <Link
                  href="/the-hills/the-retreat"
                  className="flex items-baseline justify-between gap-6 py-5"
                >
                  <h3 className="font-serif text-[clamp(1.8rem,3vw,2.6rem)]">{stay.name}</h3>
                  {stay.days != null ? <span className="text-sm">{stay.days} days</span> : null}
                  {stay.price ? <span className="text-sm">{stay.price}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/the-hills/the-retreat">Explore The Retreat</Button>
          </div>
        </div>
      </section>

      <Statement />
    </>
  );
}
