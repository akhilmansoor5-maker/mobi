import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { site } from "@/lib/site";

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
    <section className="bg-sage px-6 py-16 text-linen md:px-12 md:py-20 lg:px-20">
      <div className="mx-auto flex max-w-[1100px] flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <Eyebrow on="sage">{eyebrow}</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)]">{title}</h2>
          <p className="font-emotion mt-3 text-[clamp(1.35rem,2.2vw,1.8rem)]">{site.closing}</p>
          <p className="mt-3 max-w-md text-base leading-relaxed">{text}</p>
        </div>
        <Button href={href} variant="linen">
          {label}
        </Button>
      </div>
    </section>
  );
}
