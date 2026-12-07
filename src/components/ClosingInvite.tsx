import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";

export function ClosingInvite({
  eyebrow = "Begin",
  title,
  text,
  href = "/contact",
  label = "Get in Touch",
}: {
  eyebrow?: string;
  title: string;
  text: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="bg-rose-deep px-6 py-14 text-linen md:px-12 md:py-16 lg:px-20">
      <div className="mx-auto flex max-w-[1100px] flex-col items-start gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <Eyebrow on="sage">{eyebrow}</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)]">{title}</h2>
          <p className="mt-3 max-w-md text-base leading-relaxed text-linen/90">{text}</p>
        </div>
        <Button href={href} variant="lineLight">
          {label}
        </Button>
      </div>
    </section>
  );
}
