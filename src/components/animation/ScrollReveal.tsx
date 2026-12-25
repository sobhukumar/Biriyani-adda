"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  variant?: "fade-up" | "clip-image" | "stagger-children" | "rule";
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  variant = "fade-up",
  delay = 0,
  className,
}: ScrollRevealProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !ref.current) return;

    const el = ref.current;

    const revealImmediately = () => {
      if (variant === "stagger-children") {
        const items = el.querySelectorAll("[data-stagger]");
        gsap.set(items, { opacity: 1, y: 0 });
      } else {
        gsap.set(el, {
          opacity: 1,
          y: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          scaleX: 1,
        });
      }
    };

    const ctx = gsap.context(() => {
      // If element is already in or above the viewport, reveal cleanly without risking stuck opacity:0
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        revealImmediately();
        return;
      }

      if (variant === "clip-image") {
        gsap.fromTo(
          el,
          { clipPath: "inset(10% 0% 0% 0%)", opacity: 0.4, scale: 1.04 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            scale: 1,
            duration: 0.85,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
              onRefresh: (self) => {
                if (self.progress > 0 || el.getBoundingClientRect().top < window.innerHeight) {
                  revealImmediately();
                }
              },
            },
          }
        );
      } else if (variant === "rule") {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            duration: 0.75,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
              onRefresh: () => {
                if (el.getBoundingClientRect().top < window.innerHeight) {
                  revealImmediately();
                }
              },
            },
          }
        );
      } else if (variant === "stagger-children") {
        const items = el.querySelectorAll("[data-stagger]");
        if (items.length > 0) {
          gsap.fromTo(
            items,
            { opacity: 0, y: 22 },
            {
              opacity: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.08,
              delay,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                once: true,
                onRefresh: () => {
                  if (el.getBoundingClientRect().top < window.innerHeight) {
                    revealImmediately();
                  }
                },
              },
            }
          );
        }
      } else {
        gsap.fromTo(
          el,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              once: true,
              onRefresh: () => {
                if (el.getBoundingClientRect().top < window.innerHeight) {
                  revealImmediately();
                }
              },
            },
          }
        );
      }
    }, ref);

    return () => ctx.revert();
  }, [reducedMotion, variant, delay]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
