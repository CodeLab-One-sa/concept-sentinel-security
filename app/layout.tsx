import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/lib/content";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const BASE_URL = COMPANY.url;

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Sentinel Security Solutions | Armed Response Johannesburg",
    template: "%s | Sentinel Security Solutions",
  },
  description: "Johannesburg's trusted armed response and security company. Average 3.2-minute response time. 4 800+ protected properties. PSIRA registered. 24/7 armed response, CCTV monitoring, on-site guarding and private investigations.",
  keywords: ["armed response Johannesburg", "security company Bedfordview", "PSIRA security", "armed response Gauteng", "CCTV monitoring Johannesburg", "guarding services SA"],
  authors: [{ name: "Sentinel Security Solutions" }],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Sentinel Security Solutions | Armed Response Johannesburg",
    description: "Average 3.2-minute response time. 4 800+ protected properties. PSIRA registered. 24/7 armed response and CCTV monitoring across Johannesburg.",
    type: "website",
    siteName: "Sentinel Security Solutions",
    url: BASE_URL,
    images: [{ url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: "Sentinel Security Solutions" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sentinel Security Solutions | Armed Response Johannesburg",
    description: "Average 3.2-minute response time. 4 800+ protected properties. PSIRA registered.",
    images: [`${BASE_URL}/opengraph-image`],
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${BASE_URL}/#organization`,
  "name": COMPANY.name,
  "url": BASE_URL,
  "telephone": COMPANY.phone,
  "email": COMPANY.email,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "12 Steel Road",
    "addressLocality": "Bedfordview",
    "addressRegion": "Gauteng",
    "postalCode": "2007",
    "addressCountry": "ZA",
  },
  "geo": { "@type": "GeoCoordinates", "latitude": -26.185, "longitude": 28.13 },
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], "opens": "00:00", "closes": "23:59" },
  ],
  "areaServed": { "@type": "City", "name": "Johannesburg" },
  "description": "PSIRA-registered armed response and security company serving Johannesburg since 2008. Armed response, CCTV monitoring, on-site guarding, electric fencing and private investigations.",
  "priceRange": "R599–R999/month",
  "currenciesAccepted": "ZAR",
  "paymentAccepted": "EFT, Debit Order, Credit Card",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" className={inter.variable}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
      </head>
      <body className="bg-void text-white/88 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
