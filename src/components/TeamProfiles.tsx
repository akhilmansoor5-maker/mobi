import { Eyebrow } from "@/components/Eyebrow";
import { PendingTag } from "@/components/Pending";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { SwipeRail } from "@/components/SwipeRail";
import { profiles, teamGroups, type Profile } from "@/lib/content";

const grounds = {
  sage: { card: "bg-sage/[0.08]", band: "bg-sage text-linen", dot: "bg-sage" },
  rose: { card: "bg-rose/[0.08]", band: "bg-rose text-linen", dot: "bg-rose" },
  gold: { card: "bg-gold/[0.16]", band: "bg-plum text-linen", dot: "bg-gold" },
} as const;

/** Empty slots shown per group until approved profiles are added in `content.ts`. */
const slotsPerGroup = { doctors: 2, nursing: 2, hospitality: 1 } as const;

function ProfileCard({ profile, tone }: { profile: Profile | null; tone: keyof typeof grounds }) {
  const g = grounds[tone];
  return (
    <article className={`flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-sage/15 ${g.card}`}>
      <div className="relative aspect-[4/5] overflow-hidden">
        {profile?.photo ? (
          <PlaceImage photo={profile.photo} sizes="(min-width: 1024px) 20vw, 80vw" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-linen/70">
            <span className="flex h-20 w-20 items-center justify-center rounded-full border border-dashed border-sage/40">
              <span className="h-4 w-4 rotate-45 border border-gold" aria-hidden="true" />
            </span>
            <PendingTag>Portrait pending</PendingTag>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 px-5 py-5">
        {profile ? (
          <>
            <h3 className="font-serif text-[1.35rem] leading-tight">{profile.name}</h3>
            <p className="text-sm text-sage">{profile.role}</p>
          </>
        ) : (
          <>
            <span className="block h-4 w-32 rounded-full bg-plum/10" aria-hidden="true" />
            <span className="block h-3 w-24 rounded-full bg-plum/[0.07]" aria-hidden="true" />
            <p className="sr-only">Name and role pending approval</p>
          </>
        )}
      </div>
    </article>
  );
}

/** Team Profiles section: approved profiles by group, or designed pending slots. */
export function TeamProfiles() {
  type Card = { key: string; profile: Profile | null; group: (typeof teamGroups)[number] };
  const cards: Card[] = teamGroups.flatMap((group): Card[] => {
    const approved = profiles.filter((profile) => profile.group === group.id);
    if (approved.length) {
      return approved.map((profile) => ({ key: profile.name, profile, group }));
    }
    return Array.from({ length: slotsPerGroup[group.id] }).map((_, index) => ({
      key: `${group.id}-${index}`,
      profile: null,
      group,
    }));
  });

  return (
    <section className="px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:px-16">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow center>Team profiles</Eyebrow>
        <h2 className="mt-5 text-[clamp(1.8rem,5vw,2.7rem)]">The people who would be with you.</h2>
        <p className="mt-4 text-[1.02rem] leading-relaxed text-plum/80">
          Portraits, names and roles appear here once Moby approves them for publication.
        </p>
      </Reveal>

      <div className="mx-auto mt-6 flex max-w-[1300px] flex-wrap justify-center gap-x-6 gap-y-2">
        {teamGroups.map((group) => (
          <span key={group.id} className="inline-flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-plum/70">
            <span className={`h-2 w-2 rounded-full ${grounds[group.tone].dot}`} aria-hidden="true" />
            {group.name}
          </span>
        ))}
      </div>

      <div className="mx-auto mt-8 max-w-[1300px]">
        <SwipeRail
          hint="Swipe profiles"
          desktop={
            <ul className="grid gap-5 md:grid-cols-3 lg:grid-cols-5">
              {cards.map((card, index) => (
                <li key={card.key}>
                  <Reveal delay={index * 0.04} className="h-full">
                    <ProfileCard profile={card.profile} tone={card.group.tone} />
                  </Reveal>
                </li>
              ))}
            </ul>
          }
        >
          {cards.map((card) => (
            <ProfileCard key={card.key} profile={card.profile} tone={card.group.tone} />
          ))}
        </SwipeRail>
      </div>
    </section>
  );
}

/** Qualifications & Experience: one panel per care circle, listing approved credentials only. */
export function TeamQualifications() {
  return (
    <section className="px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:px-16">
      <Reveal className="mx-auto max-w-2xl text-center">
        <Eyebrow center>Qualifications &amp; experience</Eyebrow>
        <h2 className="mt-5 text-[clamp(1.8rem,5vw,2.7rem)]">Credentials, stated plainly.</h2>
        <p className="mt-4 text-[1.02rem] leading-relaxed text-plum/80">
          Each qualification and registration is published only as Moby supplies it.
        </p>
      </Reveal>

      <div className="mx-auto mt-10 grid max-w-[1300px] gap-4 md:grid-cols-3">
        {teamGroups.map((group, index) => {
          const g = grounds[group.tone];
          const approved = profiles.filter((profile) => profile.group === group.id);
          return (
            <Reveal key={group.id} delay={index * 0.06} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-sage/15 bg-linen">
                <div className={`px-6 py-6 ${g.band}`}>
                  <p className="font-serif text-[1.25rem] leading-none text-gold">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-serif text-[1.55rem] leading-tight">{group.name}</h3>
                  <p className="mt-2 text-[0.95rem] opacity-85">{group.line}</p>
                </div>
                <dl className="flex flex-1 flex-col divide-y divide-sage/15 px-6 py-2">
                  {approved.length ? (
                    approved.map((profile) => (
                      <div key={profile.name} className="py-4">
                        <dt className="font-serif text-[1.15rem]">{profile.name}</dt>
                        <dd className="mt-1 text-sm text-plum/80">{profile.qualifications}</dd>
                        <dd className="mt-1 text-sm text-plum/65">{profile.experience}</dd>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="flex items-center justify-between gap-3 py-4">
                        <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">Qualifications</dt>
                        <dd>
                          <PendingTag>Pending</PendingTag>
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-4">
                        <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">Experience</dt>
                        <dd>
                          <PendingTag>Pending</PendingTag>
                        </dd>
                      </div>
                      <div className="flex items-center justify-between gap-3 py-4">
                        <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">Registration</dt>
                        <dd>
                          <PendingTag>Pending</PendingTag>
                        </dd>
                      </div>
                    </>
                  )}
                </dl>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
