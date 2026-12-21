import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { parentNav } from "@/lib/site";

const footerItems = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/residential-care", label: "Residential Care" },
  { href: "/facilities", label: "Facilities" },
  { href: "/locations", label: "Our Locations" },
  { href: "/team", label: "Our Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
] as const;

const footerElsewhere = [
  { href: "/the-hills", label: "The Hills by Moby" },
  { href: "/perinatal-hub", label: "Moby Perinatal Hub" },
] as const;

export function ParentChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation
        variant="parent"
        homeHref="/"
        items={parentNav}
        wordmark="Moby"
        cta={{ href: "/contact", label: "Enquire" }}
      />
      {children}
      <Footer
        items={footerItems}
        elsewhere={footerElsewhere}
        showLogo
        title="Moby"
        detail="The Hills by Moby, and Moby Perinatal Hub in Manjeri."
        homeHref="/"
        closing="A village, rebuilt around her."
      />
    </>
  );
}
