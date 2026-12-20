import type { Metadata } from "next";
import { Bebas_Neue, Fredoka, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  weight: ["300", "700"],
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001"),
  title: "Mola Mola — Shaper Artisan à Penmarc'h | Planches sur mesure & Réparation La Torche",
  description:
    "Artisan-shaper à Penmarc'h, Patrick Meunier façonne vos planches de surf sur mesure et assure la réparation près de La Torche, Finistère. Devis gratuit.",
  keywords: [
    "shaper Penmarc'h",
    "réparation planche surf La Torche",
    "planche surf sur mesure Bretagne",
    "atelier shaping Finistère",
    "Mola Mola surf",
    "artisan shaper Finistère",
    "planche sur mesure Penmarc'h",
    "réparation surf Plomeur",
    "shaper Bretagne",
    "surf La Torche Finistère",
  ],
  openGraph: {
    title: "Mola Mola — Shaper Artisan à Penmarc'h",
    description:
      "Planches de surf sur mesure et réparation, façonnées à la main près de La Torche, Finistère.",
    siteName: "Mola Mola",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/hero/hero-wave-patrick.jpg",
        alt: "Patrick Meunier, artisan-shaper Mola Mola à Penmarc'h, Finistère",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Mola Mola",
  description:
    "Artisan-shaper façonnant des planches de surf sur mesure et assurant la réparation de planches toutes marques, à Plomeur près de La Torche et Penmarc'h, Finistère.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "48 Trémillec",
    addressLocality: "Plomeur",
    postalCode: "29120",
    addressCountry: "FR",
  },
  telephone: "+33678942206",
  email: "molasurf@free.fr",
  geo: {
    "@type": "GeoCoordinates",
    latitude: 47.834278,
    longitude: -4.293506,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${bebasNeue.variable} ${fredoka.variable} ${manrope.variable}`}>
      <head>
        <Script id="gtm-init" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TSSC6XRL');`}
        </Script>
      </head>
      <body className="bg-sable text-anthracite font-sans antialiased">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TSSC6XRL"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Grain texture — fixed overlay, 4% opacity, imperceptible but adds paper depth */}
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 9999,
            opacity: 0.04,
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23g)'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '200px 200px',
          }}
        />
        {children}
      </body>
    </html>
  );
}
