"use client";

import Script from "next/script";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animation/ScrollReveal";

export function Reviews() {
  return (
    <section
      id="reviews"
      className="relative border-t border-charcoal/10 bg-rice py-20 text-charcoal sm:py-28"
    >
      <Script
        src="https://elfsightcdn.com/platform.js"
        strategy="lazyOnload"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col justify-between gap-4 border-b border-charcoal/15 pb-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Verified Google Reviews"
              titleLine1="WORDS FROM"
              titleLine2="THE TABLE."
              theme="light"
            />
            <p className="max-w-sm text-sm leading-relaxed text-charcoal/70">
              Real feedback straight from our guests on Google who stopped by
              Biryani Adda, Jaraka.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fade-up" delay={0.1}>
          <div className="mt-10 rounded-3xl border border-charcoal/10 bg-white/70 p-4 sm:p-6">
            {/* Elfsight Google Reviews | Biryani Adda */}
            <div
              className="elfsight-app-3adde1de-c00a-4266-9b79-f990c1bd22c8"
              data-elfsight-app-lazy
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
