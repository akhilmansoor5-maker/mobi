import Image from "next/image";
import { ClosingInvite } from "@/components/ClosingInvite";
import { Eyebrow } from "@/components/Eyebrow";
import { Reveal } from "@/components/Reveal";
import { experiences } from "@/lib/media";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Experiences",
  description:
    "Rest, connection, bonding and recovery — the dimensions of care at The Hills by Moby, a maternal wellness retreat in Kerala.",
  path: "/experiences",
});

export default function ExperiencesPage() {
  return (
    <>
      <section className="px-6 pb-8 pt-32 md:px-12 md:pt-40 lg:px-20">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>Experiences</Eyebrow>
            <h1 className="mt-6 text-[clamp(2.8rem,6vw,5.6rem)]">The ways a village holds her.</h1>
          </Reveal>
          <p className="max-w-md text-[1.05rem] leading-relaxed text-plum-soft lg:col-span-4 lg:col-start-9">
            Five dimensions of the Moby philosophy. They describe a way of caring — not a list of medical treatments.
            The particulars of a stay are shared in conversation.
          </p>
        </div>
      </section>

      <div>
        {experiences.map((item, index) => (
          <article key={item.n} className="grid lg:min-h-[640px] lg:grid-cols-2">
            <div className={`relative min-h-[420px] ${index % 2 === 1 ? "lg:order-2" : ""}`}>
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div
              className={`flex items-center px-6 py-16 md:px-14 lg:px-20 ${
                index % 2 === 1 ? "bg-linen-deep" : "bg-linen"
              }`}
            >
              <Reveal>
                <p className="font-serif text-5xl text-rose-deep">{item.n}</p>
                <h2 className="mt-4 max-w-md text-[clamp(2.2rem,4vw,3.6rem)]">{item.title}</h2>
                <p className="mt-6 max-w-md font-serif text-2xl italic leading-snug">{item.lede}</p>
                <p className="mt-6 max-w-md text-[1.05rem] leading-relaxed">{item.body}</p>
              </Reveal>
            </div>
          </article>
        ))}
      </div>

      <section className="px-6 py-20 md:px-12">
        <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-plum-soft">
          Motherhood and care, rest, bonding, community and wellness are the language of this page. They remain a
          philosophy — supportive, and deliberately unspecific — until a stay’s real rhythm is ready to be named.
        </p>
      </section>

      <ClosingInvite
        eyebrow="A conversation"
        title="Care begins with a conversation."
        text="When you are ready, we would love to hear what you are hoping for."
        label="Get in Touch"
      />
    </>
  );
}
