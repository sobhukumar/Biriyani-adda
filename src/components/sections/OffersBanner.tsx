"use client";

import { useState } from "react";
import { ArrowRight, Flame, Sparkles, X } from "lucide-react";
import type { OfferItem } from "@/lib/store";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { cn } from "@/lib/utils";

export function OffersBanner({ offers }: { offers: OfferItem[] }) {
  const activeOffers = offers.filter((o) => o.active);
  const [selectedOffer, setSelectedOffer] = useState<OfferItem | null>(null);

  if (activeOffers.length === 0) {
    return null;
  }

  return (
    <section
      id="offers"
      aria-label="Live Restaurant Offers"
      className="relative overflow-hidden border-y border-charcoal/20 bg-saffron py-12 text-charcoal sm:py-16"
    >
      {/* Subtle diagonal editorial grain */}
      <div className="grain-overlay absolute inset-0" aria-hidden="true" />

      {/* Giant faint background word */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-8 flex justify-center overflow-hidden opacity-[0.07]"
      >
        <span className="font-serif text-[clamp(5rem,18vw,14rem)] leading-none tracking-tight whitespace-nowrap text-charcoal">
          OFFERS · DEALS · DUM
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-charcoal pb-5 md:flex-row md:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-charcoal px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-saffron">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-saffron" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-saffron" />
                </span>
                <span>Live Right Now</span>
              </div>
              <h2 className="font-serif text-3xl leading-none tracking-tight text-charcoal sm:text-5xl">
                HOT DROPS &amp; <span className="text-brick">OFFERS.</span>
              </h2>
            </div>

            <p className="max-w-xs text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/80">
              Tap any offer card to view details &amp; claim at our NH-16
              Jaraka counter.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="stagger-children" delay={0.1}>
          <div
            className={cn(
              "mt-8 grid grid-cols-1 gap-5",
              activeOffers.length === 1
                ? "max-w-3xl"
                : activeOffers.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 lg:grid-cols-3"
            )}
          >
            {activeOffers.map((offer, idx) => (
              <button
                key={offer.id}
                type="button"
                data-stagger
                onClick={() => setSelectedOffer(offer)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl bg-charcoal p-6 text-left text-rice transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[8px_8px_0px_#9E2F1F] sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brick px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-rice">
                    <Flame className="h-3 w-3 text-saffron" />
                    {offer.badge}
                  </span>
                  <span className="font-serif text-2xl text-saffron/40">
                    0{idx + 1}
                  </span>
                </div>

                <div className="mt-5">
                  <h3 className="font-serif text-2xl leading-tight text-rice transition-colors group-hover:text-saffron sm:text-3xl">
                    {offer.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-rice/80">
                    {offer.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-rice/15 pt-4 text-[11px] font-bold uppercase tracking-[0.2em] text-saffron">
                  <span>{offer.validUntil || "Limited Time"}</span>
                  <span className="inline-flex items-center gap-1.5 transition-transform duration-300 group-hover:translate-x-1">
                    Grab Deal
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </ScrollReveal>
      </div>

      {/* Offer Spotlight Modal */}
      {selectedOffer && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedOffer.title}
          onClick={() => setSelectedOffer(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl border-2 border-saffron bg-charcoal p-7 text-rice shadow-[10px_10px_0px_#E9A23B] sm:p-9"
          >
            <button
              type="button"
              onClick={() => setSelectedOffer(null)}
              aria-label="Close offer details"
              className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-rice/20 text-rice hover:border-saffron hover:text-saffron"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-saffron px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal">
              <Sparkles className="h-3 w-3" />
              {selectedOffer.badge}
            </span>

            <h3 className="mt-4 font-serif text-3xl leading-tight text-rice sm:text-4xl">
              {selectedOffer.title}
            </h3>

            <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-rice/85">
              {selectedOffer.description}
            </p>

            {selectedOffer.validUntil && (
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-saffron">
                Valid: {selectedOffer.validUntil}
              </p>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#menu"
                onClick={() => setSelectedOffer(null)}
                className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-charcoal transition-transform hover:scale-[1.03]"
              >
                Explore Menu
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#visit-us"
                onClick={() => setSelectedOffer(null)}
                className="inline-flex items-center gap-2 rounded-full border border-rice/30 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-rice transition-colors hover:border-saffron hover:text-saffron"
              >
                Visit Counter
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
