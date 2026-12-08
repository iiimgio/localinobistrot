import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { CookieConsentProvider } from "@/components/CookieConsentProvider";
import { CookieBanner } from "@/components/CookieBanner";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F5F0E8",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Localino Bistrot — Ferrara | Cucina italiana e mediterranea",
  description:
    "Localino Bistrot in Piazza Torquato Tasso 4 nel centro storico di Ferrara. Un bistrot raccolto e accogliente dove tradizione emiliana, cucina italiana e convivialità si incontrano.",
  keywords: [
    "Localino Bistrot",
    "bistrot Ferrara",
    "ristorante centro storico Ferrara",
    "Piazza Torquato Tasso Ferrara",
    "cucina italiana Ferrara",
  ],
  openGraph: {
    title: "Localino Bistrot — Ferrara",
    description:
      "Una cucina che incontra la tradizione, la curiosità e il piacere di condividere. Piazza Torquato Tasso 4, Ferrara.",
    type: "website",
    locale: "it_IT",
    siteName: "Localino Bistrot",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.name,
    servesCuisine: ["Italiana", "Mediterranea", "Emiliana"],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      postalCode: siteConfig.address.postalCode,
      addressRegion: "FE",
      addressCountry: "IT",
    },
    sameAs: [siteConfig.social.instagramUrl],
  };

  return (
    <html lang="it" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="bg-cream text-espresso font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <CookieConsentProvider>
          {children}
          <CookieBanner />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
