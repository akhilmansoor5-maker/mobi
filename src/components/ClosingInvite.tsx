import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { media, type Photo } from "@/lib/media";
import { site, whatsappLink } from "@/lib/site";

/** Edge-to-edge invitation: photograph on one side, the words on the other. */
export function ClosingInvite({
  id,
  eyebrow = "Begin",
  title,
  text,
  href = "/the-hills/contact",
  label = "Plan your stay",
  photo = media.motherCarry,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  text: string;
  href?: string;
  label?: string;
  photo?: Photo;
}) {
  const wa = whatsappLink(`Hello, Moby. ${title}`);
  const second = wa || site.instagram;

  return (
    <section id={id} className="grid bg-plum text-linen lg:grid-cols-2">
      <div className="group relative min-h-[18rem] overflow-hidden lg:min-h-[36rem]">
        <PlaceImage photo={photo} className="drift" sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
      <Reveal className="flex items-center px-[clamp(1.25rem,6vw,6rem)] py-20">
        <div className="max-w-xl">
          <Eyebrow on="sage">{eyebrow}</Eyebrow>
          <h2 className="display mt-6">{title}</h2>
          <p className="lede mt-6 text-linen/85">{text}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={href} variant="linen">
              {label}
            </Button>
            {second ? (
              <Button href={second} variant="lineLight">
                {wa ? "WhatsApp us" : "Instagram"}
              </Button>
            ) : null}
          </div>
          <p className="mt-10 border-t border-linen/20 pt-6 font-serif text-[1.35rem] text-linen/90">{site.promise}</p>
        </div>
      </Reveal>
    </section>
  );
}
