export const SITE_URL = "https://o-truck-comtois.vercel.app";

export const BUSINESS = {
  name: "O'Truck Comtois",
  shortName: "OTC",
  legalName: "O'TRUCK COMTOIS",
  legalForm: "SARL",
  siren: "842 828 444",
  siret: "842 828 444 00021",
  rcs: "842 828 444 RCS Besançon",
  naf: "56.10C — Restauration de type rapide",
  foundedYear: "2018",
  founders: "Julien Angot & Manon Dromard",
  phoneDisplay: "07 71 45 48 46",
  phoneHref: "tel:+33771454846",
  email: "otruckcomtois@gmail.com",
  emailHref: "mailto:otruckcomtois@gmail.com",
  address: {
    street: "3 Rue des Vergers Galons",
    postalCode: "25580",
    city: "Saules",
    full: "3 Rue des Vergers Galons, 25580 Saules",
    lat: 47.121851,
    lng: 6.19557,
  },
  headquartersMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=3+Rue+des+Vergers+Galons+25580+Saules",
  facebookUrl: "https://www.facebook.com/otruckcomtois",
  instagramUrl: "https://www.instagram.com/otruckcomtois",
  googleRating: {
    score: "4,8",
    max: "5",
    count: 35,
  },
  generalHours: {
    lunch: "11h30 – 13h30",
    dinner: "18h15 – 20h45",
    days: "Mardi au vendredi",
  },
  paymentMethods: [
    "Carte bancaire (VISA, MasterCard, Maestro)",
    "Paiement sans contact",
    "Apple Pay",
    "Espèces",
    "Chèque",
  ],
  paymentNote: "Ticket Restaurant : acceptation à confirmer sur place.",
  services: [
    "À emporter",
    "Parking en libre-service",
    "Accessible PMR",
    "Privatisation d'événements",
  ],
};

export interface TourneeSlot {
  period: "Midi" | "Soir";
  time: string;
  city: string;
  location: string;
  note?: string;
  mapsUrl?: string;
}

export interface TourneeDay {
  day: string;
  slots: TourneeSlot[];
}

export const TOURNEE_DAYS: TourneeDay[] = [
  {
    day: "Mardi",
    slots: [
      {
        period: "Midi",
        time: "11h30 – 13h30",
        city: "Ornans",
        location: "Parking U Express",
        note: "1 semaine sur 2",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=U+Express+Ornans+25290",
      },
      {
        period: "Soir",
        time: "18h15 – 20h45",
        city: "Ornans",
        location: "Route de Saules",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Route+de+Saules+25290+Ornans",
      },
    ],
  },
  {
    day: "Mercredi",
    slots: [
      {
        period: "Midi",
        time: "11h30 – 13h30",
        city: "Besançon",
        location: "6 Boulevard Diderot",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=6+Boulevard+Diderot+25000+Besancon",
      },
      {
        period: "Soir",
        time: "18h15 – 20h45",
        city: "Grandfontaine",
        location: "Grandfontaine (25320)",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Grandfontaine+25320+France",
      },
    ],
  },
  {
    day: "Jeudi",
    slots: [
      {
        period: "Midi",
        time: "11h30 – 13h30",
        city: "Besançon",
        location: "12 Rue Jacquard, Parking André Brajon",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=12+Rue+Jacquard+25000+Besancon",
      },
      {
        period: "Soir",
        time: "18h15 – 20h45",
        city: "Fuans",
        location: "T.P.A Dodane",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Fuans+25390+France",
      },
    ],
  },
  {
    day: "Vendredi",
    slots: [
      {
        period: "Midi",
        time: "11h30 – 13h30",
        city: "Besançon Châteaufarine",
        location: "Parking BUT (Rue de Dole)",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=BUT+Chateaufarine+Besancon",
      },
      {
        period: "Soir",
        time: "18h15 – 20h45",
        city: "L'Hôpital-du-Grosbois / Saules",
        location: "En alternance",
        note: "1 semaine sur 2",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=L+Hopital+du+Grosbois+25620",
      },
    ],
  },
];

export const GOOGLE_HOURS_SUMMARY = [
  { day: "Lundi", hours: "Entreprise privée (midi)" },
  { day: "Mardi", hours: "11h00–13h00 · 18h00–20h30" },
  { day: "Mercredi", hours: "11h00–13h00 · 18h00–20h00" },
  { day: "Jeudi", hours: "11h30–13h00 · 18h00–20h00" },
  { day: "Vendredi", hours: "11h30–13h15 · 18h30–20h30" },
  { day: "Samedi & Dimanche", hours: "Sur privatisation" },
];

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  featured?: boolean;
}

