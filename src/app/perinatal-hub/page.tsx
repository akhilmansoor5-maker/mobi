import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Logo } from "@/components/Logo";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMeta({
    title: site.hubName,
    description: `${site.hubName} in ${site.hubPlace}. Expert pregnancy and postnatal care, personalised for a mother and her little one.`,
    path: "/perinatal-hub",
    siteName: site.hubName,
  }),
  title: { absolute: `${site.hubName} | ${site.hubPlace}` },
};

export default function HubHomePage() {
  return (
    <>
      <section className="px-6 pb-8 pt-12 md:px-12 md:pt-16 lg:px-16">
        <div className="mx-auto grid max-w-[1100px] items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Logo variant="rose" size="lg" priority />
            <h1 className="mt-6 text-[clamp(2.6rem,5vw,4.4rem)]">{site.hubName}</h1>
            <p className="font-emotion mt-3 text-[clamp(1.4rem,2.2vw,1.8rem)] text-rose">{site.hubPlace}</p>
            <p className="mt-6 max-w-xl text-[1.08rem] leading-relaxed">
              Expert pregnancy and postnatal care. Personalised care for you and your little one.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/perinatal-hub/contact">Write to the Hub</Button>
              {site.instagram ? (
                <Button href={site.instagram} variant="line">
                  Instagram
                </Button>
              ) : null}
            </div>
          </div>
          <p className="font-emotion text-[clamp(1.5rem,2.4vw,2rem)] leading-snug lg:col-span-5">
            The founders were friends in Malabar.
          </p>
        </div>
      </section>

      <section className="px-6 py-12 md:px-12 lg:px-16">
        <div className="mx-auto grid max-w-[1100px] gap-6 border-t border-sage/20 pt-10 md:grid-cols-3">
          <p className="text-[1.02rem] leading-relaxed">
            {site.hubOpenedYear
              ? `In ${site.hubOpenedYear}, in Manjeri, Moby Perinatal Hub opened its doors.`
              : "In Manjeri, Moby Perinatal Hub opened its doors."}
          </p>
          <p className="text-[1.02rem] leading-relaxed">
            A place where a new mother could finally rest, heal and be looked after the way she deserves.
          </p>
          <p className="text-[1.02rem] leading-relaxed">
            There was no grand launch. One mother told her sister, and trust travelled from one conversation to the
            next.
          </p>
        </div>
      </section>

      <section className="bg-sage px-6 py-14 text-linen md:px-12 lg:px-16">
        <div className="mx-auto flex max-w-[1100px] flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">The next chapter</p>
            <h2 className="mt-3 max-w-xl text-[clamp(2rem,3.4vw,2.8rem)]">The Hills by Moby</h2>
            <p className="mt-3 max-w-md leading-relaxed">A Kerala hilltop wellness retreat.</p>
          </div>
          <Button href="/the-hills" variant="linen">
            Enter The Hills
          </Button>
        </div>
      </section>
    </>
  );
}
