"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, MapPin, Phone } from "lucide-react";
import { RESTAURANT, getTelUrl } from "@/data/restaurant";
import { NAV_LINKS } from "./Navbar";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation"
      className="fixed inset-0 z-50 flex flex-col justify-between bg-charcoal px-6 py-6 text-rice lg:hidden"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-rice/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-saffron/60">
            <Image
              src={RESTAURANT.logo}
              alt={`${RESTAURANT.name} logo`}
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-serif text-lg text-rice">Biryani Adda</p>
            <p className="text-[10px] uppercase tracking-[0.2em] text-saffron">
              Jaraka · NH-16
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center border border-rice/20 text-rice transition-colors hover:border-saffron hover:text-saffron"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Links */}
      <nav aria-label="Mobile Links" className="my-auto flex flex-col gap-5 py-8">
        {NAV_LINKS.map((item, idx) => (
          <Link
            key={item.id}
            href={item.href}
            onClick={onClose}
            className="group flex items-baseline justify-between border-b border-rice/10 pb-3"
          >
            <span className="font-serif text-3xl text-rice transition-colors group-hover:text-saffron">
              {item.label}
            </span>
            <span className="text-xs tracking-[0.2em] text-saffron/70">
              0{idx + 1}
            </span>
          </Link>
        ))}
      </nav>

      {/* Footer Info */}
      <div className="space-y-3 border-t border-rice/10 pt-5 text-xs text-rice/75">
        <p className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-saffron" />
          <span>{RESTAURANT.address.full}</span>
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={getTelUrl()}
            className="inline-flex items-center gap-2 border border-rice/25 px-4 py-2.5 text-[11px] uppercase tracking-[0.18em] text-rice hover:border-saffron hover:text-saffron"
          >
            <Phone className="h-3.5 w-3.5 text-saffron" />
            {RESTAURANT.phoneDisplay}
          </a>
          <a
            href={RESTAURANT.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-saffron px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-charcoal"
          >
            Directions
          </a>
        </div>
      </div>
    </div>
  );
}
