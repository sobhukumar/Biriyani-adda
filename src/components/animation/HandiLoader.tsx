"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { RESTAURANT } from "@/data/restaurant";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HandiLoaderProps {
  onComplete?: () => void;
}

export function HandiLoader({ onComplete }: HandiLoaderProps) {
  const reducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const barFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) {
      setDismissed(true);
      onComplete?.();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDismissed(true);
          onComplete?.();
        },
      });

      // Soft warm glow behind logo
      tl.fromTo(
        glowRef.current,
        { scale: 0.5, opacity: 0 },
        { scale: 1.15, opacity: 0.85, duration: 0.65, ease: "power2.out" },
        0
      )
        // Outer dashed saffron ring pops & rotates smoothly
        .fromTo(
          ringRef.current,
          { scale: 0.72, opacity: 0, rotate: -45 },
          {
            scale: 1,
            opacity: 1,
            rotate: 60,
            duration: 0.95,
            ease: "power3.out",
          },
          0.05
        )
        // Actual restaurant logo scales in with crisp bounce
        .fromTo(
          logoWrapRef.current,
          { scale: 0.68, opacity: 0, y: 12 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "back.out(1.6)",
          },
          0.1
        )
        // Brand text & tagline slide in
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.38, ease: "power3.out" },
          0.32
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.32, ease: "power2.out" },
          0.42
        )
        // Saffron loading progress line fills cleanly
        .fromTo(
          barFillRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: "power2.inOut" },
          0.15
        )
        // Subtle exit lift
        .to(
          [logoWrapRef.current, ringRef.current, titleRef.current, subtitleRef.current],
          { opacity: 0, scale: 0.94, y: -14, duration: 0.28, ease: "power2.in" },
          1.05
        )
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            duration: 0.45,
            ease: "power4.inOut",
          },
          1.12
        );
    }, overlayRef);

    return () => ctx.revert();
  }, [reducedMotion, onComplete]);

  if (dismissed) {
    return null;
  }

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading Biryani Adda"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-charcoal text-rice"
    >
      {/* Subtle grain texture */}
      <div className="grain-overlay absolute inset-0" aria-hidden="true" />

      {/* Center logo stage */}
      <div className="relative flex flex-col items-center">
        {/* Soft warm saffron glow */}
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-10 rounded-full opacity-0 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(233,162,59,0.28) 0%, rgba(158,47,31,0.14) 50%, transparent 72%)",
          }}
        />

        {/* Animated logo emblem */}
        <div className="relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
          {/* Spinning/rotating dashed saffron ring */}
          <div
            ref={ringRef}
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-dashed border-saffron/70 opacity-0"
          />

          {/* Solid thin accent ring */}
          <div
            aria-hidden="true"
            className="absolute inset-2 rounded-full border border-brick/70"
          />

          {/* Restaurant Logo */}
          <div
            ref={logoWrapRef}
            className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-saffron bg-charcoal opacity-0 shadow-[0_0_40px_rgba(233,162,59,0.22)] sm:h-36 sm:w-36"
          >
            <Image
              src={RESTAURANT.logo}
              alt={`${RESTAURANT.name} logo`}
              fill
              priority
              sizes="(min-width: 640px) 144px, 112px"
              className="object-cover"
            />
          </div>
        </div>

        {/* Brand name & tagline */}
        <p
          ref={titleRef}
          className="mt-6 font-serif text-2xl tracking-wide text-rice opacity-0 sm:text-3xl"
        >
          Biryani <span className="text-saffron">Adda</span>
        </p>

        <p
          ref={subtitleRef}
          className="eyebrow-label mt-1.5 text-saffron/85 opacity-0"
        >
          {RESTAURANT.tagline} · Jaraka
        </p>

        {/* Minimal saffron progress bar */}
        <div
          aria-hidden="true"
          className="mt-6 h-[2px] w-40 overflow-hidden rounded-full bg-rice/15"
        >
          <div
            ref={barFillRef}
            className="h-full w-full origin-left rounded-full bg-saffron"
            style={{ transform: "scaleX(0)" }}
          />
        </div>
      </div>

      {/* Skip control */}
      <button
        type="button"
        onClick={() => {
          setDismissed(true);
          onComplete?.();
        }}
        className="relative z-10 mt-8 text-[11px] uppercase tracking-[0.22em] text-rice/45 transition-colors hover:text-saffron"
      >
        Skip
      </button>
    </div>
  );
}
