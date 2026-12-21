import { TextLink } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { PendingPanel } from "@/components/Pending";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import type { Photo } from "@/lib/media";

const fields = {
  sage: "bg-sage text-linen",
  rose: "bg-rose text-linen",
  plum: "bg-plum text-linen",
  linen: "border border-gold/60 bg-linen text-plum",
} as const;

/**
 * Alternating photo + story section used for scope content areas.
 * `photo: null` shows a branded colour field instead of a stand-in image.
 */
export function FeatureSection({
  id,
  index,
  eyebrow,
  title,
  line,
  lead,
  photo,
  tone = "sage",
  reverse = false,
  verified = [],
  details = [],
  pendingTitle = "Details from Moby",
  pendingText = "What this includes is confirmed with you directly, and published here once Moby approves it.",
  cta,
}: {
  id?: string;
  index?: number;
  eyebrow: string;
  title: string;
  line?: string;
  lead?: string;
  photo: Photo | null;
  tone?: keyof typeof fields;
  reverse?: boolean;
  verified?: readonly { name: string; text: string }[];
  details?: readonly string[];
  pendingTitle?: string;
  pendingText?: string;
  cta?: { href: string; label: string };
}) {
  const numeral = index !== undefined ? String(index + 1).padStart(2, "0") : null;

  return (
    <section id={id} className="scroll-mt-24 px-5 py-8 sm:px-6 md:px-12 md:py-10 lg:px-16">
      <Reveal className="mx-auto grid max-w-[1300px] items-stretch gap-5 lg:grid-cols-12 lg:gap-8">
        <div
          className={`group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] sm:aspect-[16/10] lg:col-span-6 lg:aspect-auto lg:min-h-[26rem] ${
            reverse ? "lg:order-2" : ""
          }`}
        >
          {photo ? (
            <>
              <PlaceImage photo={photo} className="drift" sizes="(min-width: 1024px) 50vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-plum/45 via-transparent to-transparent" aria-hidden="true" />
            </>
          ) : (
            <div className={`absolute inset-0 flex flex-col justify-between p-6 md:p-8 ${fields[tone]}`}>
              <span className="block h-4 w-4 rotate-45 border border-gold" aria-hidden="true" />
              <p className="max-w-[16rem] font-serif text-[clamp(1.5rem,3vw,2.2rem)] leading-tight">{title}</p>
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] opacity-70">Photography to come</p>
            </div>
          )}
          {numeral && photo ? (
            <span className="absolute bottom-5 left-6 font-serif text-[2.4rem] leading-none text-linen md:bottom-7 md:left-8 md:text-[3rem]">
              {numeral}
            </span>
          ) : null}
        </div>

        <div className="flex flex-col justify-center rounded-[1.75rem] bg-linen px-1 py-2 sm:px-2 lg:col-span-6 lg:px-6 lg:py-6">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-4 text-[clamp(1.75rem,5vw,2.8rem)] leading-tight">{title}</h2>
          {line ? <p className="mt-3 font-serif text-[clamp(1.2rem,3.5vw,1.6rem)] leading-snug text-rose">{line}</p> : null}
          {lead ? <p className="mt-4 max-w-xl text-[1.02rem] leading-relaxed text-plum/85">{lead}</p> : null}

          {verified.length ? (
            <ul className="mt-6 space-y-3">
              {verified.map((item) => (
                <li key={`${item.name}-${item.text}`} className="flex gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rotate-45 border border-gold" aria-hidden="true" />
                  <p className="text-[0.98rem] leading-relaxed">
                    <span className="font-semibold text-sage">{item.name}.</span>{" "}
                    <span className="text-plum/80">{item.text}</span>
                  </p>
                </li>
              ))}
            </ul>
          ) : null}

          {details.length ? (
            <ul className="mt-6 grid gap-2 sm:grid-cols-2">
              {details.map((item) => (
                <li key={item} className="rounded-xl bg-sage/[0.07] px-4 py-3 text-[0.95rem]">
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <PendingPanel className="mt-6" title={pendingTitle} text={pendingText} />
          )}

          {cta ? (
            <div className="mt-7">
              <TextLink href={cta.href}>{cta.label}</TextLink>
            </div>
          ) : null}
        </div>
      </Reveal>
    </section>
  );
}
