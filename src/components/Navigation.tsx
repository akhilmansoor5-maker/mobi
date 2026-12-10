"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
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
  return path === target || path.startsWith(`${target}/`);
}

export function Navigation({
  variant = "hills",
  homeHref = "/the-hills",
  items = hillsNav,
  cta = { href: "/the-hills/contact", label: "Plan your stay" },
  wordmark = site.name,
  descriptor = site.descriptor,
}: {
  variant?: "hills" | "hub" | "parent";
  homeHref?: string;
  items?: readonly Item[];
  cta?: { href: string; label: string } | null;
  wordmark?: string;
  descriptor?: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const hills = variant === "hills";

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

  const bar = hills ? "bg-sage text-linen" : "border-b border-sage/20 bg-linen text-plum";
  const linkIdle = hills ? "border-transparent text-linen/75 hover:text-linen" : "border-transparent text-plum/70 hover:text-plum";
  const linkActive = hills ? "border-gold text-linen" : "border-sage text-sage";
  const menuButton = hills
    ? "text-linen ring-linen/80"
    : "text-sage ring-sage/40";

  return (
    <header className={`sticky top-0 z-50 ${bar}`}>
      <div className="relative z-50 mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-4 px-4 md:h-[4.75rem] md:px-8">
        <Link href={homeHref} className="relative z-10 flex min-w-0 shrink items-center gap-3" aria-label={`${wordmark}, home`}>
          <Logo variant={hills ? "gold" : "rose"} size="sm" priority className="shrink-0" />
          <span className="min-w-0">
            <span className={`block truncate font-serif leading-none ${hills ? "text-[1.02rem] text-linen sm:text-[1.2rem]" : "text-[1.35rem] text-plum"}`}>
              {wordmark}
            </span>
            {descriptor ? (
              <span className={`font-emotion block truncate leading-tight ${hills ? "hidden text-[0.95rem] text-linen sm:block" : "text-[0.95rem] text-rose"}`}>
                {descriptor}
              </span>
            ) : null}
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {items.map((item) => {
            const active = activeItem(pathname, item.href, homeHref);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`border-b pb-0.5 text-[0.72rem] uppercase tracking-[0.18em] transition-colors duration-300 ${
                  active ? linkActive : linkIdle
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {cta ? (
            <Link
              href={cta.href}
              className={`hidden min-h-11 items-center rounded-full px-6 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition duration-300 hover:brightness-95 lg:inline-flex ${
                hills ? "bg-linen text-sage" : "bg-sage text-linen"
              }`}
            >
              {cta.label}
            </Link>
          ) : null}
          <button
            type="button"
            className={`inline-flex h-11 items-center gap-2 rounded-full px-2 ring-1 lg:hidden ${menuButton}`}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            <span className="pr-1 text-[0.72rem] uppercase tracking-[0.16em]">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-linen lg:hidden">
          <nav className="flex min-h-full flex-col justify-center gap-5 px-8 py-10" aria-label="Mobile">
            {items.map((item) => {
              const active = activeItem(pathname, item.href, homeHref);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-[0.95rem] uppercase tracking-[0.22em] ${active ? "text-sage" : "text-plum"}`}
                >
                  {item.label}
                </Link>
              );
            })}
            {cta ? (
              <Link
                href={cta.href}
                className="mt-6 inline-flex min-h-11 w-fit items-center rounded-full bg-sage px-7 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-linen"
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
