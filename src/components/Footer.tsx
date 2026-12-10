import Link from "next/link";
import { Logo } from "@/components/Logo";
import { hillsNav, site } from "@/lib/site";

type Item = { href: string; label: string };

export function Footer({
  items = hillsNav,
  showLogo = true,
  title = site.name,
  descriptor = site.descriptor,
  detail = site.positioning,
  homeHref = "/the-hills",
  closing = site.closing,
}: {
  items?: readonly Item[];
  showLogo?: boolean;
  title?: string;
  descriptor?: string;
  detail?: string;
  homeHref?: string;
  closing?: string;
}) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-sage text-linen">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-6 py-14 md:grid-cols-12 md:px-10 md:py-16">
        <div className="md:col-span-5">
          <Link href={homeHref} className="flex items-center gap-4">
            {showLogo ? <Logo variant="gold" size="sm" /> : null}
            <span>
              <span className="block font-serif text-3xl leading-none">{title}</span>
              {descriptor ? <span className="font-emotion mt-2 block text-xl leading-tight">{descriptor}</span> : null}
            </span>
          </Link>
          <p className="font-emotion mt-8 max-w-sm text-[clamp(1.35rem,2vw,1.7rem)] leading-snug">{site.promise}</p>
          {detail ? <p className="mt-4 max-w-xs text-sm leading-relaxed">{detail}</p> : null}
        </div>

        <nav className="md:col-span-4" aria-label="Footer">
          <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">Explore</p>
          <ul className="mt-5 space-y-3">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-base hover:opacity-70">
                  {item.label}
                </Link>
              </li>
            ))}
            {homeHref !== "/" ? (
              <li>
                <Link href="/" className="text-base hover:opacity-70">
                  Moby
                </Link>
              </li>
            ) : null}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="text-[0.72rem] uppercase tracking-[0.22em] text-gold">Find us</p>
          <div className="mt-5 space-y-3 text-base">
            {site.phone ? (
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="block hover:opacity-70">
                {site.phone}
              </a>
            ) : null}
            {site.email ? (
              <a href={`mailto:${site.email}`} className="block hover:opacity-70">
                {site.email}
              </a>
            ) : null}
            {site.instagram ? (
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="block hover:opacity-70">
                Instagram
              </a>
            ) : null}
          </div>
        </div>
      </div>
      <div className="border-t border-linen/20">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-6 py-5 text-sm md:flex-row md:items-center md:justify-between md:px-10">
          {closing ? <p className="font-emotion text-lg">{closing}</p> : <span />}
          <p>
            © {year} {title}
          </p>
        </div>
      </div>
    </footer>
  );
}
