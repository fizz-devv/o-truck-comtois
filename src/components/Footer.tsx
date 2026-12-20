import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/data/otruck";

export function Footer() {
  return (
    <footer className="border-t border-ink-deep bg-ink-deep text-[#ebe4d7]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-semibold text-[#fcfaf5]">
              O&apos;Truck Comtois
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#cfc6b5]">
              Burgers artisanaux aux produits régionaux franc-comtois depuis{" "}
              {BUSINESS.foundedYear}. En tournée autour de Besançon, Ornans et
              Saules.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#34463b] text-[#ebe4d7] transition-colors hover:border-accent hover:text-white"
                aria-label="O'Truck Comtois sur Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#34463b] text-[#ebe4d7] transition-colors hover:border-accent hover:text-white"
                aria-label="O'Truck Comtois sur Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9af9d]">
              Navigation
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="text-[#ebe4d7] hover:text-white">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/tournee" className="text-[#ebe4d7] hover:text-white">
                  Tournée hebdomadaire
                </Link>
              </li>
              <li>
                <Link href="/carte" className="text-[#ebe4d7] hover:text-white">
                  Carte &amp; Producteurs
                </Link>
              </li>
              <li>
                <Link
                  href="/privatisation"
                  className="text-[#ebe4d7] hover:text-white"
                >
                  Privatisation &amp; Location
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#b9af9d]">
              Contact &amp; Siège
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#ebe4d7]">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailHref}
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                  {BUSINESS.email}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.headquartersMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 hover:text-white"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{BUSINESS.address.full}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#2c3c32] pt-6 text-xs text-[#b9af9d] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS.legalForm}{" "}
            {BUSINESS.legalName} — SIREN {BUSINESS.siren} ({BUSINESS.rcs})
          </p>
          <p>Gérants : {BUSINESS.founders}</p>
        </div>
      </div>
    </footer>
  );
}
