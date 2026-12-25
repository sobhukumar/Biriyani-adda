import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { MenuCategory } from "@/data/menu";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VegIndicator } from "@/components/ui/VegIndicator";
import { ScrollReveal } from "@/components/animation/ScrollReveal";

interface SignaturePlate {
  itemId: string;
  subtitle: string;
  image: string;
  alt: string;
}

const SIGNATURE_PLATES: SignaturePlate[] = [
  {
    itemId: "chicken-hyderabadi-full",
    subtitle: "Slow-steamed basmati over saffron-kissed chicken & whole spices.",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1400&q=85",
    alt: "Chicken Hyderabadi Dum Biryani garnished with fresh herbs and fried onions",
  },
  {
    itemId: "mutton-hyderabadi-full",
    subtitle: "Tender bone-in mutton sealed in handi dum for deep aromatic warmth.",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=85",
    alt: "Mutton Hyderabadi Dum Biryani served warm with saffron rice",
  },
  {
    itemId: "disha-special-mutton-biryani",
    subtitle: "Our house-special mutton preparation crafted for serious biryani lovers.",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=85",
    alt: "Disha Special Mutton Biryani prepared in traditional handi style",
  },
];

export function SignatureDishes({
  categories,
}: {
  categories: MenuCategory[];
}) {
  const flatItems = categories.flatMap((cat) =>
    cat.items.map((item) => ({ ...item, categoryTitle: cat.title }))
  );

  const plates = SIGNATURE_PLATES.map((plate) => {
    const item = flatItems.find((m) => m.id === plate.itemId);
    return { ...plate, item };
  }).filter((p) => Boolean(p.item));

  const [leadPlate, secondaryPlate, supportingPlate] = plates;

  return (
    <section className="relative overflow-hidden border-t border-rice/10 bg-charcoal py-20 sm:py-28">
      {/* Subtle ghost editorial typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 left-4 select-none opacity-45 sm:left-8 lg:left-12"
      >
        <p className="text-stroke-rice font-serif text-[clamp(3.75rem,12vw,10.5rem)] leading-none tracking-tight">
          SIGNATURES
        </p>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="02 · Main Character Plates"
              titleLine1="THE PLATES"
              titleLine2="WORTH STOPPING FOR."
              theme="dark"
            />

            <Link
              href="#menu"
              className="group inline-flex items-center gap-2 rounded-full border border-saffron/70 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-saffron transition-all hover:bg-saffron hover:text-charcoal"
            >
              <span>Full 19-Cat Menu</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Box-Free Editorial Magazine Spread */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-14">
          {/* 01 — Oversized Featured Dish */}
          {leadPlate?.item && (
            <article className="group lg:col-span-7">
              <ScrollReveal variant="clip-image">
                <div className="relative">
                  <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl bg-charcoal">
                    <Image
                      src={leadPlate.image}
                      alt={leadPlate.alt}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-hover:rotate-[0.6deg]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/10 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute top-5 left-5 rounded-full bg-charcoal/85 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-saffron backdrop-blur-xs">
                      #01 · Bestseller
                    </span>
                  </div>

                  {/* Overlapping tilted Saffron price sticker */}
                  <div className="absolute -right-2 -bottom-5 rotate-3 rounded-2xl bg-saffron px-5 py-3 text-charcoal shadow-[5px_5px_0px_#9E2F1F] transition-transform duration-300 group-hover:rotate-0 group-hover:scale-105 sm:right-5">
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em]">
                      Full Plate
                    </p>
                    <p className="font-serif text-3xl leading-none">
                      ₹{leadPlate.item.price}
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal variant="fade-up" delay={0.1}>
                <div className="mt-8 border-b border-rice/15 pb-6">
                  <div className="flex items-center gap-2.5">
                    <VegIndicator type={leadPlate.item.foodType} />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron/90">
                      {leadPlate.item.categoryTitle}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-3xl text-rice transition-colors group-hover:text-saffron sm:text-4xl">
                    {leadPlate.item.name}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-rice/75 sm:text-base">
                    {leadPlate.subtitle}
                  </p>
                </div>
              </ScrollReveal>
            </article>
          )}

          {/* Right Column: Offset Secondary + Supporting Dish */}
          <div className="flex flex-col gap-12 lg:col-span-5 lg:pt-12">
            {secondaryPlate?.item && (
              <article className="group">
                <ScrollReveal variant="clip-image" delay={0.1}>
                  <div className="relative">
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-charcoal">
                      <Image
                        src={secondaryPlate.image}
                        alt={secondaryPlate.alt}
                        fill
                        sizes="(min-width: 1024px) 40vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-hover:-rotate-[0.6deg]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent"
                        aria-hidden="true"
                      />
                      <span className="absolute top-4 left-4 rounded-full bg-brick px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-rice">
                        #02 · Mutton Dum
                      </span>
                    </div>

                    <div className="absolute right-4 -bottom-4 -rotate-2 rounded-xl bg-rice px-4 py-2 text-charcoal shadow-[4px_4px_0px_#E9A23B] transition-transform duration-300 group-hover:rotate-0">
                      <p className="font-serif text-2xl leading-none">
                        ₹{secondaryPlate.item.price}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal variant="fade-up" delay={0.15}>
                  <div className="mt-7 border-b border-rice/15 pb-5">
                    <div className="flex items-center gap-2">
                      <VegIndicator type={secondaryPlate.item.foodType} />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-rice/60">
                        {secondaryPlate.item.categoryTitle}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-2xl text-rice transition-colors group-hover:text-saffron">
                      {secondaryPlate.item.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-rice/75">
                      {secondaryPlate.subtitle}
                    </p>
                  </div>
                </ScrollReveal>
              </article>
            )}

            {supportingPlate?.item && (
              <ScrollReveal variant="fade-up" delay={0.2}>
                <article className="group flex items-center gap-5 rounded-3xl bg-brick/20 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-brick/30 sm:p-5">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl sm:h-28 sm:w-28">
                    <Image
                      src={supportingPlate.image}
                      alt={supportingPlate.alt}
                      fill
                      sizes="112px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <VegIndicator type={supportingPlate.item.foodType} />
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-saffron">
                        #03 · House Special
                      </span>
                    </div>
                    <h3 className="mt-1 font-serif text-xl text-rice transition-colors group-hover:text-saffron sm:text-2xl">
                      {supportingPlate.item.name}
                    </h3>
                    <p className="mt-1 font-serif text-2xl text-saffron">
                      ₹{supportingPlate.item.price}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
