import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { hubNav, site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    template: `%s | ${site.hubName}`,
    default: `${site.hubName} | ${site.hubPlace}`,
  },
  description: `${site.hubName} in ${site.hubPlace}. The first home of Moby’s care for a new mother.`,
};

export default function HubLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation
        variant="hub"
        homeHref="/perinatal-hub"
        items={hubNav}
        wordmark={site.hubName}
        cta={{ href: "/perinatal-hub/contact", label: "Write to the Hub" }}
      />
      {children}
      <Footer
        items={hubNav}
        elsewhere={[
          { href: "/", label: "Moby" },
          { href: "/the-hills", label: "The Hills by Moby" },
        ]}
        showLogo
        title={site.hubName}
        detail={site.hubPlace}
        homeHref="/perinatal-hub"
        closing="Care that begins with her."
      />
    </>
  );
}
