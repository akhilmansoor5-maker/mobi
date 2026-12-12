"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { hillsNav, site } from "@/lib/site";

type Item = { href: string; label: string };

/** Links out of the current brand, so no page is a dead end. */
const elsewhere: Record<"hills" | "hub" | "parent", readonly Item[]> = {
  hills: [
    { href: "/", label: "Moby" },
    { href: "/perinatal-hub", label: "Perinatal Hub" },
  ],
  hub: [
    { href: "/", label: "Moby" },
    { href: "/the-hills", label: "The Hills" },
  ],
  parent: [],
};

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
  const hills = variant === "hills";
  const switcher = elsewhere[variant];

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

  // No backdrop-filter here: it would make the header the containing block for
  // the fixed mobile panel, collapsing it to the height of the bar.
  const bar = hills ? "bg-sage text-linen" : "border-b border-sage/15 bg-linen text-plum";
  const linkIdle = hills ? "border-transparent text-linen/70 hover:text-linen" : "border-transparent text-plum/65 hover:text-plum";
  const linkActive = hills ? "border-gold text-linen" : "border-gold text-sage";
  const quiet = hills ? "text-linen/60 hover:text-linen" : "text-plum/55 hover:text-plum";

  return (
    <header className={`sticky top-0 z-50 ${bar}`}>
      <div className="relative z-50 mx-auto flex h-14 max-w-[1500px] items-center gap-5 px-5 md:h-16 md:px-8">
        <Link href={homeHref} className="relative z-10 flex items-center" aria-label={`${wordmark}, home`}>
          <Logo variant={hills ? "gold" : "rose"} size="sm" crop priority alt="" />
        </Link>

        <nav className="ml-auto hidden items-center gap-5 xl:flex xl:gap-6" aria-label="Primary">
          {items.map((item) => {
            const active = activeItem(pathname, item.href, homeHref);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap border-b pb-0.5 text-[0.68rem] uppercase tracking-[0.18em] transition-colors duration-300 ${
                  active ? linkActive : linkIdle
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {switcher.length > 0 ? (
          <nav
            className={`ml-auto hidden items-center gap-4 md:flex xl:ml-0 xl:border-l xl:pl-5 ${hills ? "border-linen/25" : "border-sage/20"}`}
            aria-label="Elsewhere at Moby"
          >
            {switcher.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-[0.68rem] uppercase tracking-[0.18em] transition-colors duration-300 ${quiet}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        ) : null}

        <div className={`flex items-center gap-3 ${switcher.length > 0 ? "ml-3" : "ml-auto"}`}>
          {cta ? (
            <Link
              href={cta.href}
              className={`hidden min-h-9 items-center whitespace-nowrap rounded-full px-5 text-[0.68rem] font-medium uppercase tracking-[0.16em] transition duration-300 hover:brightness-95 xl:inline-flex ${
                hills ? "bg-linen text-sage" : "bg-sage text-linen"
              }`}
            >
              {cta.label}
            </Link>
          ) : null}
          <button
            type="button"
            className={`inline-flex h-10 items-center gap-2 rounded-full px-3 ring-1 xl:hidden ${switcher.length > 0 ? "ml-auto md:ml-0" : "ml-auto"} ${
              hills ? "text-linen ring-linen/70" : "text-sage ring-sage/35"
            }`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            <span className="text-[0.66rem] uppercase tracking-[0.16em]">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto bg-linen md:top-16 xl:hidden">
          <nav className="flex min-h-full flex-col justify-center gap-5 px-8 py-10" aria-label="Mobile">
            {items.map((item) => {
              const active = activeItem(pathname, item.href, homeHref);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`font-serif text-[1.6rem] leading-none ${active ? "text-sage" : "text-plum"}`}
                >
                  {item.label}
                </Link>
              );
            })}

            {switcher.length > 0 ? (
              <div className="mt-6 border-t border-sage/20 pt-6">
                <p className="text-[0.66rem] uppercase tracking-[0.22em] text-gold">Elsewhere at Moby</p>
                <div className="mt-4 flex flex-col gap-3">
                  {switcher.map((item) => (
                    <Link key={item.href} href={item.href} className="font-serif text-[1.3rem] text-plum">
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            {cta ? (
              <Link
                href={cta.href}
                className="mt-6 inline-flex min-h-11 w-fit items-center rounded-full bg-sage px-7 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-linen"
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
