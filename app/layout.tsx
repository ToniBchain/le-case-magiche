import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Le Case Magiche — Casa Vacanze a Campiglia Marittima, Toscana",
  description:
    "Due appartamenti indipendenti in casale ristrutturato con piscina privata, " +
    "200 ulivi e giardino recintato 1000mq. Campiglia Marittima, Costa degli Etruschi, Toscana. " +
    "5 camere, 3 bagni, 10 posti letto. Prenotazione diretta al miglior prezzo.",
  keywords: [
    "casa vacanze toscana",
    "casale con piscina toscana",
    "Campiglia Marittima",
    "affitto vacanze toscana",
    "villa toscana piscina privata",
    "costa degli etruschi alloggio",
    "casa vacanze famiglie toscana",
    "Le Case Magiche",
    "vacanza mare toscana",
    "agriturismo Livorno",
  ],
  openGraph: {
    title: "Le Case Magiche — Casale con Piscina in Toscana",
    description:
      "Due appartamenti indipendenti in casale ristrutturato con piscina privata, " +
      "200 ulivi e giardino recintato. Campiglia Marittima, Costa degli Etruschi.",
    images: [
      {
        url: "/images/hero/hero-pool-panoramic.jpg",
        width: 1600,
        height: 1067,
        alt: "Le Case Magiche — casale con piscina immerso nel verde toscano",
      },
    ],
    locale: "it_IT",
    type: "website",
    siteName: "Le Case Magiche",
  },
  twitter: {
    card: "summary_large_image",
    title: "Le Case Magiche — Casale con Piscina in Toscana",
    description:
      "Due appartamenti indipendenti, piscina privata, 200 ulivi. Campiglia Marittima, Toscana.",
    images: ["/images/hero/hero-pool-panoramic.jpg"],
  },
  alternates: {
    canonical: "https://www.lecasemagiche.it",
    languages: {
      "it": "https://www.lecasemagiche.it",
      "en": "https://www.lecasemagiche.it/en",
      "de": "https://www.lecasemagiche.it/de",
    },
  },
  robots: { index: true, follow: true },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://www.lecasemagiche.it"
  ),
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "VacationRental",
  name: "Le Case Magiche",
  description:
    "Due appartamenti indipendenti in casale ristrutturato con piscina privata, " +
    "200 ulivi e giardino recintato 1000mq a Campiglia Marittima, Toscana.",
  url: "https://www.lecasemagiche.it",
  image: [
    "https://www.lecasemagiche.it/images/hero/hero-pool-panoramic.jpg",
    "https://www.lecasemagiche.it/images/pool/pool-loungers-geraniums.jpg",
    "https://www.lecasemagiche.it/images/exterior/ext-casale-full-facade.jpg",
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Campiglia Marittima",
    addressRegion: "Toscana",
    postalCode: "57021",
    addressCountry: "IT",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 43.050104,
    longitude: 10.624297,
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "10",
    bestRating: "10",
    ratingCount: "7",
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Piscina privata", value: true },
    { "@type": "LocationFeatureSpecification", name: "Wi-Fi gratuito", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parcheggio privato", value: true },
    { "@type": "LocationFeatureSpecification", name: "Animali ammessi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Barbecue", value: true },
    { "@type": "LocationFeatureSpecification", name: "Riscaldamento", value: true },
  ],
  numberOfBedrooms: 5,
  numberOfBathroomsTotal: 3,
  occupancy: {
    "@type": "QuantitativeValue",
    maxValue: 10,
  },
  petsAllowed: true,
  checkinTime: "15:30",
  checkoutTime: "10:00",
  containsPlace: [
    {
      "@type": "Accommodation",
      name: "Casa Magica 1",
      description: "Piano terra — 3 camere, 1 bagno privato, 1 bagno padronale, cucina a vista, salotto con camino, terrazza coperta",
      floorLevel: "0",
      numberOfBedrooms: 3,
      numberOfBathroomsTotal: 2,
      occupancy: { "@type": "QuantitativeValue", maxValue: 6 },
    },
    {
      "@type": "Accommodation",
      name: "Casa Magica 2",
      description: "Primo piano — 2 camere, 1 bagno, cucina, salotto con camino, ampia terrazza vista mare",
      floorLevel: "1",
      numberOfBedrooms: 2,
      numberOfBathroomsTotal: 1,
      occupancy: { "@type": "QuantitativeValue", maxValue: 4 },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${cormorant.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-body text-brown bg-cream antialiased">
        {children}
      </body>
    </html>
  );
}
