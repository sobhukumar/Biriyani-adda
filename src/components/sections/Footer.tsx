import Link from "next/link";
import { ArrowUpRight, Instagram, MapPin, Phone } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import type { SiteContent } from "@/lib/store";
import { ScrollReveal } from "@/components/animation/ScrollReveal";

export function Footer({ content }: { content?: SiteContent }) {
  const year = new Date().getFullYear();
  const phone = content?.phone ?? RESTAURANT.phone;
  const phoneDisplay = content?.phoneDisplay ?? RESTAURANT.phoneDisplay;
  const whatsapp = content?.whatsapp ?? RESTAURANT.whatsapp;
  const instagram = content?.instagram ?? RESTAURANT.social.instagram;
  const openingTime = content?.openingTime ?? RESTAURANT.hours.openingTime;
  const fssai = content?.fssai ?? RESTAURANT.fssai;

  return (
    <footer className="border-t border-rice/15 bg-charcoal pt-16 pb-28 text-rice md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Oversized Editorial Brand Typography */}
        <ScrollReveal variant="fade-up">
          <div className="border-b border-rice/15 pb-12">
            <p className="eyebrow-label mb-4 text-saffron">
              Made With Patience · Served With Heart
            </p>
            <h2 className="font-serif text-[clamp(3.25rem,13vw,11rem)] leading-[0.88] tracking-tight text-rice">
              BIRYANI
              <span className="block text-saffron">ADDA.</span>
            </h2>
          </div>
        </ScrollReveal>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-10 border-b border-rice/15 py-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron">
              Location
            </p>
            <p className="mt-3 leading-relaxed text-rice/80">
              {RESTAURANT.address.line1},
              <br />
              {RESTAURANT.address.city}, {RESTAURANT.address.state}{" "}
              {RESTAURANT.address.postalCode}
            </p>
            <a
              href={RESTAURANT.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-saffron hover:text-rice"
            >
              <MapPin className="h-3.5 w-3.5" />
              Directions
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron">
              Contact
            </p>
            <ul className="mt-3 space-y-2.5 text-rice/80">
              <li>
                <a
                  href={`tel:+91${phone}`}
                  className="inline-flex items-center gap-2 hover:text-saffron"
                >
                  <Phone className="h-3.5 w-3.5 text-saffron" />
                  {phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                    RESTAURANT.whatsappPrefill
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-saffron"
                >
                  WhatsApp Enquiry
                </a>
              </li>
              <li>
                <a
                  href={instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-saffron"
                >
                  <Instagram className="h-3.5 w-3.5 text-saffron" />
                  @biryaniadda_2026
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron">
              Hours &amp; Compliance
            </p>
            <p className="mt-3 text-rice/80">
              Hours: {openingTime ?? "[Confirm Opening Time]"} –{" "}
              {RESTAURANT.hours.closingTime}
            </p>
            <p className="mt-2 text-xs text-rice/60">
              FSSAI: {fssai ?? "[Pending Owner Confirmation]"}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron">
              Explore
            </p>
            <ul className="mt-3 space-y-2 text-rice/80">
              <li>
                <Link href="/#home" className="hover:text-saffron">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-saffron">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#our-story" className="hover:text-saffron">
                  The Dum Story
                </Link>
              </li>
              <li>
                <Link href="/#menu" className="hover:text-saffron">
                  Complete Menu
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-rice/55 hover:text-saffron">
                  Owner Admin
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-rice/55 sm:flex-row sm:items-center">
          <p>
            © {year} {RESTAURANT.name}. All rights reserved.
          </p>
          <p className="uppercase tracking-[0.18em] text-saffron/80">
            MADE WITH PATIENCE. SERVED WITH HEART.
          </p>
        </div>
      </div>
    </footer>
  );
}
