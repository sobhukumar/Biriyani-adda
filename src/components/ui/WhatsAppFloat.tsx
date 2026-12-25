"use client";

import { MessageCircle } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";

interface WhatsAppFloatProps {
  phone?: string;
}

export function WhatsAppFloat({ phone }: WhatsAppFloatProps) {
  const waNumber = phone ?? RESTAURANT.whatsapp;
  const href = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    RESTAURANT.whatsappPrefill
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Biryani Adda on WhatsApp"
      className="group fixed right-4 bottom-20 z-40 inline-flex items-center gap-2.5 md:right-7 md:bottom-7"
    >
      {/* Hover label pill */}
      <span className="pointer-events-none hidden translate-x-2 rounded-full border border-saffron/40 bg-charcoal px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-rice opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:inline-flex">
        Chat on WhatsApp
      </span>

      {/* Animated pulsing WhatsApp circle */}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-saffron bg-curry text-rice shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110 active:scale-95">
        <span
          aria-hidden="true"
          className="animate-pulse-dot absolute inset-0 rounded-full bg-curry/60"
        />
        <MessageCircle className="relative z-10 h-6 w-6 fill-current" />
      </span>
    </a>
  );
}
