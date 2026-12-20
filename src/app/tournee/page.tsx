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
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      {/* BLOC 1 — EN-TÊTE & AVERTISSEMENT */}
      <section className="border-b border-line pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
          Où nous trouver
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-ink">
          Tournée hebdomadaire
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
          Plages générales affichées sur la fiche officielle Eatbu :{" "}
          <strong className="text-ink">{BUSINESS.generalHours.lunch}</strong> le
          midi et{" "}
          <strong className="text-ink">{BUSINESS.generalHours.dinner}</strong>{" "}
          le soir.
        </p>

        <div className="mt-6 flex items-start gap-3 rounded-lg border border-accent/40 bg-sand p-4 text-sm text-ink">
          <AlertCircle
            className="mt-0.5 h-5 w-5 shrink-0 text-accent"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            <strong>Tournée susceptible d&apos;évoluer :</strong> appelez le{" "}
            <a
              href={BUSINESS.phoneHref}
              className="font-semibold text-accent underline underline-offset-2"
            >
              {BUSINESS.phoneDisplay}
            </a>{" "}
            ou consultez{" "}
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline underline-offset-2"
            >
              notre page Facebook
            </a>{" "}
            pour confirmation avant de vous déplacer (notamment pour les
            emplacements en alternance 1 semaine sur 2).
          </p>
        </div>
      </section>

      {/* BLOC 2 — GRILLE DE LA TOURNÉE */}
      <section className="py-10">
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
                      <span className="inline-flex items-center gap-1.5 rounded bg-sand px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-ink">
                        <Clock className="h-3.5 w-3.5 text-accent" />
                        {slot.period} · {slot.time}
                      </span>
                      {slot.note && (
                        <span className="rounded border border-accent/40 px-2 py-0.5 text-xs font-medium text-accent">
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
                        className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
                      >
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                        Itinéraire Google Maps
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BLOC 3 — HORAIRES COMPLÉMENTAIRES & ACTIONS */}
      <section className="grid gap-6 border-t border-line pt-10 md:grid-cols-12">
        <div className="rounded-lg border border-line bg-card p-6 md:col-span-7">
          <h2 className="font-display text-2xl font-semibold text-ink">
            Repères horaires (fiche Google)
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            Horaires indicatifs relevés sur Google ; les lundis midi peuvent
            être réservés en entreprise privée et les week-ends sur
            privatisation.
          </p>
          <dl className="mt-4 divide-y divide-line text-sm">
            {GOOGLE_HOURS_SUMMARY.map((item) => (
              <div
                key={item.day}
                className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <dt className="font-semibold text-ink">{item.day}</dt>
                <dd className="text-ink-muted">{item.hours}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-line bg-sand p-6 md:col-span-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              Une question sur un emplacement ?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Pour vérifier notre présence du jour ou commander sur place,
              contactez-nous directement par téléphone ou sur Facebook.
            </p>
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-3 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-accent-hover"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Appeler — {BUSINESS.phoneDisplay}
            </a>
            <a
              href={BUSINESS.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ink bg-card px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-cream"
            >
              <Facebook className="h-4 w-4" aria-hidden="true" />
              Suivre sur Facebook
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
