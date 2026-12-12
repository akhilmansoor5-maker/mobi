import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Fraunces, Gayathri } from "next/font/google";
import { pendingLogos, site } from "@/lib/site";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: "600",
  variable: "--font-cormorant",
  display: "swap",
});

const emotion = Fraunces({
  subsets: ["latin"],
  weight: "500",
  style: "normal",
  variable: "--font-fraunces-face",
  display: "swap",
});

const sans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm",
  display: "swap",
});

const malayalam = Gayathri({
  subsets: ["malayalam"],
  weight: "400",
  variable: "--font-gayathri",
  display: "swap",
});

const title = "Moby";
const description =
  "Moby is the village around a new mother. The Hills by Moby is a Kerala hilltop wellness retreat. Moby Perinatal Hub is in Manjeri.";

export const viewport: Viewport = {
  themeColor: "#46604C",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s | ${title}`,
  },
  description,
  applicationName: "Moby",
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Moby",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/logos/logo-rose.png", alt: "The Hills by Moby" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/logos/logo-rose.png"],
  },
  icons: {
    icon: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${pendingLogos.favicon ?? "/logos/logo-rose.png"}`,
    apple: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${pendingLogos.favicon ?? "/logos/logo-rose.png"}`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Moby",
    url: site.url,
    logo: `${site.url}/logos/logo-rose.png`,
    description,
    areaServed: { "@type": "AdministrativeArea", name: "Kerala" },
    subOrganization: [
      {
        "@type": "Organization",
        name: site.name,
        description: site.description,
        url: `${site.url}/the-hills`,
      },
      {
        "@type": "Organization",
        name: site.hubName,
        url: `${site.url}/perinatal-hub`,
        areaServed: site.hubPlace,
      },
    ],
  };

  return (
    <html lang="en-IN" className={`${display.variable} ${emotion.variable} ${sans.variable} ${malayalam.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[80] focus:bg-linen focus:px-4 focus:py-2 focus:text-plum"
        >
          Skip to content
        </a>
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
