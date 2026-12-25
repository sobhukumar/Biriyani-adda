"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  ChevronLeft,
  ChevronRight,
  Flame,
  Layers,
  Pause,
  Play,
  Sparkles,
} from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface StoryChapter {
  number: string;
  tag: string;
  title: string;
  punchline: string;
  copy: string;
  sticker: string;
  chips: string[];
  image: string;
  alt: string;
  accentBg: string;
  icon: "flame" | "layers" | "sparkles";
}

const STORY_CHAPTERS: StoryChapter[] = [
  {
    number: "01",
    tag: "MARINATE",
    title: "The Flavor Drop.",
    punchline: "Before the flame hits, the magic starts.",
    copy: "Whole spices, thick curd, and pure patience. Every cut gets soaked deep so the masala hits every single bite — never just the surface.",
    sticker: "NO SHORTCUTS",
    chips: ["Whole Spices", "Curd Marinade", "Slow Soak"],
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1400&q=85",
    alt: "Whole and ground Indian spices prepared for marinating biryani",
    accentBg: "bg-brick",
    icon: "flame",
  },
  {
    number: "02",
    tag: "LAYER",
    title: "Stack It Right.",
    punchline: "Long-grain rice meets rich masala.",
    copy: "Every layer has a job. Fluffy basmati, aromatic masala, saffron warmth, and crisp fried onions stacked carefully inside the handi.",
    sticker: "PURE LAYERS",
    chips: ["Basmati Rice", "Saffron Threads", "Fried Onions"],
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1400&q=85",
    alt: "Fragrant long-grain basmati rice layered with rich masala and saffron",
    accentBg: "bg-saffron",
    icon: "layers",
  },
  {
    number: "03",
    tag: "SEAL & DUM",
    title: "Let It Cook.",
    punchline: "Lock the lid. Trust the steam.",
    copy: "We seal the handi tight so none of that aroma escapes. Slow steam finishes the job — that's when ordinary rice becomes real Dum Biryani.",
    sticker: "SEALED AROMA",
    chips: ["Sealed Handi", "Slow Steam", "Served Hot"],
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1400&q=85",
    alt: "Traditional slow-cooked Indian dish sealed in a heavy pot to lock in aroma",
    accentBg: "bg-curry",
    icon: "sparkles",
  },
];

const AUTO_INTERVAL_MS = 5200;

