"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { LogoLockup } from "@/components/Logo";
import { hillsNav, site } from "@/lib/site";

type Item = { href: string; label: string };

function normalize(path: string) {
  if (!path) return "/";
  const trimmed = path.replace(/\/$/, "");
  return trimmed || "/";
}

function activeItem(pathname: string, href: string, homeHref: string) {
  const path = normalize(pathname);
  const target = normalize(href);
  const home = normalize(homeHref);
  if (target === home) return path === home;
  if (target === "/") return path === "/";
  return path === target || path.startsWith(`${target}/`);
}

const subtitles = { hills: "The Hills by", hub: "Perinatal Hub", parent: undefined };

/** A floating linen bar that sits over the hero and tightens once the page moves. */
export function Navigation({
  variant = "hills",
  homeHref = "/the-hills",
  items = hillsNav,
  cta = { href: "/the-hills/contact", label: "Plan your stay" },
}: {
  variant?: "hills" | "hub" | "parent";
  homeHref?: string;
  items?: readonly Item[];
  cta?: { href: string; label: string } | null;
  wordmark?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 px-3 transition-all duration-500 md:px-5 ${scrolled ? "pt-2" : "pt-3 md:pt-5"}`}
      >
        <div
          className={`mx-auto flex max-w-[88rem] items-center justify-between gap-4 rounded-full border border-gold/40 pl-5 pr-2 text-plum backdrop-blur-md transition-all duration-500 ${
            scrolled
              ? "h-16 bg-linen/95 shadow-[0_18px_40px_-26px_rgba(74,53,64,0.7)]"
              : "h-[4.5rem] bg-linen/90"
          }`}
        >
          <Link href="/" className="shrink-0" aria-label="Moby, home">
            <LogoLockup variant="rose" size="xs" priority title="Moby" subtitle={subtitles[variant]} />
          </Link>

          <nav className="hidden items-center gap-1 min-[1240px]:flex" aria-label="Primary">
            {items.map((item) => {
              const active = activeItem(pathname, item.href, homeHref);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative whitespace-nowrap py-2 font-medium uppercase transition-colors ${
                    variant === "parent" ? "px-4 text-[0.92rem] tracking-[0.16em]" : "px-2 text-[0.74rem] tracking-[0.1em]"
                  } ${
                    active ? "text-sage" : "text-plum/85 hover:text-plum"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-gold transition-all duration-300 ${
                      active ? "scale-100 opacity-100" : "scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-60"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            {cta ? (
              <Link
                href={cta.href}
                className="group hidden h-12 items-center gap-2.5 whitespace-nowrap rounded-full bg-sage pl-6 pr-5 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-linen transition-colors hover:bg-plum sm:inline-flex"
              >
                {cta.label}
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ) : null}
            <button
              type="button"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-plum/20 text-plum min-[1240px]:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-sage px-6 pb-8 pt-5 text-linen min-[1240px]:hidden"
          >
            <div className="flex items-center justify-between">
              <p className="label text-gold">{site.tagline}</p>
              <button
                type="button"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-linen/40"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-6" aria-label="Mobile">
              {items.map((item, index) => {
                const active = activeItem(pathname, item.href, homeHref);
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + index * 0.04 }}
                    className="border-b border-linen/15"
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between py-3 font-serif text-[1.8rem] leading-tight"
                    >
                      {item.label}
                      {active ? <span className="h-2 w-2 rotate-45 bg-gold" aria-hidden="true" /> : null}
                    </Link>
                  </motion.div>
                );
              })}
            </nav>
            {cta ? (
              <Link
                href={cta.href}
                onClick={() => setOpen(false)}
                className="label mx-auto flex min-h-12 w-full max-w-md items-center justify-center rounded-full bg-linen text-plum"
              >
                {cta.label}
              </Link>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
