import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/Button";
import { CinematicHero } from "@/components/CinematicHero";
import { Eyebrow } from "@/components/Eyebrow";
import { ParentChrome } from "@/components/ParentChrome";
import { PendingTag } from "@/components/Pending";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import { branches, hillsContact, type Branch } from "@/lib/content";
import { media } from "@/lib/media";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Our Locations",
  description: `Moby locations: ${site.hubName} in Manjeri, Malappuram, Kerala, and The Hills by Moby, a Kerala hilltop wellness retreat.`,
  path: "/locations",
  siteName: "Moby",
});

function BranchCard({ branch }: { branch: Branch }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-sage/20 bg-linen shadow-[0_24px_60px_-40px_rgba(74,53,64,0.6)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <PlaceImage photo={branch.photo} className="drift" sizes="(min-width: 768px) 50vw, 100vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-plum/90 via-plum/35 to-transparent" aria-hidden="true" />
        <span className="absolute left-5 top-5 rounded-full bg-linen px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-sage">
          Branch 01 · Open
        </span>
        <div className="absolute bottom-5 left-6 right-6 text-linen">
          <p className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-gold">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            {branch.place}
          </p>
          <h3 className="mt-2 font-serif text-[clamp(1.7rem,5vw,2.4rem)] leading-tight">{branch.name}</h3>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-5 px-6 py-6 md:px-8 md:py-8">
        <p className="text-[1rem] leading-relaxed text-plum/85">{branch.summary}</p>
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-sage">Address</dt>
            <dd className="mt-1.5">{branch.address ? branch.address : <PendingTag>Pending</PendingTag>}</dd>
          </div>
          <div>
            <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-sage">Phone</dt>
            <dd className="mt-1.5">
              {branch.phone ? (
                <a href={`tel:${branch.phone.replace(/\s/g, "")}`} className="underline">
                  {branch.phone}
                </a>
              ) : (
                <PendingTag>Pending</PendingTag>
              )}
            </dd>
          </div>
        </dl>
        <div className="mt-auto flex flex-col gap-3 sm:flex-row">
          <Button href={branch.href}>Visit the branch</Button>
          <Button href={`${branch.href}/contact`} variant="line">
            Contact &amp; map
          </Button>
        </div>
      </div>
    </article>
  );
}

function PendingBranchCard() {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-dashed border-sage/40 bg-sage/[0.04]">
      <div className="relative flex aspect-[16/10] flex-col items-center justify-center gap-3 bg-[repeating-linear-gradient(135deg,rgba(70,96,76,0.06)_0,rgba(70,96,76,0.06)_12px,transparent_12px,transparent_24px)]">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-dashed border-sage/50 text-sage">
          <MapPin className="h-5 w-5" aria-hidden="true" />
        </span>
        <PendingTag>Branch 02 · Details to be announced</PendingTag>
      </div>
      <div className="flex flex-1 flex-col gap-4 px-6 py-6 md:px-8 md:py-8">
        <h3 className="font-serif text-[clamp(1.6rem,5vw,2.2rem)] leading-tight text-plum/70">A second Moby branch</h3>
        <p className="text-[1rem] leading-relaxed text-plum/70">
          Its name, place and details will be published here once Moby confirms them.
        </p>
        <div className="mt-auto">
          <Button href="/contact" variant="line">
            Ask to be told
          </Button>
        </div>
      </div>
    </article>
  );
}

