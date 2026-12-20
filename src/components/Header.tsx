"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { BUSINESS } from "@/data/otruck";
import { BrandMark } from "@/components/BrandMark";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/tournee", label: "Tournée" },
  { href: "/carte", label: "Carte" },
  { href: "/privatisation", label: "Privatisation" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line-dark bg-ink">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="transition-opacity hover:opacity-90"
          aria-label="O'Truck Comtois — Accueil"
        >
          <BrandMark variant="dark" />
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Navigation principale"
        >
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-ink-soft text-accent"
                    : "text-[#ded7ca] hover:bg-ink-soft hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={BUSINESS.phoneHref}
            className="ml-3 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-bold text-ink transition-colors hover:bg-accent-hover tabular-nums"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>{BUSINESS.phoneDisplay}</span>
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line-dark text-white md:hidden"
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          className="border-t border-line-dark bg-ink-soft px-4 py-4 md:hidden"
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
                    active ? "bg-ink text-accent" : "text-[#e5dfd3]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={BUSINESS.phoneHref}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-md bg-accent px-4 py-3 text-base font-bold text-ink tabular-nums"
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