export const BURGERS: MenuItem[] = [
  {
    name: "L'OTC",
    description:
      "Pain de notre boulanger, steak haché façon bouchère, lard, cheddar, crudités, oignons rouges, sauce maison",
    price: "10,00 €",
  },
  {
    name: "Le Fromager",
    description:
      "Pain de notre boulanger, steak haché façon bouchère, raclette, morbier, oignons confits au vin du Jura, champignons frais, crudités",
    price: "11,00 €",
    featured: true,
  },
  {
    name: "Le Comtois",
    description:
      "Pain de notre boulanger, steak haché façon bouchère, saucisse de Morteau, cancoillotte, crudités, oignons",
    price: "11,00 €",
    featured: true,
  },
  {
    name: "Le Volailler Pané",
    description:
      "Pain de notre boulanger, aiguillettes de poulet pané, lard, cheddar, crudités, oignons frits, sauce tartare maison",
    price: "11,00 €",
  },
  {
    name: "L'Italiano Burger",
    description:
      "Pain de notre boulanger, steak haché façon bouchère, mozzarella, jambon cru, crudités, oignons rouges, sauce maison",
    price: "11,00 €",
  },
  {
    name: "Le Raclette",
    description:
      "Pain de notre boulanger, steak haché façon bouchère, raclette, jambon cru, crudités, oignons rouges, mayonnaise",
    price: "12,00 €",
  },
  {
    name: "Le Chèvre Miel",
    description:
      "Pain de notre boulanger, steak haché façon bouchère, chèvre, miel, lard, crudités, oignons rouges",
    price: "12,00 €",
  },
  {
    name: "Le Classic",
    description:
      "Pain de notre boulanger, steak haché façon bouchère, triple cheddar, double lard, cornichons, oignons rouges, crudités, sauce ketchup moutarde",
    price: "13,00 €",
  },
  {
    name: "Le Tarti Burger",
    description:
      "Pain de notre boulanger, steak haché façon bouchère, confit oignons et lardons déglacés au vin blanc, galette de rösti, reblochon, crudités",
    price: "13,50 €",
    featured: true,
  },
  {
    name: "Le Big Comtois",
    description:
      "Pain de notre boulanger, double steak haché façon bouchère, morbier, rösti, saucisse de Morteau, cancoillotte, crudités, oignon",
    price: "15,00 €",
    featured: true,
  },
  {
    name: "Option Végétarien",
    description:
      "Base burger au choix, steak haché remplacé par une galette de rösti 100 g ou un steak végétarien",
    price: "Selon base",
  },
];

export const FORMULES = [
  { label: "Supplément Frites fraîches", price: "+ 2,50 €" },
  {
    label: "Supplément Boisson*",
    price: "+ 1,50 €",
    note: "*hors boissons alcoolisées, Red Bull et limonade",
  },
];

export const SUPPLEMENTS = [
  { label: "Steak haché façon bouchère (FR)", price: "4,00 €" },
  { label: "Fromage du fromager au choix", price: "1,50 €" },
  { label: "Champignons de Paris", price: "1,50 €" },
  { label: "Rösti 100 grammes", price: "2,50 €" },
  { label: "Cancoillotte oignons frits", price: "1,50 €" },
];

export const TACOS: MenuItem[] = [
  {
    name: "Tacos Comtois",
    description:
      "Galette, saucisse de Morteau, morbier, crudités, frites, sauce fromagère maison",
    price: "10,00 €",
  },
  {
    name: "Chicken Tacos",
    description:
      "Galette, nuggets de poulet, cheddar, crudités, frites, sauce fromagère maison",
    price: "9,00 €",
  },
  {
    name: "Bœuf Tacos",
    description:
      "Galette, steak haché de bœuf, cheddar, crudités, frites, sauce fromagère maison",
    price: "10,00 €",
  },
];

export const MENU_ENFANT = {
  name: "Menu Enfant",
  description: "P'tiot Burger ou 6 nuggets de poulet + frites + boisson",
  price: "8,00 €",
};

export const PETITE_FAIM = [
  { label: "P'tiot Burger", price: "4,50 €" },
  { label: "P'tiot Comtois", price: "5,00 €" },
  { label: "Chunk nuggets ×6", price: "6,00 €" },
  { label: "Oignons rings ×10", price: "4,00 €" },
  { label: "Sticks mozza ×5", price: "4,50 €" },
  { label: "Grande frites fraîches", price: "4,00 €" },
  { label: "Muffin", price: "3,50 €" },
  { label: "Maxi cookie", price: "3,00 €" },
];

export const BOISSONS = [
  { label: "Soda au choix 33 cl", price: "2,00 €" },
  { label: "Limonade Rième", price: "2,50 €" },
  { label: "Red Bull 25 cl", price: "3,50 €" },
  { label: "Bière Grimbergen 25 cl (6,7°)", price: "2,50 €" },
  { label: "Desperados 33 cl (5,9°)", price: "3,50 €" },
  { label: "Bière artisanale 33 cl — La Quiotte d'Étalans", price: "5,00 €" },
];

export const PRODUCERS = [
  {
    name: "Viande 100 % Comtoise",
    role: "Steak haché façon bouchère (FR)",
    origin: "Franche-Comté",
  },
  {
    name: "Boulangerie Pouret",
    role: "Pains à burger artisanaux",
    origin: "Étalans (25)",
  },
  {
    name: "Fruitière d'Étalans & des Suchaux",
    role: "Fromages régionaux (morbier, raclette, cancoillotte)",
    origin: "Doubs (25)",
  },
  {
    name: "Brasserie La Quiotte",
    role: "Bière artisanale 33 cl",
    origin: "Étalans (25)",
  },
  {
    name: "Maison Rième",
    role: "Limonade mortuacienne artisanale",
    origin: "Morteau (25)",
  },
];
