import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { SwipeRail } from "@/components/SwipeRail";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Our Team",
  description: `The care team at ${site.name}. Names, portraits, and qualifications are published only when Moby supplies them.`,
  path: "/the-hills/our-team",
});

const groups = [
  {
    name: "Doctors and specialists",
    line: "Medical care, quietly close by.",
    ground: "bg-sage/15 border-sage/40",
  },
  {
    name: "Nursing and care team",
    line: "The hands she sees each day.",
    ground: "bg-rose/15 border-rose/40",
  },
];

/** Portrait slots ready for approved photographs and credentials. */
const profileSlots = [
  { role: "Doctor / specialist", ground: "bg-sage/[0.08]" },
  { role: "Nursing & care", ground: "bg-rose/[0.08]" },
  { role: "Hospitality", ground: "bg-gold/20" },
  { role: "Welcome team", ground: "bg-plum/[0.06]" },
] as const;

export default function HillsOurTeamPage() {
  return (
    <>
      <CinematicHero
        photo={media.twoWomen}
        eyebrow="Our Team"
        title="Women who came together to care for women."
      >
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          The care at Moby was begun by friends, and it is still carried by people who know her name.
        </p>
      </CinematicHero>

      <section className="px-6 pb-14 pt-16 md:px-12 md:pt-20 lg:px-16">
        <Reveal className="mx-auto grid max-w-[1300px] gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="group relative aspect-[16/10] overflow-hidden rounded-[2rem] lg:col-span-5 lg:aspect-[4/5] lg:max-h-[28rem]">
            <PlaceImage
              photo={media.motherHold}
              className="drift object-[center_30%]"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
          <div className="lg:col-span-7">
            <Eyebrow>The founders</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.8rem,3vw,2.6rem)]">Friends in Malabar, who began it together.</h2>
            <div className="mt-6 space-y-4 text-[1.05rem] leading-relaxed">
              <p>The founders were friends in Malabar who simply loved being together.</p>
              <p>
                They knew the care new mothers once received at home, because they had seen it in their sisters, their
                neighbours, and sometimes in their own lives. In Malabar, where women stepping into business is still
                uncommon, they began together.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="px-6 pb-14 md:px-12 lg:px-16">
        <ul className="mx-auto grid max-w-[1300px] gap-5 md:grid-cols-2">
          {groups.map((group, index) => (
            <li key={group.name} className="h-full">
              <Reveal delay={index * 0.08} className="h-full">
                <article
                  className={`lift group flex h-full min-h-[14rem] flex-col justify-between gap-10 rounded-[2rem] border px-7 py-10 hover:border-gold md:px-9 md:py-12 ${group.ground}`}
                >
                  <span
                    aria-hidden="true"
                    className="block h-3.5 w-3.5 rotate-45 border border-gold transition-transform duration-500 group-hover:rotate-[135deg]"
                  />
                  <div>
                    <h3 className="font-serif text-[clamp(1.5rem,2.2vw,2rem)] leading-tight">{group.name}</h3>
                    <p className="mt-3 text-[1.02rem] leading-relaxed text-plum/80">{group.line}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-6 pb-14 md:px-12 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Portraits and credentials</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.7rem,2.8vw,2.4rem)]">Profiles, when approved.</h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-plum/80">
            Replace each placeholder with an approved portrait, name, role, and credentials. Nothing invented is shown
            here.
          </p>
        </Reveal>

        <div className="mx-auto mt-10 max-w-[1300px]">
          <SwipeRail
            hint="Swipe profiles"
            desktop={
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {profileSlots.map((slot, index) => (
                  <li key={slot.role}>
                    <Reveal delay={index * 0.05}>
                      <article className={`overflow-hidden rounded-[1.5rem] border border-sage/20 ${slot.ground}`}>
                        <div className="flex aspect-[4/5] items-center justify-center border-b border-dashed border-sage/25 bg-linen/60">
                          <p className="px-4 text-center text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-plum/40">
                            Portrait pending
                          </p>
                        </div>
                        <div className="px-5 py-5">
                          <p className="font-serif text-[1.25rem] leading-none text-plum/50">Name</p>
                          <p className="mt-2 text-sm text-plum/60">{slot.role}</p>
                          <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold">
                            Credentials pending
                          </p>
                        </div>
                      </article>
                    </Reveal>
                  </li>
                ))}
              </ul>
            }
          >
            {profileSlots.map((slot) => (
              <article
                key={slot.role}
                className={`overflow-hidden rounded-[1.5rem] border border-sage/20 ${slot.ground}`}
              >
                <div className="flex aspect-[4/5] items-center justify-center border-b border-dashed border-sage/25 bg-linen/60">
                  <p className="px-4 text-center text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-plum/40">
                    Portrait pending
                  </p>
                </div>
                <div className="px-5 py-5">
                  <p className="font-serif text-[1.25rem] leading-none text-plum/50">Name</p>
                  <p className="mt-2 text-sm text-plum/60">{slot.role}</p>
                  <p className="mt-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-gold">
                    Credentials pending
                  </p>
                </div>
              </article>
            ))}
          </SwipeRail>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-12 lg:px-16">
        <Reveal className="mx-auto max-w-[1300px] rounded-[2rem] bg-plum px-7 py-14 text-center text-linen md:px-16 md:py-16">
          <div className="mx-auto max-w-xl">
            <h2 className="text-[clamp(1.7rem,2.8vw,2.4rem)]">Ask us who would be with you.</h2>
            <p className="mt-5 text-[1.02rem] leading-relaxed text-linen/85">
              Write to The Hills and we will tell you about the team who would look after you on the hilltop.
            </p>
            <div className="mt-9 flex justify-center">
              <Button href="/the-hills/contact" variant="linen">
                Plan your stay
              </Button>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
