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
    <section className="px-6 py-20 md:px-12 md:py-28 lg:px-20">
      <div className="mx-auto max-w-4xl border border-gold/60 px-6 py-16 text-center md:px-16 md:py-24">
        <div className="flex justify-center">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h2 className="mx-auto mt-8 max-w-3xl text-[clamp(2.4rem,5vw,4.6rem)]">{title}</h2>
        <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-plum-soft">{text}</p>
        <div className="mt-10">
          <Button href={href}>{label}</Button>
        </div>
      </div>
    </section>
  );
}
