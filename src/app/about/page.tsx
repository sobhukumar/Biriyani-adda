import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Flame, HeartHandshake, Sparkles } from "lucide-react";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/sections/Footer";
import { MobileBottomBar } from "@/components/ui/MobileBottomBar";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { RESTAURANT } from "@/data/restaurant";
import { readSiteData } from "@/lib/store";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "About Us | Biryani Adda Jaraka · The Art of Dum",
  description:
    "Discover the story behind Biryani Adda beside NH-16 in Jaraka, Odisha — slow-cooked dum biryani, whole spices, and warm hospitality.",
};

const PILLARS = [
  {
    icon: Flame,
    title: "Slow Sealed Dum",
    copy: "We cook in sealed handis so steam, saffron, and marinated spices infuse every grain of rice naturally.",
  },
  {
    icon: Sparkles,
    title: "Whole Spices Daily",
    copy: "Cardamom, cloves, cinnamon, and herbs are blended fresh in our kitchen for balanced aroma without shortcuts.",
  },
  {
    icon: HeartHandshake,
    title: "Built for NH-16 & Locals",
    copy: "Whether you dine in with family, pick up via drive-through, or order no-contact delivery, every plate is served hot.",
  },
] as const;

export default async function AboutPage() {
  const siteData = await readSiteData();
  const { content } = siteData;

  return (
    <>
      <Navbar />
      <main className="bg-charcoal pt-28 text-rice">
        {/* Editorial Hero */}
        <section className="border-b border-rice/15 pb-16 sm:pb-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <ScrollReveal variant="fade-up">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="h-px w-8 bg-saffron" aria-hidden="true" />
                <p className="eyebrow-label text-saffron">
                  About Biryani Adda · Jaraka, Odisha
                </p>
                <span lang="or" className="font-odia text-xs text-rice/60">
                  ବିରିୟାନୀ ଆଡ୍ଡା
                </span>
              </div>

              <h1 className="heading-hero max-w-5xl text-rice">
                {content.aboutHeadline}
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-rice/80 sm:text-xl">
                {content.aboutSubtitle}
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Story & Photography */}
        <section className="bg-rice py-20 text-charcoal sm:py-28">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
            <div className="lg:col-span-6">
              <ScrollReveal variant="clip-image">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-charcoal/20 bg-charcoal">
                  <Image
                    src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1400&q=85"
                    alt="Slow-cooked dum biryani prepared at Biryani Adda"
                    fill
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="object-cover"
                    priority
                  />
                </div>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-6">
              <ScrollReveal variant="fade-up" delay={0.1}>
                <p className="eyebrow-label text-brick">Our Kitchen Philosophy</p>
                <h2 className="mt-3 font-serif text-3xl leading-tight text-charcoal sm:text-4xl">
                  Patience before the flame. Warmth at the table.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-charcoal/80 sm:text-lg">
                  {content.aboutStory}
                </p>

                <div className="mt-8 grid grid-cols-2 gap-6 border-t border-charcoal/15 pt-6 text-sm">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brick">
                      Location
                    </p>
                    <p className="mt-1.5 text-charcoal/85">
                      {RESTAURANT.address.line1}, {RESTAURANT.address.city}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brick">
                      Average Price
                    </p>
                    <p className="mt-1.5 text-charcoal/85">
                      {RESTAURANT.priceRange}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Button href="/#menu" variant="primary" size="lg">
                    Explore Menu
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    href={RESTAURANT.googleMapsUrl}
                    external
                    variant="secondary"
                    size="lg"
                    className="border-charcoal text-charcoal hover:border-brick hover:text-brick"
                  >
                    Get Directions
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Three Pillars */}
        <section className="border-t border-rice/10 bg-charcoal py-20 text-rice sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <ScrollReveal variant="fade-up">
              <p className="eyebrow-label text-saffron">What Guides Us</p>
              <h2 className="heading-editorial mt-3 text-rice">
                THREE PROMISES.
                <span className="block text-saffron">EVERY SINGLE HANDI.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal variant="stagger-children" delay={0.1}>
              <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                {PILLARS.map((pillar, idx) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      data-stagger
                      className="border border-rice/15 bg-charcoal p-7"
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="h-5 w-5 text-saffron" aria-hidden="true" />
                        <span className="text-xs tracking-[0.2em] text-rice/45">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-6 font-serif text-2xl text-rice">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-rice/75">
                        {pillar.copy}
                      </p>
                    </div>
                  );
                })}
              </div>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer content={siteData.content} />
      <WhatsAppFloat phone={siteData.content.whatsapp} />
      <MobileBottomBar />
    </>
  );
}
