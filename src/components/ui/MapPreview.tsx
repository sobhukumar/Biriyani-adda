import { ArrowUpRight, MapPin } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";

export function MapPreview() {
  return (
    <a
      href={RESTAURANT.googleMapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open Biryani Adda location on Google Maps"
      className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden border border-charcoal/20 bg-charcoal p-6 text-rice transition-colors hover:border-saffron sm:min-h-[380px] sm:p-8"
    >
      {/* Subtle Architectural Grid Lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            "linear-gradient(to right, #E9A23B 1px, transparent 1px), linear-gradient(to bottom, #E9A23B 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      {/* Top Coordinates */}
      <div className="relative z-10 flex items-center justify-between border-b border-rice/15 pb-3 text-[11px] uppercase tracking-[0.2em] text-saffron">
        <span>Google Maps</span>
        <span>
          {RESTAURANT.coordinates.lat}° N, {RESTAURANT.coordinates.lng}° E
        </span>
      </div>

      {/* Center Pin Graphic */}
      <div className="relative z-10 my-auto flex flex-col items-center py-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-saffron bg-charcoal text-saffron transition-transform duration-300 group-hover:scale-110">
          <MapPin className="h-6 w-6" />
        </div>
        <p className="mt-4 font-serif text-2xl text-rice">Biryani Adda</p>
        <p className="mt-1 max-w-xs text-xs leading-relaxed text-rice/75">
          {RESTAURANT.address.line1}, {RESTAURANT.address.city},{" "}
          {RESTAURANT.address.state} {RESTAURANT.address.postalCode}
        </p>
      </div>

      {/* Bottom Open Link */}
      <div className="relative z-10 flex items-center justify-between border-t border-rice/15 pt-3 text-xs font-semibold uppercase tracking-[0.2em] text-saffron group-hover:text-rice">
        <span>Open in Google Maps</span>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </a>
  );
}
