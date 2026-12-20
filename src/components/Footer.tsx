import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/data/otruck";
import { BrandMark } from "@/components/BrandMark";

export function Footer() {
  return (
    <footer className="border-t border-line-dark bg-ink pb-24 text-[#e7e0d4] md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <BrandMark variant="dark" showSubtitle={false} />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#bdb4a5]">
              Burgers comtois cuisinés au camion depuis {BUSINESS.foundedYear}.
              Tournée midi et soir autour d&apos;Ornans, Besançon et Saules.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line-dark text-[#e7e0d4] transition-colors hover:border-accent hover:text-accent"
                aria-label="O'Truck Comtois sur Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line-dark text-[#e7e0d4] transition-colors hover:border-accent hover:text-accent"
                aria-label="O'Truck Comtois sur Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a091]">
              Navigation
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/" className="text-[#e7e0d4] hover:text-accent">
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  href="/tournee#emplacements"
                  className="text-[#e7e0d4] hover:text-accent"
                >
                  Tournée
                </Link>
              </li>
              <li>
                <Link href="/carte" className="text-[#e7e0d4] hover:text-accent">
                  Carte &amp; Producteurs
                </Link>
              </li>
              <li>
                <Link
                  href="/privatisation#contact"
                  className="text-[#e7e0d4] hover:text-accent"
                >
                  Privatisation &amp; Location
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#a9a091]">
              Contact &amp; Siège
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#e7e0d4]">
              <li>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-accent tabular-nums"
                >
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.emailHref}
                  className="inline-flex items-center gap-2 hover:text-accent"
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
                  className="inline-flex items-start gap-2 hover:text-accent"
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

        <div className="mt-10 flex flex-col gap-2 border-t border-line-dark pt-6 text-xs text-[#a9a091] sm:flex-row sm:items-center sm:justify-between">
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
