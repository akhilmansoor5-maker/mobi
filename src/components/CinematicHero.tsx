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
    <section className="relative flex min-h-[68vh] items-end overflow-hidden md:min-h-[74vh]">
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a2420]/80 via-[#2a2420]/25 to-[#2a2420]/10" />
      <div className="relative z-10 w-full px-6 pb-10 pt-24 md:px-12 md:pb-14 lg:px-16">
        <Eyebrow on="photo">{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-[clamp(2.4rem,5vw,4.4rem)] text-linen">{title}</h1>
        {children ? <div className="mt-4 max-w-xl text-linen">{children}</div> : null}
      </div>
    </section>
  );
}
