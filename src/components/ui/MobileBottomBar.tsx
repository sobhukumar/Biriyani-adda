"use client";

import Link from "next/link";
import { UtensilsCrossed, Phone, Navigation } from "lucide-react";
import { RESTAURANT, getTelUrl } from "@/data/restaurant";

export function MobileBottomBar() {
  return (
    <nav
      aria-label="Quick Mobile Actions"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-rice/15 bg-charcoal/95 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <div className="grid grid-cols-3 divide-x divide-rice/10">
        <Link
          href="#menu"
          className="flex min-h-[54px] flex-col items-center justify-center gap-1 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-rice transition-colors active:bg-rice/5 hover:text-saffron"
        >
          <UtensilsCrossed className="h-4 w-4 text-saffron" />
          <span>Menu</span>
        </Link>

        <a
          href={getTelUrl()}
          className="flex min-h-[54px] flex-col items-center justify-center gap-1 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-rice transition-colors active:bg-rice/5 hover:text-saffron"
        >
          <Phone className="h-4 w-4 text-saffron" />
          <span>Call</span>
        </a>

        <a
          href={RESTAURANT.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[54px] flex-col items-center justify-center gap-1 bg-saffron py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors active:opacity-90"
        >
          <Navigation className="h-4 w-4" />
          <span>Directions</span>
        </a>
      </div>
    </nav>
  );
}
