import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

/**
 * Framed Forest Sage invitation. It sits inside Warm Linen padding so the call
 * to action never runs straight into the linen colophon below it.
 */
export function ClosingInvite({
  eyebrow = "Begin",
  title,
  text,
  href = "/the-hills/contact",
  label = "Plan your stay",
}: {
  eyebrow?: string;
  title: string;
  text: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="px-6 pb-24 pt-16 md:px-12 md:pb-28 md:pt-20 lg:px-16">
      <Reveal className="mx-auto max-w-[1300px] rounded-[2rem] bg-sage px-6 py-16 text-center text-linen md:px-16 md:py-20">
        <div className="mx-auto max-w-2xl">
          <Eyebrow on="sage" center>
            {eyebrow}
          </Eyebrow>
          <h2 className="mt-6 text-[clamp(1.9rem,3.4vw,3rem)]">{title}</h2>
          <p className="mt-4 font-serif text-[clamp(1.4rem,2.2vw,1.8rem)] text-linen/90">{site.closing}</p>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-linen/85">{text}</p>
          <div className="mt-9 flex justify-center">
            <Button href={href} variant="linen">
              {label}
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
