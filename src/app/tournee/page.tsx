import type { Metadata } from "next";
import {
  AlertCircle,
  Clock,
  ExternalLink,
  Facebook,
  MapPin,
  Phone,
} from "lucide-react";
import {
  BUSINESS,
  GOOGLE_HOURS_SUMMARY,
  TOURNEE_DAYS,
} from "@/data/otruck";

export const metadata: Metadata = {
  title: "Tournée hebdomadaire",
  description:
    "Retrouvez les emplacements et horaires d'O'Truck Comtois du mardi au vendredi : Ornans, Besançon, Grandfontaine, Fuans, L'Hôpital-du-Grosbois et Saules.",
  alternates: { canonical: "/tournee" },
};

export default function TourneePage() {
  return (
    <div>
      {/* BANDE 1 — EN-TÊTE CHARBON */}
      <section className="border-b border-line-dark bg-ink text-[#f7f4ee]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Où nous trouver
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-white">
            Tournée hebdomadaire
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#d3cbc0] tabular-nums">
            Plages générales (fiche officielle Eatbu) :{" "}
            <strong className="text-white">{BUSINESS.generalHours.lunch}</strong>{" "}
            le midi et{" "}
            <strong className="text-white">
              {BUSINESS.generalHours.dinner}
            </strong>{" "}
            le soir.
          </p>

          <div className="mt-6 flex items-start gap-3 rounded-lg border border-accent/50 bg-ink-soft p-4 text-sm text-[#e7e0d4]">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-accent"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <strong className="text-white">
                Tournée susceptible d&apos;évoluer :
              </strong>{" "}
              appelez le{" "}
              <a
                href={BUSINESS.phoneHref}
                className="font-semibold text-accent underline underline-offset-2 tabular-nums"
              >
                {BUSINESS.phoneDisplay}
              </a>{" "}
              ou vérifiez{" "}
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-accent underline underline-offset-2"
              >
                notre page Facebook
              </a>{" "}
              avant de vous déplacer (emplacements en alternance 1 semaine sur
              2).
            </p>
          </div>
        </div>
      </section>

      {/* BANDE 2 — CRÈME : EMPLACEMENTS */}
      <section
        id="emplacements"
        className="scroll-mt-24 border-b border-line bg-cream"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-5 md:grid-cols-2">
            {TOURNEE_DAYS.map((dayItem) => (
              <article
                key={dayItem.day}
                className="rounded-lg border border-line bg-card p-6"
              >
                <h2 className="font-display text-2xl font-semibold text-ink">
                  {dayItem.day}
                </h2>
                <div className="mt-4 divide-y divide-line">
                  {dayItem.slots.map((slot) => (
                    <div
                      key={`${dayItem.day}-${slot.period}`}
                      className="py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded bg-sand px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-ink tabular-nums">
                          <Clock className="h-3.5 w-3.5 text-accent-ink" />
                          {slot.period} · {slot.time}
                        </span>
                        {slot.note && (
                          <span className="rounded border border-accent-ink/40 px-2 py-0.5 text-xs font-semibold text-accent-ink">
                            {slot.note}
                          </span>
                        )}
                      </div>
                      <p className="mt-2.5 text-lg font-semibold text-ink">
                        {slot.city}
                      </p>
                      <p className="text-sm text-ink-muted">{slot.location}</p>
                      {slot.mapsUrl && (
                        <a
                          href={slot.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink hover:underline underline-offset-4"
                        >
                          <MapPin className="h-4 w-4" aria-hidden="true" />
                          Itinéraire Google Maps
                          <ExternalLink
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BANDE 3 — SABLE : HORAIRES GOOGLE & CONTACT RAPIDE */}
      <section className="bg-sand">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:px-6 md:grid-cols-12">
          <div className="rounded-lg border border-line bg-card p-6 md:col-span-7">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Horaires relevés sur Google
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              Lundi midi possible en entreprise privée ; week-end sur
              privatisation.
            </p>
            <dl className="mt-4 divide-y divide-line text-sm">
              {GOOGLE_HOURS_SUMMARY.map((item) => (
                <div
                  key={item.day}
                  className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <dt className="font-semibold text-ink">{item.day}</dt>
                  <dd className="text-ink-muted tabular-nums">{item.hours}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-line-dark bg-ink p-6 text-[#f7f4ee] md:col-span-5">
            <div>
              <h2 className="font-display text-2xl font-semibold text-white">
                Un doute sur le passage ?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#c7beb1]">
                Appelez directement le camion ou consultez la dernière
                publication Facebook.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-3 text-sm font-bold text-ink transition-colors hover:bg-accent-hover tabular-nums"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Appeler — {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#4a4239] bg-ink-soft px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-accent hover:text-accent"
              >
                <Facebook className="h-4 w-4" aria-hidden="true" />
                Voir sur Facebook
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
