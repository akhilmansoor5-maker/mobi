import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { values } from "@/lib/site";

/**
 * Nurture → Grace → Trust → Roots as a connected care cycle.
 * Desktop: circular lifecycle. Mobile: stacked cards on the same path.
 */
export function ValueFlow({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
  tone?: "linen" | "sage";
}) {
  return (
    <section className="px-5 py-12 sm:px-6 md:px-12 md:py-20 lg:px-16">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow center>{eyebrow}</Eyebrow>
        <h2 className="mt-4 text-[clamp(1.7rem,5vw,2.9rem)] sm:mt-5">{title}</h2>
      </Reveal>

      {/* Mobile / tablet: vertical cycle */}
      <ol className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:mt-12 sm:gap-4 lg:hidden">
        {values.map((item, index) => (
          <li key={item.name}>
            <Reveal delay={index * 0.06}>
              <article className="lift rounded-[1.5rem] border border-sage/25 bg-sage/[0.06] px-6 py-7 text-center">
                <p className="font-serif text-[1.4rem] leading-none text-gold">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-serif text-[1.7rem] leading-none">{item.name}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-plum/80">{item.text}</p>
              </article>
            </Reveal>
            {index < values.length - 1 ? (
              <div className="mx-auto my-1 flex h-6 w-px justify-center bg-gold/60" aria-hidden="true" />
            ) : null}
          </li>
        ))}
      </ol>

      {/* Desktop: circular lifecycle */}
      <div className="relative mx-auto mt-16 hidden aspect-square max-w-[640px] lg:block">
        <div
          className="pointer-events-none absolute inset-[12%] rounded-full border border-gold/50"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-[22%] rounded-full border border-dashed border-sage/30"
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-[9.5rem] text-center">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-sage">How we care</p>
            <p className="mt-2 font-serif text-[1.35rem] leading-snug text-plum">A cycle, held for her.</p>
          </div>
        </div>

        {values.map((item, index) => {
          const positions = [
            "left-1/2 top-0 w-[13.5rem] -translate-x-1/2",
            "right-0 top-1/2 w-[13.5rem] -translate-y-1/2",
            "bottom-0 left-1/2 w-[13.5rem] -translate-x-1/2",
            "left-0 top-1/2 w-[13.5rem] -translate-y-1/2",
          ];
          return (
            <Reveal key={item.name} delay={index * 0.08} className={`absolute ${positions[index]}`}>
              <article className="lift rounded-[1.35rem] border border-sage/25 bg-linen px-5 py-5 text-center shadow-[0_16px_40px_-28px_rgba(70,96,76,0.55)]">
                <p className="font-serif text-[1.25rem] leading-none text-gold">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-serif text-[1.45rem] leading-none">{item.name}</h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-plum/80">{item.text}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
