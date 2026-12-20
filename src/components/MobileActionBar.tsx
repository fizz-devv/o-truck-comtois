import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { BUSINESS } from "@/data/otruck";

export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-accent/40 bg-ink px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden"
      role="region"
      aria-label="Actions rapides"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        <a
          href={BUSINESS.phoneHref}
          className="flex flex-col items-center justify-center gap-0.5 rounded-md bg-accent px-2 py-2 text-xs font-bold text-ink transition-colors active:bg-accent-hover"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="truncate">Appeler</span>
        </a>

        <Link
          href="/tournee#emplacements"
          className="flex flex-col items-center justify-center gap-0.5 rounded-md border border-line-dark bg-ink-soft px-2 py-2 text-xs font-semibold text-[#f7f4ee] transition-colors active:border-accent"
        >
          <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span className="truncate">Y aller</span>
        </Link>

        <Link
          href="/privatisation#contact"
          className="flex flex-col items-center justify-center gap-0.5 rounded-md border border-line-dark bg-ink-soft px-2 py-2 text-xs font-semibold text-[#f7f4ee] transition-colors active:border-accent"
        >
          <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span className="truncate">Privatiser</span>
        </Link>
      </div>
    </div>
  );
}
