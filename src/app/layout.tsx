import type { Metadata, Viewport } from "next";
import { DM_Sans, Poppins } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navigation } from "@/components/Navigation";
import { site } from "@/lib/site";
import "./globals.css";

const display = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#E8DACB",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "The Hills by Moby | A Premium Postnatal Retreat in Kerala",
    template: "%s | The Hills by Moby",
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: "The Hills by Moby | A Premium Postnatal Retreat in Kerala",
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/window-mother.jpg", alt: "A mother holding her baby beside a sunlit window" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Hills by Moby | A Premium Postnatal Retreat in Kerala",
    description: site.description,
    images: ["/images/window-mother.jpg"],
  },
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/logos/logo-sage.png`,
    apple: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/logos/logo-sage.png`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: "Moby",
    url: site.url,
    description: site.description,
    logo: `${site.url}/logos/logo-sage.png`,
    areaServed: {
      "@type": "AdministrativeArea",
      name: site.location,
    },
    parentOrganization: {
      "@type": "Organization",
      name: "Moby",
    },
  };

  if (site.email) jsonLd.email = site.email;
  if (site.phone) jsonLd.telephone = site.phone;

  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-linen focus:px-4 focus:py-2 focus:text-plum"
        >
          Skip to content
        </a>
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
