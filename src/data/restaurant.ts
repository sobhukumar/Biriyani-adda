export const RESTAURANT = {
  name: "Biryani Adda",
  tagline: "The Art of Dum",
  category: "Biryani Restaurant",
  address: {
    line1: "NH-16 Side, Near Joy Opticals",
    city: "Jaraka",
    state: "Odisha",
    postalCode: "755008",
    country: "India",
    full: "NH-16 Side, Near Joy Opticals, Jaraka, Odisha 755008, India",
  },
  googleMapsUrl: "https://maps.app.goo.gl/jppqRgBrBgwfUb4Y6",
  coordinates: {
    lat: 20.76078,
    lng: 86.15399,
  },
  hours: {
    openingTime: null as string | null, // [CONFIRM WITH OWNER]
    closingTime: "11:00 PM",
    closingHour24: 23,
    timezone: "Asia/Kolkata",
  },
  priceRange: "₹200–₹400 per person",
  services: ["Dine-in", "Drive-through", "No-contact delivery"] as const,
  phone: "7008681185",
  phoneDisplay: "+91 70086 81185",
  whatsapp: "917008681185",
  whatsappPrefill: "Hello Biryani Adda! I'd like to know more about your menu.",
  fssai: null as string | null, // [OWNER TO PROVIDE]
  social: {
    instagram:
      "https://www.instagram.com/biryaniadda_2026?utm_source=ig_web_button_share_sheet&dmpr=ZDNlZDc0MzIxNw==",
    facebook: null as string | null, // [OWNER TO PROVIDE]
  },
  logo: "/logo/biryani-adda-logo.jpeg",
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? RESTAURANT.whatsappPrefill
  );
  return `https://wa.me/${RESTAURANT.whatsapp}?text=${message}`;
}

export function getTelUrl(): string {
  return `tel:+91${RESTAURANT.phone}`;
}