export function DumStory() {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  const active = STORY_CHAPTERS[activeIdx];

  const goTo = (index: number) => {
    const next = (index + STORY_CHAPTERS.length) % STORY_CHAPTERS.length;
    setActiveIdx(next);
    setProgress(0);
  };

  // Auto-advance reel-style story bar (no scroll hijacking!)
  useEffect(() => {
    if (reducedMotion || isPaused) return;

    const tickMs = 80;
    const step = (tickMs / AUTO_INTERVAL_MS) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setActiveIdx((current) => (current + 1) % STORY_CHAPTERS.length);
          return 0;
        }
        return prev + step;
      });
    }, tickMs);

    return () => clearInterval(timer);
  }, [reducedMotion, isPaused]);

  // Smooth GSAP transition whenever active story chapter changes
  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (textRef.current) {
        gsap.fromTo(
          textRef.current.querySelectorAll("[data-story-anim]"),
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.06,
            ease: "power3.out",
          }
        );
      }

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0.45, scale: 1.06, rotate: -1 },
          {
            opacity: 1,
            scale: 1,
            rotate: 0,
            duration: 0.55,
            ease: "power3.out",
          }
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [activeIdx, reducedMotion]);

  return (
    <section
      id="our-story"
      ref={stageRef}
      className="relative overflow-hidden border-t border-rice/10 bg-charcoal py-20 text-rice sm:py-28"
    >
      {/* Subtle grain + ghost background typography */}
      <div className="grain-overlay absolute inset-0" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 -left-6 select-none opacity-30"
      >
        <p className="text-stroke-saffron font-serif text-[clamp(5rem,18vw,15rem)] leading-none tracking-tight">
          OUR STORY
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Top Header + Controls */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-saffron/40 bg-saffron/10 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-saffron">
              <span>01 · Behind The Handi</span>
            </div>
            <h2 className="heading-editorial text-rice">
              NOT FAST FOOD.
              <span className="block text-saffron">IT&apos;S A VIBE CALLED DUM.</span>
            </h2>
          </div>

          {/* Reel Playback Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Play story reel" : "Pause story reel"}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-rice/25 px-4 text-[11px] font-bold uppercase tracking-[0.18em] text-rice transition-colors hover:border-saffron hover:text-saffron"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  <span>Pause</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => goTo(activeIdx - 1)}
              aria-label="Previous story chapter"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rice/25 text-rice transition-colors hover:border-saffron hover:bg-saffron hover:text-charcoal"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => goTo(activeIdx + 1)}
              aria-label="Next story chapter"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rice/25 text-rice transition-colors hover:border-saffron hover:bg-saffron hover:text-charcoal"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Instagram-Style Story Reel Progress Bars */}
        <div
          role="tablist"
          aria-label="Dum story chapters"
          className="mt-10 grid grid-cols-3 gap-3 sm:gap-4"
        >
          {STORY_CHAPTERS.map((chap, idx) => {
            const isActive = idx === activeIdx;
            const isDone = idx < activeIdx;
            const Icon =
              chap.icon === "flame"
                ? Flame
                : chap.icon === "layers"
                  ? Layers
                  : Sparkles;

            return (
              <button
                key={chap.number}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goTo(idx)}
                className={cn(
                  "group relative overflow-hidden rounded-2xl p-4 text-left transition-all duration-300 sm:p-5",
                  isActive
                    ? "bg-rice text-charcoal shadow-[6px_6px_0px_#E9A23B]"
                    : "bg-rice/5 text-rice/75 hover:bg-rice/10"
                )}
              >
                {/* Live Reel Progress Line */}
                <div
                  className={cn(
                    "absolute top-0 right-0 left-0 h-1",
                    isActive ? "bg-charcoal/15" : "bg-rice/10"
                  )}
                >
                  <div
                    className={cn(
                      "h-full transition-[width] duration-100 ease-linear",
                      isActive ? "bg-brick" : "bg-saffron"
                    )}
                    style={{
                      width: isDone
                        ? "100%"
                        : isActive
                          ? `${progress}%`
                          : "0%",
                    }}
                  />
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em]",
                      isActive ? "text-brick" : "text-saffron"
                    )}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{chap.number}</span>
                  </span>
                  <span className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] opacity-60 sm:inline">
                    Tap
                  </span>
                </div>

                <p className="mt-2 font-serif text-lg leading-tight sm:text-xl">
                  {chap.tag}
                </p>
              </button>
            );
          })}
        </div>

        {/* Main Animated Story Showcase (Zero scroll-pinning!) */}
        <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Dynamic Visual Card */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div
                ref={imageRef}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] bg-charcoal shadow-[10px_10px_0px_#9E2F1F] sm:aspect-[5/4]"
              >
                <Image
                  key={active.image}
                  src={active.image}
                  alt={active.alt}
                  fill
                  sizes="(min-width: 1024px) 48vw, 100vw"
                  className="object-cover"
                  priority
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent"
                  aria-hidden="true"
                />

                {/* Giant outlined number inside photo */}
                <span
                  aria-hidden="true"
                  className="text-stroke-rice absolute right-5 bottom-3 font-serif text-7xl leading-none opacity-80 sm:text-8xl"
                >
                  {active.number}
                </span>

                {/* Step tag pill */}
                <span className="absolute bottom-5 left-5 rounded-full bg-charcoal/85 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-saffron backdrop-blur-xs">
                  {active.number} · {active.tag}
                </span>
              </div>

              {/* Floating tilted Gen-Z sticker */}
              <div
                className={cn(
                  "animate-float-slow absolute -top-4 -right-2 rotate-3 rounded-full border-2 border-charcoal px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] shadow-[4px_4px_0px_#15110E] sm:right-4",
                  active.accentBg,
                  active.accentBg === "bg-saffron"
                    ? "text-charcoal"
                    : "text-rice"
                )}
              >
                {active.sticker}
              </div>
            </div>
          </div>

          {/* Right: Punchy Animated Editorial Copy */}
          <div ref={textRef} className="lg:col-span-6">
            <p
              data-story-anim
              className="eyebrow-label text-saffron"
            >
              Chapter {active.number} / 03 — {active.tag}
            </p>

            <h3
              data-story-anim
              className="mt-3 font-serif text-4xl leading-[0.98] text-rice sm:text-6xl"
            >
              {active.title}
            </h3>

            <p
              data-story-anim
              className="mt-4 font-serif text-xl text-saffron sm:text-2xl"
            >
              &ldquo;{active.punchline}&rdquo;
            </p>

            <p
              data-story-anim
              className="mt-4 max-w-xl text-base leading-relaxed text-rice/80 sm:text-lg"
            >
              {active.copy}
            </p>

            {/* Vibe Ingredient Pills */}
            <div
              data-story-anim
              className="mt-7 flex flex-wrap gap-2.5"
            >
              {active.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-rice/25 bg-rice/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-rice"
                >
                  {chip}
                </span>
              ))}
            </div>

            {/* Bottom Step Indicator + CTA */}
            <div
              data-story-anim
              className="mt-9 flex flex-wrap items-center gap-5 border-t border-rice/15 pt-6"
            >
              <a
                href="#menu"
                className="inline-flex items-center gap-2 rounded-full bg-saffron px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-charcoal shadow-[4px_4px_0px_#9E2F1F] transition-transform hover:-translate-y-0.5"
              >
                Taste The Dum
              </a>

              <a
                href="/about"
                className="text-xs font-bold uppercase tracking-[0.2em] text-rice/80 underline decoration-saffron decoration-2 underline-offset-4 transition-colors hover:text-saffron"
              >
                Read Full About Us →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
