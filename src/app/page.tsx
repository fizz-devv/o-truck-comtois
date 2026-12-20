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
      {/* BANDE 1 — HERO CHARBON */}
      <section className="border-b border-line-dark bg-ink text-[#f7f4ee]">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 md:items-center md:py-16">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Food truck · Doubs (25) · Depuis {BUSINESS.foundedYear}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl">
              Burgers comtois, faits minute au camion.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#d3cbc0]">
              Pain Pouret, viande 100 % comtoise, fromages d&apos;Étalans et des
              Suchaux, bière La Quiotte. En tournée du mardi au vendredi autour
              d&apos;Ornans, Besançon et Saules.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-bold text-ink transition-colors hover:bg-accent-hover tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Appeler — {BUSINESS.phoneDisplay}
              </a>
              <Link
                href="/tournee#emplacements"
                className="inline-flex items-center gap-2 rounded-md border border-[#4a4239] bg-ink-soft px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent"
              >
                <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                Voir la tournée
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#c7beb1]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-white tabular-nums">
                <Star
                  className="h-4 w-4 fill-accent text-accent"
                  aria-hidden="true"
                />
                {BUSINESS.googleRating.score}/{BUSINESS.googleRating.max} (
                {BUSINESS.googleRating.count} avis Google)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-accent" aria-hidden="true" />
                {BUSINESS.generalHours.days}
              </span>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-line-dark bg-ink-soft">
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
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line-dark bg-ink-soft">
                <Image
                  src="/images/burger-cheddar-lard.jpg"
                  alt="Burger artisanal pain boulanger, cheddar fondu et lard grillé"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line-dark bg-ink-soft">
                <Image
                  src="/images/truck-equipe.jpg"
                  alt="Gérant d'O'Truck Comtois au comptoir du camion"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover object-top brightness-95 contrast-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BANDE 2 — CRÈME : TOURNÉE */}
      <section
        id="emplacements"
        className="scroll-mt-24 border-b border-line bg-cream"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">
                Tournée hebdomadaire
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink">
                Où trouver le camion
              </h2>
            </div>
            <Link
              href="/tournee#emplacements"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline underline-offset-4"
            >
              Horaires &amp; Google Maps
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 divide-y divide-line rounded-lg border border-line bg-card">
            {TOURNEE_DAYS.map((d) => (
              <div
                key={d.day}
                className="grid gap-2 px-5 py-4 sm:grid-cols-12 sm:items-center"
              >
                <span className="font-display text-lg font-semibold text-ink sm:col-span-3">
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
        </div>
      </section>

      {/* BANDE 3 — SABLE : BURGERS & PRODUCTEURS */}
      <section className="border-b border-line bg-sand">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-ink">
                La carte
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink">
                Quatre burgers phares
              </h2>
            </div>
            <Link
              href="/carte"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline underline-offset-4"
            >
              Toute la carte &amp; producteurs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
                    <span className="shrink-0 text-sm font-bold text-accent-ink tabular-nums">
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

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-6 text-sm text-ink-muted">
            <span className="font-semibold text-ink">Producteurs locaux :</span>
            {PRODUCERS.map((p) => (
              <span key={p.name}>{p.name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* BANDE 4 — CHARBON : AVIS GOOGLE, PAIEMENTS & PRIVATISATION */}
      <section className="bg-ink-soft text-[#f7f4ee]">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-14 sm:px-6 md:grid-cols-12">
          <div className="rounded-lg border border-line-dark bg-ink p-6 md:col-span-4">
            <div className="flex items-center gap-2">
              <Star
                className="h-5 w-5 fill-accent text-accent"
                aria-hidden="true"
              />
              <span className="font-display text-3xl font-semibold text-white tabular-nums">
                {BUSINESS.googleRating.score} / {BUSINESS.googleRating.max}
              </span>
            </div>
            <p className="mt-2 text-sm text-[#c7beb1] tabular-nums">
              Note Google basée sur {BUSINESS.googleRating.count} avis publics.
            </p>
          </div>

          <div className="rounded-lg border border-line-dark bg-ink p-6 md:col-span-4">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              Paiements acceptés
            </h2>
            <ul className="mt-3 space-y-1 text-sm text-[#e5dfd3]">
              {BUSINESS.paymentMethods.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
            <p className="mt-2.5 text-xs text-[#a9a091]">
              {BUSINESS.paymentNote}
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-accent/50 bg-ink p-6 md:col-span-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white">
                Privatisation &amp; location
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#c7beb1]">
                Événements le week-end, remorque frigorifique et matériel de
                cuisine professionnel.
              </p>
            </div>
            <Link
              href="/privatisation#contact"
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-accent-hover"
            >
              Demander un devis
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
