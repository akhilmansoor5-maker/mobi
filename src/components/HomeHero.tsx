"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Button, TextLink } from "@/components/Button";
import { Eyebrow } from "@/components/Eyebrow";
import { media } from "@/lib/media";

export function HomeHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      <motion.div
        style={reduce ? undefined : { y }}
        className="absolute inset-x-0 -top-[8%] h-[116%]"
      >
        <Image
          src={media.hero.src}
          alt={media.hero.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-linen via-linen/75 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a2420]/80 via-[#2a2420]/20 to-transparent" />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-6 pb-14 md:px-12 md:pb-20 lg:px-20">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <motion.div
            className="lg:col-span-7"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <Eyebrow on="photo">Malabar, Kerala</Eyebrow>
            <h1 className="mt-6 max-w-3xl text-[clamp(3.1rem,7.4vw,6.8rem)] text-linen">
              Where a mother finds her village.
            </h1>
          </motion.div>
          <motion.div
            className="lg:col-span-4 lg:col-start-9"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="max-w-sm text-base leading-relaxed text-linen md:text-lg">
              A place to rest, heal and rediscover yourself. Because motherhood deserves to be held, too.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Button href="/the-retreat">Discover The Retreat</Button>
              <TextLink href="/our-story" light>
                Our Story
              </TextLink>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
