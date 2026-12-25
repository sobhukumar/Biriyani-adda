import type { Metadata } from "next";
import { Young_Serif, Hanken_Grotesk, Anek_Odia } from "next/font/google";
import "./globals.css";
import { AnimationProvider } from "@/components/animation/AnimationProvider";
import { SmoothScroll } from "@/components/animation/SmoothScroll";
import { RESTAURANT } from "@/data/restaurant";

const youngSerif = Young_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-young-serif",
  display: "swap",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken-grotesk",
  display: "swap",
});

const anekOdia = Anek_Odia({
  subsets: ["oriya", "latin"],
  variable: "--font-anek-odia",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Biryani Adda Jaraka | The Art of Dum · NH-16, Odisha",
  description:
    "Slow-cooked Hyderabadi & Zafrani Dum Biryani beside NH-16, Near Joy Opticals, Jaraka, Odisha. Dine-in, drive-through, and no-contact delivery. Open until 11:00 PM.",
  keywords: [
    "Biryani Adda Jaraka",
    "Biryani restaurant in Jaraka",
    "Biryani near NH-16 Jaraka",
    "Restaurant near Joy Opticals Jaraka",
    "Biryani in Jajpur Odisha",
  ],
  openGraph: {
    title: "Biryani Adda Jaraka | The Art of Dum",
    description:
      "Slow-cooked with patience. Served with warmth. Right here beside NH-16, Jaraka, Odisha.",
    type: "website",
    locale: "en_IN",
    siteName: RESTAURANT.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${youngSerif.variable} ${hankenGrotesk.variable} ${anekOdia.variable}`}
    >
      <body className="bg-charcoal text-rice antialiased selection:bg-saffron selection:text-charcoal">
        <AnimationProvider>
          <SmoothScroll />
          {children}
        </AnimationProvider>
      </body>
    </html>
  );
}
