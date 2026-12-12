import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { departments } from "@/lib/site";

/**
 * The four departments, each in its own composition and its own approved colour
 * pairing: MoChef on Forest Sage with Soft Gold, Atmosphere on Warm Linen with
 * Soft Gold, Fresh Fabrics on Warm Linen with Moby Rose, and The Welcome Team
 * on Deep Rose-Plum. No illustrations are invented while the SVGs are missing.
 */
export function ExperienceReel() {
  return (
    <div className="px-6 md:px-12 lg:px-16">
      <div className="mx-auto max-w-[1300px] space-y-5 pb-4">
        {departments.map((item, index) => {
          const numeral = String(index + 1).padStart(2, "0");

          if (item.tone === "sage") {
            return (
              <Reveal key={item.name}>
                <article className="lift grid gap-8 rounded-[2rem] bg-sage px-7 py-12 text-linen md:grid-cols-12 md:items-end md:px-12 md:py-16">
                  <div className="md:col-span-8">
                    <Eyebrow on="sage">{item.name}</Eyebrow>
                    <h2 className="mt-5 font-serif text-[clamp(2rem,4.4vw,3.4rem)] leading-tight">{item.line}</h2>
                    <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed text-linen/85">{item.text}</p>
                  </div>
                  <p className="font-serif text-[clamp(3rem,6vw,5rem)] leading-none text-gold md:col-span-4 md:text-right">
                    {numeral}
                  </p>
                </article>
              </Reveal>
            );
          }

          if (item.tone === "linen") {
            return (
              <Reveal key={item.name}>
                <article className="lift rounded-[2rem] border border-gold/60 px-7 py-14 text-center md:px-12 md:py-20">
                  <p className="font-serif text-[1.4rem] leading-none text-gold">{numeral}</p>
                  <div className="mx-auto mt-6 max-w-2xl">
                    <Eyebrow center>{item.name}</Eyebrow>
                    <h2 className="mt-5 font-serif text-[clamp(2rem,4vw,3.2rem)] leading-tight">{item.line}</h2>
                    <p className="mx-auto mt-6 max-w-md text-[1.05rem] leading-relaxed text-plum/80">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            );
          }

          if (item.tone === "rose") {
            return (
              <Reveal key={item.name}>
                <article className="lift grid gap-8 rounded-[2rem] bg-rose/12 px-7 py-12 md:grid-cols-12 md:items-center md:px-12 md:py-16">
                  <p className="font-serif text-[clamp(3rem,6vw,5rem)] leading-none text-rose md:col-span-4">
                    {numeral}
                  </p>
                  <div className="md:col-span-8 md:text-right">
                    <div className="md:flex md:justify-end">
                      <Eyebrow>{item.name}</Eyebrow>
                    </div>
                    <h2 className="mt-5 font-serif text-[clamp(1.9rem,3.6vw,3rem)] leading-tight">{item.line}</h2>
                    <p className="mt-6 text-[1.05rem] leading-relaxed text-plum/80 md:ml-auto md:max-w-md">
                      {item.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          }

          return (
            <Reveal key={item.name}>
              <article className="lift group rounded-[2rem] bg-plum px-7 py-14 text-center text-linen md:px-12 md:py-20">
                <span
                  aria-hidden="true"
                  className="mx-auto block h-4 w-4 rotate-45 border border-gold transition-transform duration-500 group-hover:rotate-[135deg]"
                />
                <p className="mt-6 font-serif text-[1.4rem] leading-none text-gold">{numeral}</p>
                <div className="mx-auto mt-6 max-w-2xl">
                  <Eyebrow on="sage" center>
                    {item.name}
                  </Eyebrow>
                  <h2 className="mt-5 font-serif text-[clamp(2rem,4vw,3.2rem)] leading-tight">{item.line}</h2>
                  <p className="mx-auto mt-6 max-w-md text-[1.05rem] leading-relaxed text-linen/85">{item.text}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
