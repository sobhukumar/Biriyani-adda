import {
  ArrowUpRight,
  Car,
  Phone,
  PackageCheck,
  Utensils,
} from "lucide-react";
import { RESTAURANT, getTelUrl } from "@/data/restaurant";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollReveal } from "@/components/animation/ScrollReveal";

const HIGHWAY_SERVICES = [
  {
    icon: Utensils,
    title: "Dine-In",
    description: "Pull off NH-16 & settle in for a hot handi.",
  },
  {
    icon: Car,
    title: "Drive-Through",
    description: "Fast roadside pickup without leaving your lane.",
  },
  {
    icon: PackageCheck,
    title: "No-Contact Delivery",
    description: "Freshly sealed packs straight to your door.",
  },
] as const;

export function HighwayStop() {
  return (
    <section className="relative overflow-hidden border-t border-rice/10 bg-brick py-20 text-rice sm:py-28">
      <div className="grain-overlay absolute inset-0" aria-hidden="true" />

      {/* Giant kinetic ghost highway number */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-10 select-none opacity-25"
      >
        <p className="text-stroke-rice font-serif text-[clamp(7rem,22vw,18rem)] leading-none tracking-tighter">
          NH16
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Editorial Copy & CTAs */}
          <div className="lg:col-span-7">
            <ScrollReveal variant="fade-up">
              <SectionHeading
                eyebrow="04 · NH-16 Side · Jaraka, Odisha"
                titleLine1="GOOD FOOD."
                titleLine2="WORTH THE STOP."
                theme="dark"
              />

              <p className="mt-6 max-w-xl text-base leading-relaxed text-rice/90 sm:text-lg">
                Passing through Jaraka? Take a break, settle in and enjoy a
                proper plate of biryani.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="stagger-children" delay={0.1}>
              <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {HIGHWAY_SERVICES.map((service) => {
                  const Icon = service.icon;
                  return (
                    <div
                      key={service.title}
                      data-stagger
                      className="rounded-2xl bg-charcoal/40 p-5 transition-transform duration-300 hover:-translate-y-1 hover:bg-charcoal/60"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-saffron text-charcoal">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="mt-3.5 font-serif text-lg text-rice">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-rice/75">
                        {service.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={0.2}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button
                  href={RESTAURANT.googleMapsUrl}
                  external
                  variant="primary"
                  size="lg"
                  className="rounded-full shadow-[4px_4px_0px_#15110E]"
                >
                  Get Directions
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>

                <Button
                  href={getTelUrl()}
                  variant="secondary"
                  size="lg"
                  className="rounded-full"
                >
                  <Phone className="h-3.5 w-3.5 text-saffron" />
                  Call {RESTAURANT.phoneDisplay}
                </Button>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Bold Highway Poster Sign */}
          <div className="lg:col-span-5">
            <ScrollReveal variant="clip-image" delay={0.15}>
              <div className="rotate-1 rounded-3xl border-2 border-saffron bg-charcoal p-8 shadow-[10px_10px_0px_#E9A23B] transition-transform duration-300 hover:rotate-0 sm:p-10">
                <div className="flex items-center justify-between border-b border-rice/15 pb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-saffron">
                  <span>Highway Stop</span>
                  <span className="rounded-full bg-saffron/15 px-3 py-1">
                    Odisha
                  </span>
                </div>

                <div className="my-8 border-l-4 border-saffron pl-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-rice/60">
                    Route
                  </p>
                  <p className="mt-1 font-serif text-6xl text-rice sm:text-7xl">
                    NH-16
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-rice/85">
                    {RESTAURANT.address.line1}
                    <br />
                    {RESTAURANT.address.city}, {RESTAURANT.address.state}{" "}
                    {RESTAURANT.address.postalCode}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-rice/15 pt-4 text-xs font-semibold text-rice/75">
                  <span>Closing at {RESTAURANT.hours.closingTime}</span>
                  <span className="text-saffron">{RESTAURANT.priceRange}</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
