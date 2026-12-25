"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface HandiLoaderProps {
  onComplete?: () => void;
}

export function HandiLoader({ onComplete }: HandiLoaderProps) {
  const reducedMotion = useReducedMotion();
  const [dismissed, setDismissed] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lidRef = useRef<SVGGElement>(null);
  const steamRef = useRef<SVGGElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);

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

      // Total duration strictly under 1.5s (~1.25s)
      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 6 },
        { opacity: 1, y: 0, duration: 0.25, ease: "power2.out" },
        0
      )
        .to(
          lidRef.current,
          { y: -18, rotation: -6, transformOrigin: "center center", duration: 0.45, ease: "power3.out" },
          0.2
        )
        .fromTo(
          steamRef.current,
          { opacity: 0, y: 6 },
          { opacity: 0.9, y: -10, duration: 0.4, ease: "power2.out" },
          0.35
        )
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            opacity: 0,
            duration: 0.45,
            ease: "power3.inOut",
          },
          0.8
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
      aria-label="Opening Biryani Adda"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal text-rice"
    >
      <svg
        width="136"
        height="136"
        viewBox="0 0 136 136"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="mb-5"
        aria-hidden="true"
      >
        {/* Steam */}
        <g ref={steamRef} opacity="0">
          <path
            d="M54 44 C50 34, 58 26, 54 16"
            stroke="#E9A23B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M68 42 C64 30, 72 22, 68 10"
            stroke="#F4EFE6"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M82 44 C78 34, 86 26, 82 16"
            stroke="#E9A23B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </g>

        {/* Handi Lid */}
        <g ref={lidRef}>
          <ellipse cx="68" cy="56" rx="34" ry="7" fill="#2A1F18" stroke="#E9A23B" strokeWidth="1.5" />
          <path
            d="M42 56 C46 43, 90 43, 94 56"
            fill="#1E1713"
            stroke="#E9A23B"
            strokeWidth="1.5"
          />
          <circle cx="68" cy="43" r="4.5" fill="#E9A23B" />
        </g>

        {/* Handi Body */}
        <path
          d="M36 62 C26 78, 30 106, 52 114 L84 114 C106 106, 110 78, 100 62 Z"
          fill="#1B1511"
          stroke="#E9A23B"
          strokeWidth="1.6"
        />
        {/* Decorative Brick Red Band */}
        <path
          d="M34 74 Q68 82 102 74"
          stroke="#9E2F1F"
          strokeWidth="2.5"
          fill="none"
        />
        {/* Base */}
        <ellipse cx="68" cy="114" rx="18" ry="3.5" fill="#15110E" stroke="#E9A23B" strokeWidth="1.2" />
      </svg>

      <p
        ref={labelRef}
        className="eyebrow-label text-saffron opacity-0"
      >
        The Handi Is On
      </p>

      <button
        type="button"
        onClick={() => {
          setDismissed(true);
          onComplete?.();
        }}
        className="mt-6 text-[11px] uppercase tracking-[0.2em] text-rice/50 transition-colors hover:text-saffron"
      >
        Skip
      </button>
    </div>
  );
}
