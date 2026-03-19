import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { CookieConsentProvider } from "@/components/landing/cookie-consent-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const BASE_URL = "https://fia.app";

const metadata: Metadata = {
  title: "Fia — La contabilidad que se hace sola",
  description:
    "Sube tus facturas y la IA las procesa, categoriza y envía a tu gestoría. Para autónomos españoles. Sin papeleo, sin complicaciones.",
  keywords: [
    "contabilidad autónomo",
    "IA contabilidad",
    "facturas automáticas",
    "gestoría online",
    "software contable España",
    "facturación IA",
    "autónomo español",
  ],
  authors: [{ name: "Fia" }],
  creator: "Fia",
  publisher: "Fia",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      es: BASE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: BASE_URL,
    siteName: "Fia",
    title: "Fia — La contabilidad que se hace sola",
    description:
      "Sube tus facturas y la IA las procesa, categoriza y envía a tu gestoría. Para autónomos españoles.",
    images: [
      {
        url: `${BASE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Fia — Contabilidad con IA para autónomos españoles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@FiaAppES",
    creator: "@FiaAppES",
    title: "Fia — La contabilidad que se hace sola",
    description:
      "Sube tus facturas y la IA las procesa, categoriza y envía a tu gestoría. Para autónomos españoles.",
    images: [`${BASE_URL}/og-image.png`],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Fia",
      url: BASE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${BASE_URL}/favicon.svg`,
      },
      sameAs: [],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        availableLanguage: "Spanish",
      },
      description:
        "SaaS de contabilidad con IA para autónomos españoles. Automatiza facturas, categorización y comunicación con gestorías.",
    },
    {
      "@type": "WebApplication",
      "@id": `${BASE_URL}/#webapp`,
      name: "Fia",
      url: BASE_URL,
      description:
        "Aplicación web de contabilidad con IA que procesa facturas automáticamente para autónomos españoles.",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EUR",
        description: "Plan básico gratuito (10 facturas/mes)",
      },
      browserRequirements: "Requires a modern web browser.",
      softwareVersion: "1.0",
      provider: {
        "@id": `${BASE_URL}/#organization`,
      },
    },
    {
      "@type": "WebPage",
      "@id": `${BASE_URL}/#webpage`,
      url: BASE_URL,
      name: "Fia — La contabilidad que se hace sola",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#website`,
        name: "Fia",
        url: BASE_URL,
      },
      about: {
        "@type": "Thing",
        name: "Contabilidad con IA para autónomos",
      },
      description:
        "Sube tus facturas y la IA las procesa, categoriza y envía a tu gestoría. Para autónomos españoles.",
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      name: "Fia",
      url: BASE_URL,
      publisher: {
        "@id": `${BASE_URL}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="canonical" href={BASE_URL} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <CookieConsentProvider>{children}</CookieConsentProvider>
      </body>
    </html>
  );
}
