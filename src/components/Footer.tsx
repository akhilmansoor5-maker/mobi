import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { LogoLockup } from "@/components/Logo";
import { addresses, hillsNav, site, whatsappLink } from "@/lib/site";

type Item = { href: string; label: string };

const homes = [
  { href: "/", label: "Moby" },
  { href: "/the-hills", label: site.name },
  { href: "/perinatal-hub", label: site.hubName },
];

const linkClass = "text-[0.98rem] text-linen/85 transition-colors hover:text-gold";

export function Footer({
  items = hillsNav,
  title = site.name,
  detail = site.positioning,
  homeHref = "/the-hills",
  closing = site.closing,
}: {
  items?: readonly Item[];
  title?: string;
  detail?: string;
  homeHref?: string;
  closing?: string;
}) {
  const year = new Date().getFullYear();
  // The logo and "Our homes" already cover these.
  const links = items.filter((item) => item.href !== homeHref && item.href !== "/");
  const wa = whatsappLink();

  return (
    <footer className="overflow-hidden bg-sage text-linen">
      <div className="wrap pt-16 md:pt-24">
        <div className="flex flex-col gap-10 border-b border-linen/20 pb-14 md:flex-row md:items-end md:justify-between">
          <p className="display max-w-3xl">{closing}</p>
          <Link href="/" aria-label="Moby, home" className="arch shrink-0 self-start bg-linen px-5 pb-4 pt-7 md:self-auto">
            <LogoLockup variant="rose" size="sm" title="Moby" />
          </Link>
        </div>

        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="label mb-6 text-gold">Explore</p>
            <nav aria-label="Footer">
              <ul className="space-y-3">
                {links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkClass}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <p className="label mb-6 text-gold">Our homes</p>
            <ul className="space-y-3">
              {homes.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="label mb-6 text-gold">Visit</p>
            <address className="space-y-4 text-[0.98rem] text-linen/85">
              <p>
                {site.name}
                <br />
                {addresses.hills || site.positioning}
              </p>
              <p>
                {site.hubName}
                <br />
                {addresses.hub || site.hubPlace}
              </p>
            </address>
          </div>

          <div>
            <p className="label mb-6 text-gold">Contact</p>
            <ul className="space-y-3">
              <li>
                <Link href={title === site.hubName ? "/perinatal-hub/contact" : title === site.name ? "/the-hills/contact" : "/contact"} className={linkClass}>
                  Send an enquiry
                </Link>
              </li>
              {site.phone ? (
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={linkClass}>
                    {site.phone}
                  </a>
                </li>
              ) : null}
              {wa ? (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    WhatsApp
                  </a>
                </li>
              ) : null}
              {site.email ? (
                <li>
                  <a href={`mailto:${site.email}`} className={linkClass}>
                    {site.email}
                  </a>
                </li>
              ) : null}
              {site.instagram ? (
                <li>
                  <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Instagram
                  </a>
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-linen/20 py-7 text-xs tracking-[0.08em] text-linen/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {title} · {detail}
          </p>
          <a href="#main" className="label inline-flex items-center gap-2 text-linen hover:text-gold">
            Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
      <p
        aria-hidden="true"
        className="select-none text-center font-serif text-[24vw] font-semibold uppercase leading-[0.72] tracking-[0.04em] text-linen/[0.07]"
      >
        Moby
      </p>
    </footer>
  );
}
