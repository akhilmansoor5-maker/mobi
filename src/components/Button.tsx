import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const variants = {
  sage: "bg-sage text-linen hover:bg-sage hover:brightness-110",
  linen: "bg-linen text-sage hover:brightness-95",
  line: "border border-sage/70 text-sage hover:bg-sage hover:text-linen",
  lineLight: "border border-linen/70 text-linen hover:bg-linen hover:text-plum",
} as const;

export function Button({
  href,
  children,
  variant = "sage",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof variants;
  className?: string;
}) {
  const external = href.startsWith("http");

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-7 py-3 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition-all duration-300 hover:-translate-y-0.5 motion-reduce:transform-none ${variants[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2.5 text-[0.72rem] font-medium uppercase tracking-[0.2em] ${
        light ? "text-linen" : "text-plum"
      }`}
    >
      <span className="border-b border-gold pb-1">{children}</span>
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}
