import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { MobileActionBar } from "@/components/MobileActionBar";
import { BUSINESS, SITE_URL } from "@/data/otruck";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS.name} — Burgers régionaux franc-comtois | Besançon, Ornans & Saules`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    "Food truck artisanal dans le Doubs (25) depuis 2018 : burgers aux produits locaux (steak 100 % comtois, pain Pouret, fromages d'Étalans et des Suchaux). Tournée midi & soir et privatisation.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    siteName: BUSINESS.name,
    title: `${BUSINESS.name} — Burgers artisanaux franc-comtois`,
    description:
      "Tournée hebdomadaire à Ornans, Besançon, Grandfontaine, Fuans et Saules. Privatisation événements & location de matériel professionnel.",
    images: [
      {
        url: "/images/truck-hero.jpg",
        width: 2367,
        height: 1333,
        alt: "Food truck O'Truck Comtois dans le Doubs",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=Fraunces:opsz,wght@9..144,400..700&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col bg-cream text-ink antialiased">
        <JsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
