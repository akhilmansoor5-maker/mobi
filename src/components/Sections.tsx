import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { PlaceImage } from "@/components/PlaceImage";
import { Reveal } from "@/components/Reveal";
import type { Photo } from "@/lib/media";
import { site, stays, team, testimonials } from "@/lib/site";

/** Section heading: title on the left, supporting line on the right. */
export function Head({
  eyebrow,
  title,
  lede,
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  light?: boolean;
}) {
  return (
    <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
      <div className="lg:col-span-7">
        <Eyebrow on={light ? "sage" : "linen"}>{eyebrow}</Eyebrow>
        <h2 className="display mt-5">{title}</h2>
      </div>
      {lede ? <p className={`lede lg:col-span-5 ${light ? "text-linen/85" : "text-plum/80"}`}>{lede}</p> : null}
    </Reveal>
  );
}

/** Photograph and copy, side by side. */
export function Split({
  id,
  eyebrow,
  title,
  photo,
  reverse = false,
  arch = false,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: React.ReactNode;
  photo: Photo;
  reverse?: boolean;
  arch?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="section-tight">
      <div className="wrap grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className={`lg:col-span-6 ${reverse ? "lg:order-2" : ""}`}>
          <div
            className={`group relative overflow-hidden ${
              arch ? "arch mx-auto aspect-[3/4] max-w-[30rem]" : "aspect-[4/5] rounded-lg sm:aspect-[5/4]"
            }`}
          >
            <PlaceImage photo={photo} className="drift" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-6">
          <div className="max-w-xl">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="mt-5 text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.08] [text-wrap:balance]">{title}</h2>
            <div className="lede mt-6 space-y-4 text-plum/85">{children}</div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Ruled editorial list. */
export function Ledger({ items }: { items: readonly { name: string; text: string; href?: string }[] }) {
  return (
    <ul className="mt-12 border-t border-plum/20">
      {items.map((item, index) => {
        const row = (
          <div className="grid gap-2 py-7 md:grid-cols-12 md:items-baseline md:gap-8 md:py-9">
            <span className="font-serif text-xl text-rose md:col-span-1">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="text-[clamp(1.6rem,3vw,2.4rem)] md:col-span-5">{item.name}</h3>
            <p className="text-plum/80 md:col-span-5">{item.text}</p>
            {item.href ? (
              <ArrowUpRight
                className="hidden h-6 w-6 justify-self-end text-sage transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:block"
                aria-hidden="true"
              />
            ) : null}
          </div>
        );
        return (
          <li key={item.name} className="border-b border-plum/20">
            <Reveal delay={index * 0.04}>
              {item.href ? (
                <Link href={item.href} className="group block transition-colors hover:bg-white/30">
                  {row}
                </Link>
              ) : (
                row
              )}
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}

/** Arched photograph cards. */
export function ArchCards({
  items,
}: {
  items: readonly { name: string; text: string; photo: Photo; href: string }[];
}) {
  return (
    <ul className="rail rail-4 mt-14">
      {items.map((item, index) => (
        <li key={item.name} className={index % 2 ? "lg:mt-12" : ""}>
          <Reveal delay={index * 0.07}>
            <Link href={item.href} className="group block text-center">
              <div className="arch relative aspect-[3/4] overflow-hidden">
                <PlaceImage
                  photo={item.photo}
                  className="drift"
                  sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 80vw"
                />
              </div>
              <h3 className="mt-6 text-[1.7rem]">{item.name}</h3>
              <p className="mx-auto mt-2 max-w-[16rem] text-[0.98rem] text-current opacity-80">{item.text}</p>
              <span className="mx-auto mt-5 block h-px w-8 bg-gold transition-all duration-500 group-hover:w-20" />
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

/** The Gem Collection on a sage field. */
export function Stays({ id, href }: { id?: string; href: string }) {
  return (
    <section id={id} className="section bg-sage text-linen">
      <div className="wrap">
        <Head
          light
          eyebrow="The Gem Collection"
          title="Four stays. One promise of care."
          lede="Each stay carries its own weight of care. Lengths and rates are confirmed with you directly."
        />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-lg bg-linen/25 sm:grid-cols-2 lg:grid-cols-4">
          {stays.map((stay, index) => (
            <li key={stay.name} className="bg-sage">
              <Link
                href={href}
                className="group flex h-full min-h-[16rem] flex-col justify-between gap-10 p-8 transition-colors duration-500 hover:bg-plum"
              >
                <span
                  aria-hidden="true"
                  className="block h-4 w-4 rotate-45 border border-gold transition-transform duration-500 group-hover:rotate-[225deg]"
                />
                <span>
                  <span className="label block text-linen/70">Stay {String(index + 1).padStart(2, "0")}</span>
                  <span className="mt-3 block font-serif text-[2.2rem] leading-none">{stay.name}</span>
                  <span className="mt-3 block text-linen/85">{stay.line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Full-width photograph carrying one line. */
export function PhotoBand({ photo, line }: { photo: Photo; line: string }) {
  return (
    <section className="relative flex min-h-[60svh] items-center justify-center overflow-hidden bg-plum">
      <PlaceImage photo={photo} sizes="100vw" />
      <div className="absolute inset-0 bg-plum/55" />
      <Reveal className="wrap relative text-center text-linen">
        <span className="mx-auto block h-2 w-2 rotate-45 bg-gold" aria-hidden="true" />
        <p className="display mx-auto mt-8 max-w-4xl">{line}</p>
      </Reveal>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="section">
      <div className="wrap text-center">
        <Reveal>
          <Eyebrow center>In her words</Eyebrow>
          <span className="mt-6 block font-serif text-[6rem] leading-[0.7] text-gold" aria-hidden="true">
            “
          </span>
        </Reveal>
        {testimonials.length ? (
          <ul className="mt-6 grid gap-10 md:grid-cols-3">
            {testimonials.map((item) => (
              <li key={item.quote}>
                <blockquote className="font-serif text-[1.5rem] leading-snug">{item.quote}</blockquote>
                <p className="label mt-5 text-sage">{item.name}</p>
                {item.detail ? <p className="mt-1 text-sm text-plum/70">{item.detail}</p> : null}
              </li>
            ))}
          </ul>
        ) : (
          <Reveal>
            <p className="display mx-auto max-w-3xl">Every mother’s story is her own to tell.</p>
            <p className="lede mx-auto mt-6 max-w-lg text-plum/80">
              We share a mother’s words only with her permission.
            </p>
            {site.instagram ? (
              <div className="mt-9">
                <Button href={site.instagram} variant="line">
                  Follow Moby on Instagram
                </Button>
              </div>
            ) : null}
          </Reveal>
        )}
      </div>
    </section>
  );
}

/** Sticky in-page menu for the longer service pages. */
export function SubNav({ items }: { items: readonly { id: string; label: string }[] }) {
  return (
    <nav aria-label="On this page" className="sticky top-[5.25rem] z-30 -mb-px px-3">
      <ul className="mx-auto mt-4 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-plum/15 bg-linen/95 p-1.5 shadow-[0_12px_30px_-20px_rgba(74,53,64,0.6)] backdrop-blur [scrollbar-width:none]">
        {items.map((item) => (
          <li key={item.id} className="shrink-0">
            <a
              href={`#${item.id}`}
              className="label block rounded-full px-4 py-2.5 !tracking-[0.16em] text-plum transition-colors hover:bg-sage hover:text-linen"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const teamRoles = {
  doctors: { name: "Doctors and specialists", text: "Medical care, quietly close by." },
  nursing: { name: "Nursing and care team", text: "The hands she sees each day." },
};

/** Doctors, nursing, profiles, and qualifications. Shows roles until profiles are approved. */
export function TeamSections({
  house,
  photo,
  contactHref,
  contactLabel,
}: {
  house: "hills" | "hub";
  photo: Photo;
  contactHref: string;
  contactLabel: string;
}) {
  const people = team.filter((person) => person.house === house);
  const roles =
    house === "hills"
      ? ["Doctors and specialists", "Nursing and care", "Hospitality", "Welcome team"]
      : ["Doctors and specialists", "Nursing and care", "Care support", "Administration"];

  return (
    <>
      <section className="section">
        <div className="wrap">
          <Head
            eyebrow="The circles of care"
            title="Who is with her."
            lede="Care at Moby was begun by friends, and it is still carried by people who know her name."
          />
          <Ledger items={[teamRoles.doctors, teamRoles.nursing]} />
        </div>
      </section>

      <section className="section-tight">
        <div className="wrap">
          <Head eyebrow="Team profiles" title="The people in the house." />
          <ul className="rail rail-4 mt-12">
            {people.length
              ? people.map((person) => (
                  <li key={person.name} className="text-center">
                    <div className="arch relative aspect-[3/4] overflow-hidden">
                      <Image
                        src={person.photo}
                        alt={person.name}
                        fill
                        sizes="(min-width: 1024px) 25vw, 80vw"
                        className="object-cover"
                      />
                    </div>
                    <h3 className="mt-5 text-[1.5rem]">{person.name}</h3>
                    <p className="label mt-2 text-sage">{person.role}</p>
                    <p className="mt-2 text-sm text-plum/75">{person.credentials}</p>
                  </li>
                ))
              : roles.map((role, index) => (
                  <li key={role} className="text-center">
                    <div
                      className={`arch flex aspect-[3/4] items-center justify-center border border-gold/60 ${
                        index % 2 ? "bg-rose/10" : "bg-sage/10"
                      }`}
                    >
                      <span aria-hidden="true" className="block h-6 w-6 rotate-45 border border-gold" />
                    </div>
                    <h3 className="mt-5 text-[1.5rem]">{role}</h3>
                  </li>
                ))}
          </ul>
        </div>
      </section>

      <Split eyebrow="Qualifications and experience" title="Ask who would be with you." photo={photo} arch reverse>
        <p>
          Before you decide, ask us about the people who would look after you: their training, their experience, and
          how their days are arranged around yours.
        </p>
        <div className="pt-3">
          <Button href={contactHref}>{contactLabel}</Button>
        </div>
      </Split>
    </>
  );
}
