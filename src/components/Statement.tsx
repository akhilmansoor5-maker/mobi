"use client";

import { motion, useReducedMotion } from "framer-motion";

const lines = ["She gives so much of herself.", "It’s time someone gave back to her."];

export function Statement() {
  const reduce = useReducedMotion();
  const words = lines.map((line) => line.split(" "));

  return (
    <section className="bg-sage px-6 py-24 text-linen md:px-12 md:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <h2 className="text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.15]">
          {words.map((line, lineIndex) => (
            <span
              key={line.join("-")}
              className={`block ${lineIndex === 1 ? "font-emotion mt-3" : ""}`}
            >
              {line.map((word, wordIndex) => {
                const content = (
                  <span className="inline-block">
                    {word}
                    {wordIndex < line.length - 1 ? "\u00A0" : ""}
                  </span>
                );
                if (reduce) return <span key={`${word}-${wordIndex}`}>{content}</span>;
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
        <div className="mx-auto mt-12 h-px w-12 bg-gold" aria-hidden="true" />
        <p className="mt-8 text-[0.72rem] uppercase tracking-[0.28em] text-linen">
          Because every mother deserves a village.
        </p>
      </div>
    </section>
  );
}
