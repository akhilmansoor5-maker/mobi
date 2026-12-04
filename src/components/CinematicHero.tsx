import Image from "next/image";
import { Eyebrow } from "@/components/Eyebrow";
import type { Photo } from "@/lib/media";

export function CinematicHero({
  photo,
  eyebrow,
  title,
  children,
}: {
  photo: Photo;
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-linen via-linen/80 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a2420]/80 via-[#2a2420]/25 to-transparent" />
      <div className="relative z-10 w-full px-6 pb-16 md:px-12 md:pb-24 lg:px-20">
        <Eyebrow on="photo">{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-4xl text-[clamp(2.8rem,6.4vw,5.8rem)] text-linen">{title}</h1>
        {children ? <div className="mt-8 max-w-xl text-linen">{children}</div> : null}
      </div>
    </section>
  );
}
