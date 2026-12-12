import { ArrowDown, ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { values } from "@/lib/site";

/**
 * Nurture, Grace, Trust, Roots as a progression: numbered cards joined by a
 * gold arrow, side by side on desktop and a single column on a phone.
 */
export function ValueFlow({
  eyebrow,
  title,
  tone = "linen",
}: {
  eyebrow: string;
  title: string;
  tone?: "linen" | "sage";
}) {
  const onSage = tone === "sage";

  return (
    <section
      className={`px-6 py-20 md:px-12 md:py-24 lg:px-16 ${onSage ? "bg-sage text-linen" : "border-y border-sage/15"}`}
    >
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow on={onSage ? "sage" : "linen"} center>
          {eyebrow}
        </Eyebrow>
        <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,2.9rem)]">{title}</h2>
      </Reveal>

      <ol className="mx-auto mt-14 flex max-w-[1300px] flex-col gap-4 lg:flex-row lg:items-stretch">
        {values.map((item, index) => (
          <li key={item.name} className="flex flex-col items-center gap-4 lg:flex-1 lg:flex-row lg:items-stretch">
            <Reveal delay={index * 0.08} className="h-full w-full">
              <article
                className={`lift group h-full rounded-[1.5rem] border px-6 py-8 ${
                  onSage
                    ? "border-linen/25 hover:border-gold"
                    : "border-sage/20 bg-linen hover:border-gold"
                }`}
              >
                <p className="font-serif text-[1.6rem] leading-none text-gold">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-5 font-serif text-[1.75rem] leading-none">{item.name}</h3>
                <p className={`mt-3 text-[0.98rem] leading-relaxed ${onSage ? "text-linen/85" : "text-plum/80"}`}>
                  {item.text}
                </p>
              </article>
            </Reveal>

            {index < values.length - 1 ? (
              <span className="flex shrink-0 items-center" aria-hidden="true">
                <ArrowDown className="h-5 w-5 text-gold lg:hidden" />
                <ArrowRight className="hidden h-5 w-5 text-gold lg:block" />
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
