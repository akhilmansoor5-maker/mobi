import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { SwipeRail } from "@/components/SwipeRail";
import { departments } from "@/lib/site";

/**
 * Four departments — compact cards with consistent number hierarchy and
 * department-specific colour grounds.
 */
const tones = {
  sage: {
    article: "bg-sage text-linen",
    number: "text-gold",
    body: "text-linen/85",
    eyebrow: "sage" as const,
  },
  linen: {
    article: "border border-gold/70 bg-linen text-plum",
    number: "text-sage",
    body: "text-plum/85",
    eyebrow: "linen" as const,
  },
  rose: {
    article: "bg-rose text-linen",
    number: "text-linen",
    body: "text-linen/90",
    eyebrow: "sage" as const,
  },
  welcome: {
    article: "bg-plum text-linen",
    number: "text-gold",
    body: "text-linen/85",
    eyebrow: "sage" as const,
  },
} as const;

function DepartmentCard({
  item,
  index,
}: {
  item: (typeof departments)[number];
  index: number;
}) {
  const numeral = String(index + 1).padStart(2, "0");
  const tone = tones[item.tone];

  return (
    <article
      className={`lift flex h-full min-h-[13.5rem] flex-col justify-between rounded-[1.5rem] px-6 py-8 md:min-h-[15rem] md:px-8 md:py-9 ${tone.article}`}
    >
      <div className="flex items-start justify-between gap-4">
        <Eyebrow on={tone.eyebrow}>{item.name}</Eyebrow>
        <p className={`font-serif text-[2rem] leading-none md:text-[2.35rem] ${tone.number}`}>{numeral}</p>
      </div>
      <div className="mt-6">
        <h2 className="font-serif text-[clamp(1.45rem,2.4vw,1.9rem)] leading-tight">{item.line}</h2>
        <p className={`mt-3 max-w-sm text-[0.98rem] leading-relaxed ${tone.body}`}>{item.text}</p>
      </div>
    </article>
  );
}

export function ExperienceReel() {
  return (
    <div className="px-5 sm:px-6 md:px-12 lg:px-16">
      <div className="mx-auto max-w-[1300px] pb-4">
        <SwipeRail
          hint="Swipe for more"
          desktop={
            <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
              {departments.map((item, index) => (
                <Reveal key={item.name} delay={index * 0.05}>
                  <DepartmentCard item={item} index={index} />
                </Reveal>
              ))}
            </div>
          }
        >
          {departments.map((item, index) => (
            <DepartmentCard key={item.name} item={item} index={index} />
          ))}
        </SwipeRail>
      </div>
    </div>
  );
}
