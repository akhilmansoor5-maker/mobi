import Link from "next/link";
import { Logo } from "@/components/Logo";
import { nav, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-sage text-linen">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-6 py-16 md:px-12 lg:grid-cols-12 lg:px-20 lg:py-24">
        <div className="lg:col-span-5">
          <Logo variant="gold" size="lg" />
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-linen">
            A premium postnatal retreat in Malabar, bringing back the village of care every mother deserves.
          </p>
        </div>

        <nav className="lg:col-span-3" aria-label="Footer">
          <p className="text-[0.68rem] uppercase tracking-[0.28em] text-linen">Explore</p>
          <ul className="mt-5 space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-sm text-linen transition-opacity hover:opacity-70">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-4">
          <p className="text-[0.68rem] uppercase tracking-[0.28em] text-linen">Visit</p>
          <p className="mt-5 text-sm leading-relaxed">{site.location}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {site.phone ? (
              <li>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:opacity-70">
                  {site.phone}
                </a>
              </li>
            ) : null}
            {site.email ? (
              <li>
                <a href={`mailto:${site.email}`} className="hover:opacity-70">
                  {site.email}
                </a>
              </li>
            ) : null}
            {site.instagram ? (
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:opacity-70">
                  Instagram
                </a>
              </li>
            ) : (
              <li>Instagram</li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-linen/25">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-6 py-10 md:px-12 lg:flex-row lg:items-end lg:justify-between lg:px-20">
          <p className="max-w-xl font-serif text-3xl leading-tight md:text-4xl">{site.footerLine}</p>
          <p className="text-sm text-linen">© {year} The Hills by Moby. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
