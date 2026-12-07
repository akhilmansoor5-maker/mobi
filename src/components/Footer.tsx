import Link from "next/link";
import { Logo } from "@/components/Logo";
import { nav, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-sage text-linen">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 py-8 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:py-8">
        <div className="flex items-center gap-4">
          <Logo variant="gold" size="sm" />
          <p className="max-w-xs text-sm leading-snug text-linen">
            A postnatal retreat in Manjeri, for the mother as well as the baby.
          </p>
        </div>

        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-linen hover:opacity-70">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="text-sm leading-relaxed">
          <p>{site.location}</p>
          {site.phone ? (
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:opacity-70">
              {site.phone}
            </a>
          ) : null}
          {site.email ? (
            <a href={`mailto:${site.email}`} className="block hover:opacity-70">
              {site.email}
            </a>
          ) : null}
          {site.instagram ? (
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
              Instagram
            </a>
          ) : null}
        </div>
      </div>
      <div className="border-t border-linen/20">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-1 px-5 py-4 text-sm md:flex-row md:items-center md:justify-between md:px-10">
          <p>{site.footerLine}</p>
          <p>© {year} The Hills by Moby</p>
        </div>
      </div>
    </footer>
  );
}
