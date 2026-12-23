import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const variants = {
  sage: "bg-sage text-linen hover:bg-plum",
  linen: "bg-linen text-plum hover:bg-gold",
  line: "border border-plum/30 text-plum hover:border-plum hover:bg-plum hover:text-linen",
  lineLight: "border border-linen/55 text-linen hover:bg-linen hover:text-plum",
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
  const classes = `group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 py-3 text-[0.7rem] font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${variants[variant]} ${className}`;
  const body = (
    <>
      {children}
      <ArrowRight
        className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
        aria-hidden="true"
      />
    </>
  );

  return external || /^(tel|mailto):/.test(href) ? (
    <a href={href} target={external ? "_blank" : undefined} rel="noopener noreferrer" className={classes}>
      {body}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {body}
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
