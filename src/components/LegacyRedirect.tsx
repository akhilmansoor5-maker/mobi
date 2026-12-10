import type { Metadata } from "next";
import { Button } from "@/components/Button";

export function legacyMetadata(to: string, title: string): Metadata {
  return {
    title,
    robots: { index: false, follow: true },
    alternates: { canonical: to },
  };
}

export function LegacyRedirect({ to, title }: { to: string; title: string }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

  return (
    <section className="flex min-h-[70vh] flex-col items-start justify-center gap-6 px-6">
      <meta httpEquiv="refresh" content={`0;url=${base}${to}/`} />
      <p className="text-[0.72rem] uppercase tracking-[0.22em] text-sage">The Hills by Moby</p>
      <h1 className="max-w-xl text-[clamp(2.2rem,4vw,3.4rem)]">{title}</h1>
      <p className="max-w-md text-[1.05rem] leading-relaxed">This page continues at its new address.</p>
      <Button href={to}>Continue</Button>
    </section>
  );
}
