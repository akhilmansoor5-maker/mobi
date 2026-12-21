import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ParentChrome } from "@/components/ParentChrome";
import { PendingTag } from "@/components/Pending";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { TeamProfiles, TeamQualifications } from "@/components/TeamProfiles";
import { profiles } from "@/lib/content";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our Team",
  description:
    "Doctors and specialists, and the nursing and care team at Moby. Names and qualifications are published only when approved.",
  path: "/team",
  siteName: "Moby",
});

const circles = [
  {
    id: "doctors",
    eyebrow: "Doctors & specialists",
    title: "Medical care, quietly close by.",
    text: "The doctors and specialists behind Moby’s care.",
    photo: media.motherWindow,
    overlay: "from-sage/90 via-sage/45 to-transparent",
  },
  {
    id: "nursing",
    eyebrow: "Nursing & care team",
    title: "The hands she sees each day.",
    text: "The nursing and care team who look after the mother and her baby.",
    photo: media.motherHold,
    overlay: "from-rose/90 via-rose/45 to-transparent",
  },
] as const;

export default function TeamPage() {
  return (
    <ParentChrome>
      <CinematicHero photo={media.twoWomen} eyebrow="Our Team" title="Women who came together to care for women.">
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          The care at Moby was begun by friends, and it is still carried by people who know her name.
        </p>
      </CinematicHero>

      <section className="px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Circles of care</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-tight">Two circles around her.</h2>
        </Reveal>
        <div className="mx-auto mt-9 grid max-w-[1300px] gap-5 md:grid-cols-2">
          {circles.map((circle, index) => {
            const count = profiles.filter((profile) => profile.group === circle.id).length;
            return (
              <Reveal key={circle.id} delay={index * 0.06} className="h-full">
                <article
                  id={circle.id}
                  className="relative flex h-full min-h-[24rem] scroll-mt-24 flex-col justify-end overflow-hidden rounded-[1.75rem] text-linen md:min-h-[28rem]"
                >
                  <PlaceImage photo={circle.photo} className="drift" sizes="(min-width: 768px) 50vw, 100vw" />
                  <div className={`absolute inset-0 bg-gradient-to-t ${circle.overlay}`} aria-hidden="true" />
                  <div className="relative z-10 px-6 pb-8 pt-24 md:px-9">
                    <p className="font-serif text-[1.35rem] leading-none text-gold">{String(index + 1).padStart(2, "0")}</p>
                    <p className="mt-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-linen/85">{circle.eyebrow}</p>
                    <h2 className="mt-2 text-[clamp(1.7rem,5vw,2.4rem)] leading-tight">{circle.title}</h2>
                    <p className="mt-3 max-w-md text-[0.98rem] leading-relaxed text-linen/90">{circle.text}</p>
                    <div className="mt-5">
                      {count ? (
                        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold">
                          {count} profile{count === 1 ? "" : "s"} below
                        </span>
                      ) : (
                        <PendingTag light>Profiles pending approval</PendingTag>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <TeamProfiles />

      <TeamQualifications />

      <section className="px-4 pb-14 pt-4 sm:px-5 md:px-10 md:pb-20 lg:px-16">
        <Reveal className="mx-auto max-w-[1300px] rounded-[1.75rem] bg-plum px-6 py-12 text-center text-linen sm:rounded-[2rem] md:px-16 md:py-16">
          <h2 className="mx-auto max-w-2xl text-[clamp(1.8rem,5vw,2.6rem)] leading-tight">Ask us who would be with you.</h2>
          <p className="mx-auto mt-4 max-w-md text-[1.02rem] leading-relaxed text-linen/85">
            Each location has its own team. Meet them where you would stay.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/perinatal-hub/team" variant="linen">
              Hub care team
            </Button>
            <Button href="/the-hills/our-team" variant="lineLight">
              The Hills team
            </Button>
          </div>
        </Reveal>
      </section>
    </ParentChrome>
  );
}
