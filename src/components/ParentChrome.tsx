import { ClosingInvite } from "@/components/ClosingInvite";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { parentNav } from "@/lib/site";

const footerItems = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/residential-care", label: "Residential Care" },
  { href: "/facilities", label: "Facilities" },
  { href: "/team", label: "Our Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
] as const;

export function ParentChrome({ children, invite = true }: { children: React.ReactNode; invite?: boolean }) {
  return (
    <>
      <Navigation
        variant="parent"
        homeHref="/"
        items={parentNav}
        cta={{ href: "/contact", label: "Enquire" }}
      />
      {children}
      {invite ? (
        <ClosingInvite
          title="Care begins with a conversation."
          text="Tell us where you are, and we will take it from there."
          href="/contact"
          label="Enquire"
        />
      ) : null}
      <Footer
        items={footerItems}
        title="Moby"
        detail="The Hills by Moby and Moby Perinatal Hub"
        homeHref="/"
        closing="A village, rebuilt around her."
      />
    </>
  );
}
