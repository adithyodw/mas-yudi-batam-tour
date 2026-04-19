import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import React from "react";
import type { ReactNode } from "react";
import "./globals.css";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "TouristTrip",
  name: "Mas Yudi Batam Tour",
  description:
    "Batam day trip from Singapore with ferry, private car, and local guidance.",
  offers: {
    "@type": "Offer",
    priceCurrency: "SGD",
    price: "100",
    availability: "https://schema.org/InStock",
  },
  provider: {
    "@type": "LocalBusiness",
    name: "Mas Yudi Batam Tour",
    telephone: "+6281230301089",
  },
};

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Mas Yudi Batam Tour | Batam Day Trip from Singapore",
  description:
    "Premium Batam day trip from Singapore for 100 SGD all-in. Ferry tickets, private car, flexible itinerary, and trusted local guidance by Mas Yudi.",
  keywords: [
    "Batam day trip from Singapore",
    "Batam tour package",
    "Cheap Batam trip",
  ],
  openGraph: {
    title: "Mas Yudi Batam Tour",
    description:
      "A premium Batam day trip with ferry, private driver, flexible itinerary, and local guidance arranged for you.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${displayFont.variable} ${bodyFont.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
