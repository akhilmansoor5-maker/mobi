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

  // Hills uses Forest Sage so the header joins the green hero. Parent and Hub stay linen.
  const bar = hills ? "bg-sage text-linen" : "border-b border-sage/15 bg-linen text-plum";
  const linkIdle = hills
    ? "border-transparent text-linen/90 hover:text-linen"
    : "border-transparent text-plum/90 hover:text-plum";
  const linkActive = hills ? "border-gold text-linen" : "border-gold text-sage";
  const linkClass =
    "whitespace-nowrap border-b pb-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 lg:text-[0.68rem] xl:text-[0.72rem]";

  return (
    <header className={`sticky top-0 z-50 ${bar}`}>
      <div className="relative z-50 mx-auto flex h-14 max-w-[1500px] items-center gap-3 px-4 md:h-[3.75rem] md:gap-4 md:px-6 lg:px-8">
        {/* Logo always returns to the parent Moby homepage. */}
        <Link href="/" className="relative z-10 flex shrink-0 items-center" aria-label="Moby, home">
          <Logo variant={hills ? "gold" : "rose"} size="xs" priority alt="Moby" />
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

        <div className="flex items-center gap-2 lg:ml-2">
          {cta ? (
            <Link
              href={cta.href}
              className={`hidden min-h-9 items-center whitespace-nowrap rounded-full px-4 text-[0.68rem] font-semibold uppercase tracking-[0.12em] transition duration-300 hover:brightness-95 lg:inline-flex xl:px-5 ${
                hills ? "bg-linen text-sage" : "bg-sage text-linen"
              }`}
            >
              {cta.label}
            </Link>
          ) : null}
          <button
            type="button"
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full ring-1 lg:hidden ${
              hills ? "text-linen ring-linen/60" : "text-sage ring-sage/30"
            }`}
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
        <div id="mobile-menu" className="fixed inset-x-0 bottom-0 top-14 z-40 overflow-y-auto bg-linen md:top-[3.75rem] lg:hidden">
          <nav className="flex min-h-full flex-col justify-center gap-5 px-8 py-10" aria-label="Mobile">
            {items.map((item) => {
              const active = activeItem(pathname, item.href, homeHref);
              return (
                <Link
                  key={`${item.href}-${item.label}`}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`font-serif text-[1.65rem] font-medium uppercase leading-none tracking-[0.04em] ${
                    active ? "text-sage" : "text-plum"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            {cta ? (
              <Link
                href={cta.href}
                className="mt-6 inline-flex min-h-11 w-fit items-center rounded-full bg-sage px-7 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-linen"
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
