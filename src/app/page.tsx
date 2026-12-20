import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  CreditCard,
  MapPin,
  Phone,
  Star,
} from "lucide-react";
import {
  BURGERS,
  BUSINESS,
  PRODUCERS,
  TOURNEE_DAYS,
} from "@/data/otruck";

export default function HomePage() {
  const featuredBurgers = BURGERS.filter((b) => b.featured);

  return (
    <div>
      {/* BLOC 1 — HERO */}
      <section className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 md:items-center md:py-16">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Food truck artisanal · Depuis {BUSINESS.foundedYear}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl">
              Burgers régionaux franc-comtois, cuisinés sur place.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
              Viande 100 % comtoise, pain de la Boulangerie Pouret et fromages
              des Fruitières d&apos;Étalans et des Suchaux. En tournée midi et
              soir autour d&apos;Ornans, Besançon et Saules.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-accent-hover"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Appeler — {BUSINESS.phoneDisplay}
              </a>
              <Link
                href="/tournee"
                className="inline-flex items-center gap-2 rounded-md border border-ink px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-sand"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Voir la tournée
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                <Star
                  className="h-4 w-4 fill-accent text-accent"
                  aria-hidden="true"
                />
                {BUSINESS.googleRating.score}/{BUSINESS.googleRating.max} sur{" "}
                {BUSINESS.googleRating.count} avis Google
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                {BUSINESS.generalHours.days}
              </span>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line bg-sand">
              <Image
                src="/images/truck-hero.jpg"
                alt="Food truck O'Truck Comtois ouvert pour le service"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-sand">
                <Image
                  src="/images/burger-cheddar-lard.jpg"
                  alt="Burger artisanal pain boulanger, cheddar fondu et lard grillé"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-sand">
                <Image
                  src="/images/truck-equipe.jpg"
                  alt="Équipe O'Truck Comtois au camion en service de jour"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOC 2 — APERÇU BURGERS PHARES & PRODUCTEURS */}
      <section className="border-b border-line bg-sand/60">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                La carte
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink">
                Nos burgers emblématiques
              </h2>
            </div>
            <Link
              href="/carte"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              Toute la carte &amp; producteurs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featuredBurgers.map((burger) => (
              <article
                key={burger.name}
                className="flex flex-col justify-between rounded-lg border border-line bg-card p-5"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {burger.name}
                    </h3>
                    <span className="shrink-0 text-sm font-bold text-accent">
                      {burger.price}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {burger.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-ink-muted">
            <span className="font-semibold text-ink">Produits locaux :</span>
            {PRODUCERS.map((p) => (
              <span key={p.name}>{p.name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* BLOC 3 — APERÇU TOURNÉE, PREUVE SOCIALE & PAIEMENTS */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Tournée hebdomadaire
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink">
                Du mardi au vendredi dans le Doubs
              </h2>
              <div className="mt-6 divide-y divide-line rounded-lg border border-line bg-card">
                {TOURNEE_DAYS.map((d) => (
                  <div
                    key={d.day}
                    className="grid gap-2 px-4 py-3.5 sm:grid-cols-12 sm:items-center"
                  >
                    <span className="font-display text-base font-semibold text-ink sm:col-span-3">
                      {d.day}
                    </span>
                    <div className="space-y-1 text-sm text-ink-muted sm:col-span-9">
                      {d.slots.map((s) => (
                        <p key={`${d.day}-${s.period}`}>
                          <span className="font-semibold text-ink">
                            {s.period} :
                          </span>{" "}
                          {s.city} — {s.location}
                          {s.note ? ` (${s.note})` : ""}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/tournee"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
              >
                Horaires détaillés &amp; itinéraires Google Maps
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex flex-col gap-4 md:col-span-5">
              <div className="rounded-lg border border-line bg-card p-6">
                <div className="flex items-center gap-2 text-accent">
                  <Star className="h-5 w-5 fill-accent" aria-hidden="true" />
                  <span className="font-display text-2xl font-semibold text-ink">
                    {BUSINESS.googleRating.score} / {BUSINESS.googleRating.max}
                  </span>
                </div>
                <p className="mt-1 text-sm text-ink-muted">
                  Basé sur {BUSINESS.googleRating.count} avis Google publics.
                </p>
              </div>

              <div className="rounded-lg border border-line bg-card p-6">
                <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.1em] text-ink">
                  <CreditCard
                    className="h-4 w-4 text-accent"
                    aria-hidden="true"
                  />
                  Moyens de paiement
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
                  {BUSINESS.paymentMethods.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
                <p className="mt-3 text-xs text-ink-muted">
                  {BUSINESS.paymentNote}
                </p>
              </div>

              <Link
                href="/privatisation"
                className="flex items-center justify-between rounded-lg border border-ink bg-ink p-5 text-[#fcfaf5] transition-colors hover:bg-ink-deep"
              >
                <div>
                  <p className="font-display text-lg font-semibold">
                    Un événement à prévoir ?
                  </p>
                  <p className="mt-0.5 text-xs text-[#cfc6b5]">
                    Privatisation week-end &amp; location de matériel pro
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-accent" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
