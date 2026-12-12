"use client";

import { motion, useReducedMotion } from "framer-motion";

const lines = ["She gives so much of herself.", "It’s time someone gave back to her."];

export function Statement() {
  const reduce = useReducedMotion();
  const words = lines.map((line) => line.split(" "));

  return (
    <section className="px-6 pb-24 pt-20 md:px-12 md:pb-28 md:pt-24 lg:px-16">
      <div className="mx-auto flex min-h-[46svh] max-w-[1300px] items-center justify-center rounded-[2rem] bg-sage px-6 py-20 text-center text-linen md:px-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-[clamp(2.1rem,4.4vw,3.8rem)] leading-[1.15]">
            {words.map((line, lineIndex) => (
              <span key={line.join("-")} className={`block ${lineIndex === 1 ? "mt-3" : ""}`}>
                {line.map((word, wordIndex) => {
                  if (reduce) {
                    return (
                      <span key={`${word}-${wordIndex}`} className="inline-block">
                        {word}
                        {wordIndex < line.length - 1 ? "\u00A0" : ""}
                      </span>
                    );
                  }
                  return (
                    <motion.span
                      key={`${word}-${wordIndex}`}
                      className="inline-block"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-10% 0px" }}
                      transition={{
                        duration: 0.6,
                        delay: (lineIndex * line.length + wordIndex) * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {word}
                      {wordIndex < line.length - 1 ? "\u00A0" : ""}
                    </motion.span>
                  );
                })}
              </span>
            ))}
          </h2>
          <div className="mx-auto mt-10 h-px w-12 bg-gold" aria-hidden="true" />
          <p className="mt-8 font-serif text-[clamp(1.5rem,2vw,1.8rem)] text-linen/90">
            Because every mother deserves a village.
          </p>
        </div>
      </div>
    </section>
  );
}
