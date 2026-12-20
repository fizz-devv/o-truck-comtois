"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "@/data/otruck";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/tournee", label: "Tournée" },
  { href: "/carte", label: "Carte & Producteurs" },
  { href: "/privatisation", label: "Privatisation" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/95">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 text-ink transition-opacity hover:opacity-85"
          aria-label="O'Truck Comtois — Accueil"
        >
          <Image
            src="/images/logo-otc.png"
            alt="Logo O'Truck Comtois"
            width={72}
            height={40}
            className="h-9 w-auto rounded bg-ink-deep p-1 object-contain"
            priority
          />
          <div className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-tight text-ink">
              O&apos;Truck Comtois
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted">
              Food truck · Doubs (25)
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-sand text-ink"
                    : "text-ink-muted hover:bg-sand/60 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={BUSINESS.phoneHref}
            className="ml-3 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-semibold text-[#fffaf3] transition-colors hover:bg-accent-hover"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-ink md:hidden"
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-line bg-card px-4 py-4 md:hidden"
          aria-label="Navigation mobile"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-md px-3 py-2.5 text-base font-medium ${
                    active ? "bg-sand text-ink" : "text-ink-muted"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={BUSINESS.phoneHref}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-3 text-base font-semibold text-[#fffaf3]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Appeler — {BUSINESS.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
