import type { Metadata } from "next";
import Image from "next/image";
import { Info, Leaf, Wheat } from "lucide-react";
import {
  BOISSONS,
  BURGERS,
  FORMULES,
  MENU_ENFANT,
  PETITE_FAIM,
  PRODUCERS,
  SUPPLEMENTS,
  TACOS,
} from "@/data/otruck";

export const metadata: Metadata = {
  title: "Carte & Producteurs locaux",
  description:
    "Découvrez la carte d'O'Truck Comtois : burgers régionaux franc-comtois (10 € à 15 €), option végétarienne, tacos de saison, menu enfant, boissons locales et producteurs partenaires.",
  alternates: { canonical: "/carte" },
};

export default function CartePage() {
  return (
    <div>
      {/* BANDE 1 — EN-TÊTE CHARBON */}
      <section className="border-b border-line-dark bg-ink text-[#f7f4ee]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Fait minute · Produits locaux
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-white">
              Carte &amp; Producteurs
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#d3cbc0]">
              Pain de boulanger, viande 100 % comtoise et fromages de nos
              fruitières du Doubs.
            </p>
            <div className="mt-5 inline-flex items-start gap-2 rounded-md border border-line-dark bg-ink-soft px-3.5 py-2.5 text-xs text-[#c7beb1]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                Tarifs issus de la carte officielle Eatbu — susceptibles de
                mise à jour.
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 md:col-span-5">
            <div className="relative aspect-square overflow-hidden rounded-lg border border-line-dark bg-ink-soft">
              <Image
                src="/images/burger-cheddar-lard.jpg"
                alt="Burger cheddar et lard grillé"
                fill
                sizes="(max-width: 768px) 33vw, 180px"
                className="object-cover object-center"
              />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-lg border border-line-dark bg-ink-soft">
              <Image
                src="/images/burger-italiano.jpg"
                alt="L'Italiano Burger à la mozzarella et roquette"
                fill
                sizes="(max-width: 768px) 33vw, 180px"
                className="object-cover object-center"
              />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-lg border border-line-dark bg-ink-soft">
              <Image
                src="/images/burger-pain-noir.jpg"
                alt="Burger artisanal au pain noir sésame"
                fill
                sizes="(max-width: 768px) 33vw, 180px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BANDE 2 — CRÈME : CARTE COMPLÈTE */}
      <section className="border-b border-line bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Burgers */}
            <div className="lg:col-span-7">
              <h2 className="font-display text-3xl font-semibold text-ink">
                Les Burgers
              </h2>
              <div className="mt-5 divide-y divide-line rounded-lg border border-line bg-card">
                {BURGERS.map((burger) => (
                  <div
                    key={burger.name}
                    className="flex items-start justify-between gap-4 px-5 py-4"
                  >
                    <div>
                      <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-ink">
                        {burger.name}
                        {burger.name.includes("Végétarien") && (
                          <Leaf
                            className="h-4 w-4 text-[#2f6b43]"
                            aria-hidden="true"
                          />
                        )}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                        {burger.description}
                      </p>
                    </div>
                    <span className="shrink-0 whitespace-nowrap pt-0.5 text-sm font-bold text-accent-ink tabular-nums">
                      {burger.price}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-line bg-sand p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    Formules Burger
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {FORMULES.map((f) => (
                      <li key={f.label}>
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-medium text-ink">
                            {f.label}
                          </span>
                          <span className="font-bold text-accent-ink tabular-nums">
                            {f.price}
                          </span>
                        </div>
                        {f.note && (
                          <p className="mt-0.5 text-xs text-ink-muted">
                            {f.note}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-line bg-sand p-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">
                    Suppléments Burger ou Tacos
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {SUPPLEMENTS.map((s) => (
                      <li
                        key={s.label}
                        className="flex items-baseline justify-between gap-2"
                      >
                        <span className="text-ink-muted">{s.label}</span>
                        <span className="shrink-0 font-semibold text-ink tabular-nums">
                          {s.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Colonne secondaire */}
            <div className="space-y-8 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl font-semibold text-ink">
                    Les Tacos
                  </h2>
                  <span className="rounded bg-sand px-2.5 py-1 text-xs font-semibold text-ink-muted">
                    Octobre à fin mai
                  </span>
                </div>
                <div className="mt-4 divide-y divide-line rounded-lg border border-line bg-card">
                  {TACOS.map((t) => (
                    <div
                      key={t.name}
                      className="flex items-start justify-between gap-4 px-5 py-3.5"
                    >
                      <div>
                        <h3 className="font-display text-base font-semibold text-ink">
                          {t.name}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
                          {t.description}
                        </p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-accent-ink tabular-nums">
                        {t.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-line-dark bg-ink p-5 text-[#f7f4ee]">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-display text-xl font-semibold text-white">
                    {MENU_ENFANT.name}
                  </h2>
                  <span className="text-base font-bold text-accent tabular-nums">
                    {MENU_ENFANT.price}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#c7beb1]">
                  {MENU_ENFANT.description}
                </p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Petite Faim &amp; Desserts
                </h2>
                <ul className="mt-3 divide-y divide-line rounded-lg border border-line bg-card px-5 py-1 text-sm">
                  {PETITE_FAIM.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <span className="text-ink">{item.label}</span>
                      <span className="shrink-0 font-semibold text-accent-ink tabular-nums">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Boissons
                </h2>
                <ul className="mt-3 divide-y divide-line rounded-lg border border-line bg-card px-5 py-1 text-sm">
                  {BOISSONS.map((item) => (
                    <li
                      key={item.label}
                      className="flex items-center justify-between gap-3 py-2.5"
                    >
                      <span className="text-ink">{item.label}</span>
                      <span className="shrink-0 font-semibold text-accent-ink tabular-nums">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BANDE 3 — SABLE : PRODUCTEURS LOCAUX */}
      <section className="bg-sand">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-8">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">
              <Wheat className="h-4 w-4" aria-hidden="true" />
              Circuits courts
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
              Nos producteurs partenaires
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {PRODUCERS.map((p) => (
                <div
                  key={p.name}
                  className="rounded-lg border border-line bg-card p-4"
                >
                  <p className="font-display text-base font-semibold text-ink">
                    {p.name}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">{p.role}</p>
                  <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-accent-ink">
                    {p.origin}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center md:col-span-4">
            <div className="relative aspect-[3/2] w-full max-w-xs overflow-hidden rounded-lg border border-line bg-white">
              <Image
                src="/images/logo-produit-regional.jpg"
                alt="Badge Produit Régional Franche-Comté"
                fill
                sizes="(max-width: 768px) 80vw, 300px"
                className="object-contain p-3"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
