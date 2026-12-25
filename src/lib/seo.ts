import { RESTAURANT } from "@/data/restaurant";

export function getRestaurantJsonLd(baseUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: RESTAURANT.name,
    url: baseUrl,
    telephone: `+91${RESTAURANT.phone}`,
    servesCuisine: ["Indian", "Biryani", "Chinese"],
    priceRange: "₹200–₹400",
    address: {
      "@type": "PostalAddress",
      streetAddress: RESTAURANT.address.line1,
      addressLocality: RESTAURANT.address.city,
      addressRegion: RESTAURANT.address.state,
      postalCode: RESTAURANT.address.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: RESTAURANT.coordinates.lat,
      longitude: RESTAURANT.coordinates.lng,
    },
    hasMap: RESTAURANT.googleMapsUrl,
    sameAs: [RESTAURANT.social.instagram].filter(Boolean),
  };
}
