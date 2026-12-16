import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { hillsNav, site } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    template: `%s | ${site.name}`,
    default: `${site.name} | ${site.positioning}`,
  },
  description: site.description,
};

export default function HillsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navigation />
      {children}
      <Footer
        items={hillsNav.filter((item) => item.href !== "/")}
        elsewhere={[{ href: "/", label: "Back to Moby" }]}
      />
    </>
  );
}
