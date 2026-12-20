import { BUSINESS, SITE_URL } from "@/data/otruck";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    name: BUSINESS.name,
    alternateName: BUSINESS.shortName,
    url: SITE_URL,
    image: `${SITE_URL}/images/truck-hero.jpg`,
    logo: `${SITE_URL}/images/logo-otc.png`,
    telephone: "+33771454846",
    email: BUSINESS.email,
    servesCuisine: ["Burgers", "Cuisine franc-comtoise", "Tacos", "Food truck"],
    priceRange: "€",
    foundingDate: "2018-10-01",
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      postalCode: BUSINESS.address.postalCode,
      addressLocality: BUSINESS.address.city,
      addressCountry: "FR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS.address.lat,
      longitude: BUSINESS.address.lng,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      bestRating: "5",
      ratingCount: BUSINESS.googleRating.count,
    },
    areaServed: [
      { "@type": "City", name: "Saules" },
      { "@type": "City", name: "Ornans" },
      { "@type": "City", name: "Besançon" },
      { "@type": "City", name: "Grandfontaine" },
      { "@type": "City", name: "Fuans" },
      { "@type": "City", name: "L'Hôpital-du-Grosbois" },
    ],
    paymentAccepted: "Cash, Check, Credit Card, Contactless, Apple Pay",
    sameAs: [BUSINESS.facebookUrl, BUSINESS.instagramUrl],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
