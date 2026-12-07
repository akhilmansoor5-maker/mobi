import Image from "next/image";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Eyebrow } from "@/components/Eyebrow";
import { experiences } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Experiences",
  description:
    "Rest, connection, bonding and recovery — the dimensions of care at The Hills by Moby, a maternal wellness retreat in Manjeri.",
  path: "/experiences",
});

export default function ExperiencesPage() {
  const [lead, ...rest] = experiences;

  return (
    <>
      <section className="px-6 pb-6 pt-10 md:px-12 md:pt-12 lg:px-16">
        <div className="mx-auto flex max-w-[1100px] flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Experiences</Eyebrow>
            <h1 className="mt-4 max-w-xl text-[clamp(2.2rem,4vw,3.4rem)]">The ways a village holds her.</h1>
          </div>
          <p className="max-w-sm text-[1.02rem] leading-relaxed text-plum-soft">
            Five dimensions of care. A way of being with her — not a list of treatments.
          </p>
        </div>
      </section>

      <section className="px-6 pb-12 md:px-12 lg:px-16">
        <div className="mx-auto grid max-w-[1100px] gap-4 lg:grid-cols-12">
          <article className="group relative min-h-[380px] overflow-hidden rounded-3xl lg:col-span-7 lg:min-h-[520px]">
            <Image
              src={lead.image.src}
              alt={lead.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2a2420]/85 via-[#2a2420]/20 to-transparent" />
            <div className="relative flex h-full min-h-[380px] flex-col justify-end p-7 text-linen lg:min-h-[520px] lg:p-10">
              <p className="text-sm tracking-[0.16em] text-gold">{lead.n}</p>
              <h2 className="mt-2 text-[clamp(1.8rem,3vw,2.6rem)]">{lead.title}</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-linen/90">{lead.body}</p>
            </div>
          </article>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {rest.map((item) => (
              <article key={item.n} className="group relative min-h-40 overflow-hidden rounded-3xl">
                <Image
                  src={item.image.src}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 50vw, 30vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#2a2420]/55 transition-colors duration-300 group-hover:bg-[#2a2420]/45" />
                <div className="relative flex min-h-40 items-end justify-between gap-4 p-5 text-linen">
                  <div>
                    <p className="text-xs tracking-[0.16em] text-gold">{item.n}</p>
                    <h2 className="mt-1 text-xl">{item.title}</h2>
                    <p className="mt-1 max-w-xs text-sm leading-snug text-linen/85">{item.lede}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ClosingInvite
        eyebrow="A conversation"
        title="Care begins with a conversation."
        text="When you are ready, we would love to hear what you are hoping for."
      />
    </>
  );
}
