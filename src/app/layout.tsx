import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/data/site";
import ScrollToTop from "@/components/ui/ScrollToTop";
import Preloader from "@/components/ui/Preloader";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";

const spaName = "ZEN TOUCH SPA";
const pageTitle = `${spaName} | Massage & Wellness in Ajman`;
const pageDescription =
  "Explore Thai, Arabic, deep tissue and relaxation massage, Moroccan bath and lotion massage at Zen Touch Spa in Ajman.";
const socialImage = {
  url: "/images/zentouch/gallery-deep-tissue.webp",
  width: 1536,
  height: 1024,
  alt: "A guest receiving a massage at Zen Touch Spa",
};

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  metadataBase: new URL(site.url),
  alternates: {
    canonical: "/",
  },
  keywords: ["Zen Touch Spa", "Men's spa Ajman", "Massage Ajman", "Thai massage", "Moroccan bath"],
  authors: [{ name: spaName }],
  creator: spaName,
  publisher: spaName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: site.url,
    siteName: spaName,
    locale: "en_AE",
    type: "website",
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: [socialImage],
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    "geo.region": "AE-AJ",
    "geo.placename": "Ajman",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${site.url}/#spa`,
    name: spaName,
    description: pageDescription,
    url: site.url,
    image: new URL(socialImage.url, site.url).toString(),
    hasMap: site.mapsLink,
    telephone: site.phone,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ajman",
      addressRegion: "Ajman",
      addressCountry: "AE",
    },
  };

  return (
    <html lang="en">
      <body>
        <Preloader />
        <WhatsAppFloat />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
