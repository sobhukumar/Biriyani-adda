import { HandiLoader } from "@/components/animation/HandiLoader";
import { Navbar } from "@/components/navigation/Navbar";
import { Hero } from "@/components/sections/Hero";
import { OffersBanner } from "@/components/sections/OffersBanner";
import { DumStory } from "@/components/sections/DumStory";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { MenuSection } from "@/components/sections/MenuSection";
import { HighwayStop } from "@/components/sections/HighwayStop";
import { Gallery } from "@/components/sections/Gallery";
import { Reviews } from "@/components/sections/Reviews";
import { VisitUs } from "@/components/sections/VisitUs";
import { Footer } from "@/components/sections/Footer";
import { MobileBottomBar } from "@/components/ui/MobileBottomBar";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { MarqueeStrip } from "@/components/ui/MarqueeStrip";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { getRestaurantJsonLd } from "@/lib/seo";
import { readSiteData } from "@/lib/store";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function HomePage() {
  const siteData = await readSiteData();
  const activeOffers = siteData.offers.filter((o) => o.active);
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://biryaniadda.example.com";
  const jsonLd = getRestaurantJsonLd(baseUrl);

  const marqueeItems =
    activeOffers.length > 0
      ? [
          ...activeOffers.map((o) => `LIVE OFFER: ${o.title}`),
          "THE ART OF DUM",
          "NH-16 · JARAKA, ODISHA",
          "19 CATEGORIES",
          "OPEN TILL 11 PM",
        ]
      : [
          "THE ART OF DUM",
          "GOOD BIRYANI TAKES ITS TIME",
          "NH-16 · JARAKA, ODISHA",
          "DINE-IN · DRIVE-THRU · DELIVERY",
          "19 CATEGORIES",
          "OPEN TILL 11 PM",
        ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <HandiLoader />
      <Navbar />
      <main>
        <Hero content={siteData.content} offers={siteData.offers} />
        <MarqueeStrip items={marqueeItems} variant="saffron" speed="fast" />
        <OffersBanner offers={siteData.offers} />
        <DumStory />
        <SignatureDishes categories={siteData.categories} />
        <MarqueeStrip
          items={[
            "HYDERABADI DUM",
            "ZAFRANI SPECIAL",
            "MUGHLAI STYLE",
            "HOT SIZZLERS",
            "CHINESE STARTERS",
            "BIRYANI ADDA",
          ]}
          variant="brick"
        />
        <MenuSection
          collections={siteData.collections}
          categories={siteData.categories}
        />
        <HighwayStop />
        <Gallery />
        <Reviews />
        <VisitUs content={siteData.content} />
      </main>
      <Footer content={siteData.content} />
      <WhatsAppFloat phone={siteData.content.whatsapp} />
      <MobileBottomBar />
    </>
  );
}
