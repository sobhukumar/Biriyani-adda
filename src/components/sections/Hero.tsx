"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Clock, Flame, MapPin } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import type { OfferItem, SiteContent } from "@/lib/store";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useRestaurantStatus } from "@/hooks/useRestaurantStatus";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1920&q=85";

interface HeroProps {
  content?: SiteContent;
  offers?: OfferItem[];
}

export function Hero({ content, offers = [] }: HeroProps) {
  const reducedMotion = useReducedMotion();
  const status = useRestaurantStatus();
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const stampRef = useRef<HTMLDivElement>(null);

  const liveOffer = offers.find((o) => o.active) ?? null;

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.55 });

      tl.fromTo(
        bgRef.current,
        { scale: 1.12 },
        { scale: 1.0, duration: 1.6, ease: "power2.out" },
        0
      )
        .fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
          0.1
        )
        .fromTo(
          [line1Ref.current, line2Ref.current],
          { yPercent: 108 },
          {
            yPercent: 0,
            duration: 0.85,
            stagger: 0.11,
            ease: "power3.out",
          },
          0.2
        )
        .fromTo(
          copyRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          0.48
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" },
          0.62
        )
        .fromTo(
          stampRef.current,
          { opacity: 0, scale: 0.8, rotate: -18 },
          { opacity: 1, scale: 1, rotate: -6, duration: 0.7, ease: "back.out(1.7)" },
          0.55
        )
        .fromTo(
          metaRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.55, ease: "power2.out" },
          0.78
        );

      // Gentle scroll-linked parallax on desktop
      if (window.innerWidth >= 768) {
        gsap.to(bgRef.current, {
          yPercent: 12,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-charcoal pt-28 pb-20 sm:pb-12"
    >
      {/* Background Photograph */}
      <div
        ref={bgRef}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <Image
          src={HERO_IMAGE}
          alt="Slow-cooked Hyderabadi Dum Biryani garnished with saffron, fried onions, and fresh herbs"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Rich Charcoal Directional Overlays */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/35"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/50 to-transparent"
        aria-hidden="true"
      />
      <div className="grain-overlay absolute inset-0" aria-hidden="true" />

      {/* Subtle Hero-Only Steam Plumes */}
      {!reducedMotion && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-1/4 flex justify-center opacity-45"
          aria-hidden="true"
        >
          <svg
            width="360"
            height="220"
            viewBox="0 0 360 220"
            fill="none"
            className="overflow-visible"
          >
            <path
              d="M110 210 C95 160, 125 110, 105 55"
              stroke="#F4EFE6"
              strokeWidth="1.5"
              strokeLinecap="round"
              className="steam-plume"
            />
            <path
              d="M180 220 C165 165, 198 115, 176 45"
              stroke="#E9A23B"
              strokeWidth="1.4"
              strokeLinecap="round"
              className="steam-plume-delayed"
            />
            <path
              d="M250 210 C235 165, 265 115, 245 60"
              stroke="#F4EFE6"
              strokeWidth="1.3"
              strokeLinecap="round"
              className="steam-plume"
            />
          </svg>
        </div>
      )}

      {/* Unmissable Live Offer Pill (Top-Right Floating on Desktop, Inline on Mobile) */}
      {liveOffer && (
        <a
          href="#offers"
          className="animate-float-slow absolute top-24 right-4 z-20 inline-flex items-center gap-2.5 rounded-full border-2 border-charcoal bg-saffron px-4 py-2 text-charcoal shadow-[4px_4px_0px_#9E2F1F] transition-transform hover:scale-105 sm:top-28 sm:right-8 lg:right-12"
        >
          <span className="relative flex h-2.5 w-2.5 shrink-0">
            <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-brick" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brick" />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.18em] sm:text-xs">
            Live Offer: {liveOffer.title}
          </span>
          <Flame className="h-3.5 w-3.5 text-brick" />
        </a>
      )}

      {/* Main Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-9">
            {/* Eyebrow + Odia Accent */}
            <div
              ref={eyebrowRef}
              className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6"
            >
              <span className="rounded-full bg-brick px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-rice">
                NH-16 · Jaraka
              </span>
              <p className="eyebrow-label text-saffron">
                {content?.heroEyebrow ?? "The Art of Dum · Jaraka, Odisha"}
              </p>
              <span
                lang="or"
                className="font-odia text-xs tracking-wide text-rice/70"
              >
                ବିରିୟାନୀ ଆଡ୍ଡା
              </span>
            </div>

            {/* Oversized Masked Line-by-Line Headline */}
            <h1 className="heading-hero text-rice">
              <span className="block overflow-hidden pb-1">
                <span ref={line1Ref} className="block">
                  {content?.heroLine1 ?? "GOOD BIRYANI"}
                </span>
              </span>
              <span className="block overflow-hidden pb-1 text-saffron">
                <span ref={line2Ref} className="block">
                  {content?.heroLine2 ?? "TAKES ITS TIME."}
                </span>
              </span>
            </h1>

            {/* Supporting Copy */}
            <p
              ref={copyRef}
              className="mt-5 max-w-xl text-base leading-relaxed text-rice/85 sm:mt-6 sm:text-lg"
            >
              {content?.heroSubtitle ??
                "Slow-cooked with patience. Served with warmth. Right here beside NH-16."}
            </p>

            {/* Primary & Secondary CTAs */}
            <div
              ref={ctaRef}
              className="mt-7 flex flex-wrap items-center gap-3.5 sm:mt-8 sm:gap-4"
            >
              <Button
                href="#menu"
                variant="primary"
                size="lg"
                className="rounded-full shadow-[4px_4px_0px_#9E2F1F] hover:-translate-y-0.5"
              >
                Explore 19 Categories
                <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </Button>

              <Button
                href={RESTAURANT.googleMapsUrl}
                external
                variant="secondary"
                size="lg"
                className="rounded-full"
              >
                Get Directions
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </div>
          </div>

          {/* Floating Circular Editorial Stamp (Desktop) */}
          <div
            ref={stampRef}
            className="hidden lg:col-span-3 lg:flex lg:justify-end"
            aria-hidden="true"
          >
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-saffron/60 bg-charcoal/65 backdrop-blur-xs">
              <div className="animate-spin-slow absolute inset-2 rounded-full border border-dashed border-saffron/50" />
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-saffron">
                  Est. Dum
                </p>
                <p className="font-serif text-3xl text-rice">19+</p>
                <p className="text-[9px] uppercase tracking-[0.2em] text-rice/70">
                  Categories
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Metadata & Vibe Pills */}
        <div
          ref={metaRef}
          className="mt-10 flex flex-col gap-4 border-t border-rice/15 pt-5 text-xs text-rice/80 sm:mt-14 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-rice/20 bg-charcoal/60 px-3.5 py-1.5">
              <Clock className="h-3.5 w-3.5 text-saffron" />
              <span>{status.label}</span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-rice/20 bg-charcoal/60 px-3.5 py-1.5">
              <MapPin className="h-3.5 w-3.5 text-saffron" />
              <span>
                {RESTAURANT.address.line1}, {RESTAURANT.address.city}
              </span>
            </span>
          </div>

          <a
            href={liveOffer ? "#offers" : "#our-story"}
            className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-saffron transition-colors hover:text-rice sm:inline-flex"
          >
            <span>
              {liveOffer ? "See live offer below" : "Scroll to unseal the handi"}
            </span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
