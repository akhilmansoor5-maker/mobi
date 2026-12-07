import Image from "next/image";
import { Button, TextLink } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { media } from "@/lib/media";

export function HomeHero() {
  return (
    <section className="grid lg:grid-cols-12">
      <div className="flex flex-col justify-center px-6 py-10 md:px-12 lg:col-span-5 lg:px-14 lg:py-14">
        <Eyebrow>Manjeri, Malappuram</Eyebrow>
        <h1 className="mt-5 max-w-xl text-[clamp(2.6rem,4.6vw,4.4rem)]">
          Where a mother finds her village.
        </h1>
        <p className="mt-5 max-w-sm text-[1.05rem] leading-relaxed text-plum-soft">
          A place to rest, heal and rediscover yourself. Because motherhood deserves to be held, too.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Button href="/the-retreat">Discover The Retreat</Button>
          <TextLink href="/our-story">Our Story</TextLink>
        </div>
      </div>
      <div className="relative min-h-[46vh] lg:col-span-7 lg:min-h-[560px]">
        <Image
          src={media.motherWindow.src}
          alt={media.motherWindow.alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover object-[center_30%]"
        />
      </div>
    </section>
  );
}
