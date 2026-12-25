"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { cn } from "@/lib/utils";

export function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((i) =>
          i === null ? null : (i + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null
            ? null
            : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex]);

  const activeItem =
    lightboxIndex !== null ? GALLERY_ITEMS[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="relative border-t border-rice/10 bg-charcoal py-20 text-rice sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="05 · Kitchen Lookbook"
              titleLine1="A LITTLE MORE"
              titleLine2="THAN A MEAL."
              theme="dark"
            />
            <p className="max-w-sm text-sm leading-relaxed text-rice/65">
              Tap any frame to inspect the textures, spices, and craft of our
              kitchen up close.
            </p>
          </div>
        </ScrollReveal>

        {/* Staggered Lookbook Grid */}
        <ScrollReveal variant="stagger-children">
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-7">
            {GALLERY_ITEMS.map((item, idx) => {
              const colSpan =
                idx === 0
                  ? "md:col-span-7 aspect-[16/10]"
                  : idx === 1
                    ? "md:col-span-5 aspect-[16/10] md:mt-10"
                    : "md:col-span-6 aspect-[16/10]";

              return (
                <button
                  key={item.id}
                  type="button"
                  data-stagger
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${item.title} in lightbox`}
                  className={cn(
                    "group relative w-full overflow-hidden rounded-3xl bg-charcoal text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-saffron",
                    colSpan
                  )}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    loading="lazy"
                    sizes="(min-width: 768px) 55vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-charcoal/75 text-saffron opacity-0 backdrop-blur-xs transition-all duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                  <div className="absolute right-6 bottom-5 left-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-saffron">
                        0{idx + 1} · {item.title}
                      </p>
                      <p className="mt-1 text-sm text-rice/90">{item.caption}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </ScrollReveal>
      </div>

      {/* Accessible Lightbox */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-charcoal/95 p-4 backdrop-blur-xs sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-rice/15 pb-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron">
              0{lightboxIndex + 1} / 0{GALLERY_ITEMS.length} ·{" "}
              {activeItem.title}
            </p>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rice/25 text-rice hover:border-saffron hover:text-saffron"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative mx-auto my-4 h-[65vh] w-full max-w-5xl">
            <Image
              src={activeItem.src}
              alt={activeItem.alt}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>

          <div className="flex items-center justify-between border-t border-rice/15 pt-3">
            <p className="text-sm text-rice/85">{activeItem.caption}</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + GALLERY_ITEMS.length) %
                      GALLERY_ITEMS.length
                  )
                }
                aria-label="Previous image"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rice/25 text-rice hover:border-saffron hover:text-saffron"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % GALLERY_ITEMS.length)
                }
                aria-label="Next image"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-rice/25 text-rice hover:border-saffron hover:text-saffron"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
