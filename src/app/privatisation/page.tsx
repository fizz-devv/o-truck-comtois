import type { Metadata } from "next";
import Image from "next/image";
import {
  CreditCard,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import { BUSINESS } from "@/data/otruck";

export const metadata: Metadata = {
  title: "Privatisation & Contact",
  description:
    "Privatisez le food truck O'Truck Comtois pour vos événements privés, professionnels ou associatifs le week-end. Location de remorque frigorifique et matériel de cuisine pro.",
  alternates: { canonical: "/privatisation" },
};

export default function PrivatisationPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {/* BLOC 1 — EN-TÊTE & OFFRES */}
      <section className="border-b border-line pb-10">
        <div className="grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Événements &amp; Location
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink">
              Privatisation &amp; Contact
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              O&apos;Truck Comtois se déplace pour vos événements privés ou
              publics (célébrations, soirées, repas festifs pour particuliers,
              professionnels et associations), notamment les{" "}
              <strong className="text-ink">samedis et dimanches</strong> sur
              privatisation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-accent-hover"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.emailHref}
                className="inline-flex items-center gap-2 rounded-md border border-ink px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-sand"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Envoyer un e-mail
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-sand">
              <Image
                src="/images/service-truck.jpg"
                alt="Service au comptoir d'O'Truck Comtois"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-sand">
              <Image
                src="/images/traiteur-salades.jpg"
                alt="Préparations salades pour événementiel"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-sand">
              <Image
                src="/images/desserts-traiteur.jpg"
                alt="Verrines desserts préparées pour événement"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line bg-sand">
              <Image
                src="/images/panna-cotta.jpg"
                alt="Panna cotta aux fruits rouges pour événement"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* BLOC 2 — PRESTATIONS & LOCATION */}
      <section className="grid gap-6 py-10 md:grid-cols-2">
        <article className="rounded-lg border border-line bg-card p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-sand text-accent">
            <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
            Privatisation du food truck
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            Pour vos célébrations, soirées d&apos;entreprise, fêtes associatives
            ou repas festifs. Contactez-nous pour étudier la formule adaptée,
            les disponibilités et le secteur d&apos;intervention.
          </p>
          <ul className="mt-4 space-y-1.5 text-sm text-ink">
            {BUSINESS.services.map((service) => (
              <li key={service} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {service}
              </li>
            ))}
          </ul>
        </article>

        <article className="flex flex-col justify-between gap-5 rounded-lg border border-line bg-card p-6 sm:flex-row sm:items-center">
          <div>
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-sand text-accent">
              <Truck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
              Location de matériel &amp; remorque frigorifique
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Location de matériel de cuisine professionnel et de remorque
              frigorifique pour les particuliers, professionnels et
              associations. Tarifs et disponibilités sur demande.
            </p>
          </div>
          <div className="relative aspect-[3/4] w-full shrink-0 overflow-hidden rounded-lg border border-line bg-sand sm:w-36">
            <Image
              src="/images/remorque-frigo.jpg"
              alt="Remorque frigorifique disponible à la location"
              fill
              sizes="(max-width: 640px) 100vw, 144px"
              className="object-cover"
            />
          </div>
        </article>
      </section>

      {/* BLOC 3 — COORDONNÉES, SIÈGE & PAIEMENTS */}
      <section className="grid gap-6 border-t border-line pt-10 md:grid-cols-12">
        <div className="rounded-lg border border-line bg-sand p-6 md:col-span-7">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Coordonnées directes &amp; siège social
          </h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Phone
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
                  Téléphone
                </dt>
                <dd>
                  <a
                    href={BUSINESS.phoneHref}
                    className="text-base font-semibold text-ink hover:text-accent"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
                  E-mail
                </dt>
                <dd>
                  <a
                    href={BUSINESS.emailHref}
                    className="text-base font-semibold text-ink hover:text-accent"
                  >
                    {BUSINESS.email}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                aria-hidden="true"
              />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
                  Siège social
                </dt>
                <dd className="text-base font-semibold text-ink">
                  {BUSINESS.address.full}
                </dd>
                <a
                  href={BUSINESS.headquartersMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  Ouvrir dans Google Maps
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-card px-4 py-2 text-sm font-semibold text-ink hover:border-accent"
            >
              <Facebook className="h-4 w-4 text-accent" aria-hidden="true" />
              Facebook
            </a>
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-card px-4 py-2 text-sm font-semibold text-ink hover:border-accent"
            >
              <Instagram className="h-4 w-4 text-accent" aria-hidden="true" />
              Instagram
            </a>
          </div>
        </div>

        <div className="rounded-lg border border-line bg-card p-6 md:col-span-5">
          <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-ink">
            <CreditCard className="h-5 w-5 text-accent" aria-hidden="true" />
            Moyens de paiement
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-ink-muted">
            {BUSINESS.paymentMethods.map((m) => (
              <li key={m} className="flex items-center gap-2 text-ink">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {m}
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded bg-sand px-3 py-2 text-xs text-ink-muted">
            {BUSINESS.paymentNote}
          </p>
          <p className="mt-4 text-xs text-ink-muted">
            {BUSINESS.legalForm} {BUSINESS.legalName} · SIREN {BUSINESS.siren} ·
            SIRET {BUSINESS.siret}
          </p>
        </div>
      </section>
    </div>
  );
}