export default function LocationsPage() {
  const open = branches.filter((branch) => branch.published);
  const awaiting = branches.filter((branch) => !branch.published).length;

  return (
    <ParentChrome>
      <CinematicHero
        photo={media.forest}
        eyebrow="Our Locations"
        title={
          <>
            Find the Moby
            <span className="block">nearest to her.</span>
          </>
        }
      >
        <p className="mx-auto max-w-lg text-[1.05rem] leading-relaxed">
          Moby branches, and the hilltop retreat — choose where you would like to begin.
        </p>
      </CinematicHero>

      {/* Locations introduction */}
      <section className="px-5 py-12 sm:px-6 md:px-12 md:py-16 lg:px-16">
        <Reveal className="mx-auto grid max-w-[1200px] items-center gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <Eyebrow>Locations introduction</Eyebrow>
            <h2 className="mt-5 text-[clamp(1.9rem,5vw,3rem)] leading-tight">One brand, gathered in more than one place.</h2>
          </div>
          <div className="space-y-4 text-[1.05rem] leading-relaxed text-plum/85 lg:col-span-7">
            <p>
              Moby’s care began in Manjeri, at {site.hubName}. Each branch keeps its own care, facilities, gallery and
              contact details, so you can see exactly what is near you.
            </p>
            <p>
              The Hills by Moby is a separate Moby experience — a Kerala hilltop wellness retreat — listed below the
              branches.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Branch cards */}
      <section className="px-5 pb-12 sm:px-6 md:px-12 md:pb-16 lg:px-16">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow center>Branches</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.8rem,5vw,2.7rem)]">Moby branches.</h2>
        </Reveal>
        <div className="mx-auto mt-9 grid max-w-[1300px] gap-5 md:grid-cols-2">
          {open.map((branch, index) => (
            <Reveal key={branch.id} delay={index * 0.06} className="h-full">
              <BranchCard branch={branch} />
            </Reveal>
          ))}
          {awaiting ? (
            <Reveal delay={0.08} className="h-full">
              <PendingBranchCard />
            </Reveal>
          ) : null}
        </div>
      </section>

      {/* Branch navigation */}
      <section className="px-5 pb-12 sm:px-6 md:px-12 md:pb-16 lg:px-16">
        <Reveal className="mx-auto max-w-[1300px] rounded-[1.75rem] bg-sage px-6 py-10 text-linen sm:rounded-[2rem] md:px-12 md:py-14">
          <Eyebrow on="sage">Branch navigation</Eyebrow>
          <h2 className="mt-5 text-[clamp(1.8rem,5vw,2.6rem)] leading-tight">Go straight to what you need.</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {open.map((branch) => (
              <div key={branch.id}>
                <p className="font-serif text-[1.45rem] leading-tight">{branch.name}</p>
                <p className="mt-1 text-sm text-linen/75">{branch.place}</p>
                <ul className="mt-5 grid grid-cols-2 gap-2">
                  {branch.nav.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group flex items-center justify-between gap-2 rounded-xl bg-linen/10 px-4 py-3 text-[0.9rem] transition-colors hover:bg-linen hover:text-sage"
                      >
                        {item.label}
                        <ArrowUpRight className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {awaiting ? (
              <div className="rounded-[1.25rem] border border-dashed border-linen/35 px-5 py-6">
                <p className="font-serif text-[1.45rem] leading-tight text-linen/80">Second branch</p>
                <div className="mt-4">
                  <PendingTag light>Pages open when details are confirmed</PendingTag>
                </div>
              </div>
            ) : null}
          </div>
        </Reveal>
      </section>

      {/* The Hills — separate experience */}
      <section className="px-5 pb-14 sm:px-6 md:px-12 md:pb-20 lg:px-16">
        <Reveal className="mx-auto max-w-[1300px]">
          <Link
            href={hillsContact.href}
            className="lift group relative flex min-h-[20rem] flex-col justify-end overflow-hidden rounded-[1.75rem] text-linen sm:rounded-[2rem] md:min-h-[24rem]"
          >
            <PlaceImage photo={media.mist} className="drift" sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-plum/85 via-plum/35 to-transparent" aria-hidden="true" />
            <div className="relative z-10 grid gap-4 px-6 pb-8 pt-24 md:grid-cols-12 md:items-end md:px-12 md:pb-12">
              <div className="md:col-span-8">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-gold">Also from Moby · {site.descriptor}</p>
                <h2 className="mt-3 text-[clamp(1.9rem,5vw,3rem)] leading-tight">{hillsContact.name}</h2>
                <p className="mt-3 max-w-lg text-[1rem] leading-relaxed text-linen/90">
                  {hillsContact.place}. {site.tagline}
                </p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <span className="inline-flex min-h-11 items-center rounded-full bg-linen px-6 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-sage">
                  Enter The Hills
                </span>
              </div>
            </div>
          </Link>
        </Reveal>
      </section>
    </ParentChrome>
  );
}
