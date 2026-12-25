"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Instagram,
  MessageCircle,
  Phone,
} from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import type { SiteContent } from "@/lib/store";
import { Button } from "@/components/ui/Button";
import { MapPreview } from "@/components/ui/MapPreview";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animation/ScrollReveal";

export function VisitUs({ content }: { content?: SiteContent }) {
  const [copied, setCopied] = useState(false);

  const phone = content?.phone ?? RESTAURANT.phone;
  const phoneDisplay = content?.phoneDisplay ?? RESTAURANT.phoneDisplay;
  const whatsapp = content?.whatsapp ?? RESTAURANT.whatsapp;
  const instagram = content?.instagram ?? RESTAURANT.social.instagram;
  const openingTime = content?.openingTime ?? RESTAURANT.hours.openingTime;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(RESTAURANT.address.full);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="visit-us"
      className="relative border-t border-charcoal/10 bg-rice py-20 text-charcoal sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <ScrollReveal variant="fade-up">
          <SectionHeading
            eyebrow="06 · Find Us Beside NH-16"
            titleLine1="YOUR TABLE"
            titleLine2="IS WAITING."
            theme="light"
          />
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Details & Actions */}
          <div className="flex flex-col justify-between space-y-8 lg:col-span-6">
            <ScrollReveal variant="fade-up" delay={0.1}>
              <div className="space-y-6 border-t border-charcoal/15 pt-6">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brick">
                    Address
                  </p>
                  <p className="mt-2 font-serif text-xl text-charcoal sm:text-2xl">
                    {RESTAURANT.address.line1},
                    <br />
                    {RESTAURANT.address.city}, {RESTAURANT.address.state}{" "}
                    {RESTAURANT.address.postalCode}
                  </p>

                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="mt-3 inline-flex items-center gap-2 border border-charcoal/25 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal/80 transition-colors hover:border-charcoal hover:text-charcoal"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-curry" />
                        <span>Address Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-6 border-t border-charcoal/15 pt-6 sm:grid-cols-2">
                  <div>
                    <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-brick">
                      <Clock className="h-3.5 w-3.5" />
                      <span>Hours</span>
                    </p>
                    <p className="mt-2 text-sm text-charcoal/85">
                      {openingTime ?? "[Confirm Opening Time]"} –{" "}
                      {RESTAURANT.hours.closingTime}
                    </p>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brick">
                      Average Price
                    </p>
                    <p className="mt-2 text-sm text-charcoal/85">
                      {RESTAURANT.priceRange}
                    </p>
                  </div>
                </div>

                <div className="border-t border-charcoal/15 pt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brick">
                    Services
                  </p>
                  <p className="mt-2 text-sm font-medium text-charcoal/85">
                    {RESTAURANT.services.join("  |  ")}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={0.15}>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Button
                  href={RESTAURANT.googleMapsUrl}
                  external
                  variant="primary"
                  size="lg"
                >
                  Get Directions
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>

                <a
                  href={`tel:+91${phone}`}
                  className="inline-flex items-center gap-2 border border-charcoal px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-charcoal hover:text-rice"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call {phoneDisplay}
                </a>

                <a
                  href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                    RESTAURANT.whatsappPrefill
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-curry bg-curry px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-rice transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>

                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Biryani Adda on Instagram"
                  className="inline-flex items-center gap-2 border border-charcoal/30 px-4 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:border-charcoal"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  Instagram
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Lightweight Map Preview */}
          <div className="lg:col-span-6">
            <ScrollReveal variant="clip-image" delay={0.1}>
              <MapPreview />
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
