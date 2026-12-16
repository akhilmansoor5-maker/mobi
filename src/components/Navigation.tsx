"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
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

export function Navigation({
  variant = "hills",
  homeHref = "/the-hills",
  items = hillsNav,
  cta = { href: "/the-hills/contact", label: "Plan your stay" },
  wordmark = site.name,
}: {
  variant?: "hills" | "hub" | "parent";
  homeHref?: string;
  items?: readonly Item[];
  cta?: { href: string; label: string } | null;
  wordmark?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  void variant;
  void wordmark;

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const linkIdle = "border-transparent text-plum/90 hover:text-plum";
  const linkActive = "border-gold text-sage";
  const linkClass =
    "whitespace-nowrap border-b pb-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 lg:text-[0.68rem] xl:text-[0.72rem]";

  return (
    <header className="sticky top-0 z-50 border-b border-sage/15 bg-linen text-plum">
      <div className="relative z-50 mx-auto flex h-16 w-full max-w-[1500px] items-center justify-between gap-3 px-4 md:h-[4.25rem] md:px-6 lg:px-8">
        <Link href="/" className="relative z-10 shrink-0" aria-label="Moby, home">
          <LogoLockup variant="rose" size="sm" priority title="Moby" />
        </Link>

        <nav className="hidden items-center gap-3 lg:flex xl:gap-5" aria-label="Primary">
          {items.map((item) => {
            const active = activeItem(pathname, item.href, homeHref);
            return (
              <Link
                key={`${item.href}-${item.label}`}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`${linkClass} ${active ? linkActive : linkIdle}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          {cta ? (
            <Link
              href={cta.href}
              className="hidden min-h-9 items-center whitespace-nowrap rounded-full bg-sage px-4 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-linen transition duration-300 hover:brightness-95 lg:inline-flex xl:px-5"
            >
              {cta.label}
            </Link>
          ) : null}
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-sage ring-1 ring-sage/35 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <div className="fixed inset-0 z-[60] lg:hidden" aria-hidden={!open}>
            <motion.button
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-plum/40"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            />

            <motion.aside
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 380, damping: 36 }}
              className="absolute bottom-3 right-3 top-3 flex w-[min(17.5rem,78vw)] flex-col overflow-hidden rounded-[1.5rem] border border-sage/20 bg-linen shadow-[0_28px_70px_-24px_rgba(74,53,64,0.55)]"
            >
              <div className="flex items-center justify-between border-b border-sage/15 px-4 py-3.5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-sage">Menu</p>
                <button
                  type="button"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-sage ring-1 ring-sage/30"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-4" aria-label="Mobile">
                {items.map((item, index) => {
                  const active = activeItem(pathname, item.href, homeHref);
                  return (
                    <motion.div
                      key={`${item.href}-${item.label}`}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + index * 0.04, duration: 0.25 }}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded-xl px-3.5 py-3.5 font-serif text-[1.35rem] font-medium uppercase leading-none tracking-[0.03em] ${
                          active ? "bg-sage/10 text-sage" : "text-plum"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              {cta ? (
                <div className="border-t border-sage/15 p-3">
                  <Link
                    href={cta.href}
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-sage px-5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-linen"
                  >
                    {cta.label}
                  </Link>
                </div>
              ) : null}
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
