"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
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
      <div className="relative z-50 mx-auto flex h-16 max-w-[1500px] items-center gap-3 px-4 md:h-[4.25rem] md:gap-4 md:px-6 lg:px-8">
        <Link href="/" className="relative z-10 min-w-0 shrink" aria-label="Moby, home">
          <LogoLockup variant="rose" size="sm" priority title="Moby" />
        </Link>

        <nav className="ml-auto hidden items-center gap-3 lg:flex xl:gap-5" aria-label="Primary">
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

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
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
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-sage ring-1 ring-sage/30 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-linen md:top-[4.25rem] lg:hidden"
        >
          <nav className="flex min-h-full flex-col gap-1 px-6 py-8" aria-label="Mobile">
            {items.map((item) => {
              const active = activeItem(pathname, item.href, homeHref);
              return (
                <Link
                  key={`${item.href}-${item.label}`}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-3 py-3.5 font-serif text-[1.45rem] font-medium uppercase leading-none tracking-[0.03em] ${
                    active ? "bg-sage/10 text-sage" : "text-plum"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {cta ? (
              <Link
                href={cta.href}
                className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-sage px-7 text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-linen"
              >
                {cta.label}
              </Link>
            ) : null}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
