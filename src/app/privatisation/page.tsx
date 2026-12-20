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
    <div>
      {/* BANDE 1 — EN-TÊTE CHARBON */}
      <section className="border-b border-line-dark bg-ink text-[#f7f4ee]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Événements &amp; Location
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-white">
              Privatisation &amp; Contact
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#d3cbc0]">
              Le camion se déplace pour vos événements privés ou publics.
              Disponible les{" "}
              <strong className="text-white">samedis et dimanches</strong> sur
              réservation.
            </p>
            <ul className="mt-3 space-y-1 text-sm text-[#c7beb1]">
              <li>• Particuliers, entreprises et associations</li>
              <li>• Célébrations, soirées et repas festifs</li>
              <li>• Location de matériel pro et remorque frigorifique</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-bold text-ink transition-colors hover:bg-accent-hover tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.emailHref}
                className="inline-flex items-center gap-2 rounded-md border border-[#4a4239] bg-ink-soft px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent"
              >
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                Envoyer un e-mail
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line-dark bg-ink-soft">
              <Image
                src="/images/service-truck.jpg"
                alt="Service au comptoir d'O'Truck Comtois"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover object-top"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line-dark bg-ink-soft">
              <Image
                src="/images/traiteur-salades.jpg"
                alt="Préparations salades pour événementiel"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line-dark bg-ink-soft">
              <Image
                src="/images/desserts-traiteur.jpg"
                alt="Verrines desserts préparées pour événement"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-line-dark bg-ink-soft">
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

      {/* BANDE 2 — CRÈME : PRESTATIONS & LOCATION */}
      <section className="border-b border-line bg-cream">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-2">
          <article className="rounded-lg border border-line bg-card p-6">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-ink text-accent">
              <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
              Privatisation du food truck
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Appelez-nous ou écrivez-nous avec la date et le lieu pour voir
              nos disponibilités et la formule adaptée.
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-ink">
              {BUSINESS.services.map((service) => (
                <li key={service} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-ink" />
                  {service}
                </li>
              ))}
            </ul>
          </article>

          <article className="flex flex-col justify-between gap-5 rounded-lg border border-line bg-card p-6 sm:flex-row sm:items-center">
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-ink text-accent">
                <Truck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
                Matériel &amp; remorque frigorifique
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Location de matériel de cuisine professionnel et de remorque
                frigorifique pour particuliers, pros et associations.
              </p>
              <p className="mt-2 text-xs font-medium text-ink-muted">
                Tarifs et disponibilités sur demande.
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
        </div>
      </section>

      {/* BANDE 3 — SABLE : COORDONNÉES & PAIEMENTS */}
      <section id="contact" className="scroll-mt-24 bg-sand">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-12">
          <div className="rounded-lg border border-line bg-card p-6 md:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Contact direct &amp; siège social
            </h2>
            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
                    Téléphone
                  </dt>
                  <dd>
                    <a
                      href={BUSINESS.phoneHref}
                      className="text-base font-semibold text-ink hover:text-accent-ink tabular-nums"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted">
                    E-mail
                  </dt>
                  <dd>
                    <a
                      href={BUSINESS.emailHref}
                      className="text-base font-semibold text-ink hover:text-accent-ink"
                    >
                      {BUSINESS.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink"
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
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline underline-offset-4"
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
                className="inline-flex items-center gap-2 rounded-md border border-line bg-cream px-4 py-2 text-sm font-semibold text-ink hover:border-ink"
              >
                <Facebook
                  className="h-4 w-4 text-accent-ink"
                  aria-hidden="true"
                />
                Facebook
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-cream px-4 py-2 text-sm font-semibold text-ink hover:border-ink"
              >
                <Instagram
                  className="h-4 w-4 text-accent-ink"
                  aria-hidden="true"
                />
                Instagram
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-line bg-card p-6 md:col-span-5">
            <h2 className="flex items-center gap-2 font-display text-2xl font-semibold text-ink">
              <CreditCard
                className="h-5 w-5 text-accent-ink"
                aria-hidden="true"
              />
              Paiements acceptés
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-ink">
              {BUSINESS.paymentMethods.map((m) => (
                <li key={m} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-ink" />
                  {m}
                </li>
              ))}
            </ul>
            <p className="mt-4 rounded bg-sand px-3 py-2 text-xs text-ink-muted">
              {BUSINESS.paymentNote}
            </p>
            <p className="mt-4 text-xs text-ink-muted">
              {BUSINESS.legalForm} {BUSINESS.legalName} · SIREN {BUSINESS.siren}{" "}
              · SIRET {BUSINESS.siret}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
