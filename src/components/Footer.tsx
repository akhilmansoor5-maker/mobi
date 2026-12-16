import Link from "next/link";
import { LogoLockup } from "@/components/Logo";
import { hillsNav, site } from "@/lib/site";

type Item = { href: string; label: string };

/**
 * Linen colophon. Kept light on purpose: section calls to action are Forest Sage,
 * so the footer must not read as another sage band.
 */
export function Footer({
  items = hillsNav,
  showLogo = true,
  title = site.name,
  detail = site.positioning,
  homeHref = "/the-hills",
  closing = site.closing,
  elsewhere = [],
}: {
  items?: readonly Item[];
  showLogo?: boolean;
  title?: string;
  detail?: string;
  homeHref?: string;
  closing?: string;
  elsewhere?: readonly Item[];
}) {
  const year = new Date().getFullYear();
  // The logo already links home, so the home item is dropped here.
  const links = items.filter((item) => item.href !== homeHref);

  return (
    <footer className="border-t border-gold/50 bg-linen text-plum">
      <div className="mx-auto flex max-w-[1300px] flex-col gap-8 px-5 py-10 sm:px-6 md:flex-row md:items-start md:justify-between md:gap-10 md:px-10 md:py-12">
        <div>
          <Link href="/" aria-label="Moby, home" className="inline-flex">
            {showLogo ? (
              <LogoLockup variant="rose" size="sm" title="Moby" />
            ) : (
              <span className="font-serif text-2xl leading-none">{title}</span>
            )}
          </Link>
          {closing ? <p className="mt-4 max-w-xs font-serif text-[1.25rem] leading-snug sm:mt-5 sm:text-[1.35rem]">{closing}</p> : null}
          {detail ? <p className="mt-3 max-w-xs text-sm leading-relaxed text-plum/75">{detail}</p> : null}
        </div>

        <div className="flex flex-wrap gap-x-12 gap-y-8 sm:gap-x-16">
          <nav aria-label="Footer">
            <ul className="space-y-2.5">
              {links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-plum/80 transition-colors hover:text-sage">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <ul className="space-y-2.5">
              {elsewhere.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-plum/80 transition-colors hover:text-sage">
                    {item.label}
                  </Link>
                </li>
              ))}
              {site.instagram ? (
                <li>
                  <a
                    href={site.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-plum/80 transition-colors hover:text-sage"
                  >
                    Instagram
                  </a>
                </li>
              ) : null}
              {site.phone ? (
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="text-sm text-plum/80 hover:text-sage">
                    {site.phone}
                  </a>
                </li>
              ) : null}
              {site.email ? (
                <li>
                  <a href={`mailto:${site.email}`} className="text-sm text-plum/80 hover:text-sage">
                    {site.email}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1300px] px-5 pb-8 sm:px-6 md:px-10">
        <p className="border-t border-sage/15 pt-5 text-xs tracking-[0.08em] text-plum/60">
          © {year} {title}
        </p>
      </div>
    </footer>
  );
}
