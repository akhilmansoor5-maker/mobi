"use client";

import { Reveal } from "@/components/Reveal";
import { departments } from "@/lib/site";

export function ExperienceReel() {
  return (
    <div>
      {departments.map((item, index) => {
        const sage = index % 2 === 0;
        return (
          <Reveal key={item.name}>
            <article
              className={`flex min-h-[68vh] items-end px-6 py-14 md:min-h-[74vh] md:px-14 md:py-16 ${
                sage ? "bg-sage text-linen" : "bg-linen text-plum"
              }`}
            >
              <div className="mx-auto w-full max-w-[1000px]">
                <p className={`text-[0.72rem] uppercase tracking-[0.22em] ${sage ? "text-gold" : "text-sage"}`}>
                  {item.name}
                </p>
                <h2 className="font-emotion mt-4 max-w-3xl text-[clamp(2.2rem,5vw,4rem)] leading-tight">{item.line}</h2>
                <p className="mt-5 max-w-lg text-[1.05rem] leading-relaxed">{item.text}</p>
              </div>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
