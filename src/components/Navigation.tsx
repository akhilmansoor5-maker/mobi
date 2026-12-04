"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { nav } from "@/lib/site";

const overlayPaths = new Set(["/", "/our-story", "/the-retreat"]);

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const overlay = overlayPaths.has(pathname);
  const solid = !overlay || scrolled || open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-20 transition-colors duration-300 md:h-24 ${
        solid ? "border-b border-gold/50 bg-linen" : "bg-transparent"
      }`}
    >
      <div className="relative z-50 mx-auto flex h-full max-w-[1600px] items-center justify-between gap-6 px-5 md:px-10">
        <Link href="/" className="relative z-10 shrink-0" aria-label="The Hills by Moby, home">
          <Logo variant="sage" size="sm" priority className="md:hidden" />
          <Logo variant="sage" size="md" priority className="hidden md:block" />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-[0.72rem] uppercase tracking-[0.18em] transition-colors duration-300 ${
                  active ? "text-sage" : "text-plum/80 hover:text-plum"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden min-h-11 items-center rounded-full bg-rose-deep px-6 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-linen transition-colors duration-300 hover:bg-[#8e384e] lg:inline-flex"
          >
            Plan Your Stay
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center text-plum lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="fixed inset-0 z-40 bg-linen lg:hidden">
          <nav
            className="flex h-full flex-col justify-center gap-6 px-8"
            aria-label="Mobile"
          >
            {nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`font-serif text-5xl ${active ? "text-sage" : "text-plum"}`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="mt-4 inline-flex min-h-11 w-fit items-center rounded-full bg-rose-deep px-7 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-linen"
            >
              Plan Your Stay
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
