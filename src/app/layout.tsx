import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { BUSINESS, SITE_URL } from "@/data/otruck";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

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
    <html lang="fr" className={`${dmSans.variable} ${fraunces.variable}`}>
      <body className="flex min-h-screen flex-col bg-cream text-ink antialiased">
        <JsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
