# Biryani Adda — The Art of Dum

Editorial restaurant website for **Biryani Adda** (NH-16 Side, Near Joy Opticals, Jaraka, Odisha 755008).

## Tech Stack
- **Next.js 15** (App Router, React 19, TypeScript strict mode)
- **Tailwind CSS v4**
- **GSAP + ScrollTrigger** & **Lenis** (with `prefers-reduced-motion` support)
- **Lucide Icons**

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build
```bash
npm run build
npm run start
```

## Updating Restaurant Content

All business details, menu items, gallery images, and reviews live in `src/data/`:

- `src/data/restaurant.ts` — Address, coordinates, phone/WhatsApp (`+91 70086 81185`), Instagram, opening time (`openingTime`), and FSSAI number (`fssai`).
  - Once the owner confirms opening time and FSSAI number, replace `null` in `openingTime` and `fssai`.
- `src/data/menu.ts` — Complete 14-category menu (`MENU_CATEGORIES` and `MENU_ITEMS`). Edit prices, availability (`available: true/false`), or featured status without touching UI components.
- `src/data/gallery.ts` — Gallery photography and captions. Replace Unsplash URLs with local files in `public/images/gallery/` when real restaurant exterior/interior photos are ready.
- `src/data/reviews.ts` — Add genuine Google customer reviews here; the Reviews section automatically renders once `REVIEWS` has items.

## Image Asset Guide

- Logo: `public/logo/biryani-adda-logo.jpeg`
- Recommended folders for owner-supplied photography:
  - `public/images/hero/`
  - `public/images/dishes/`
  - `public/images/gallery/`
  - `public/images/restaurant/` (exterior & interior shots)

## Deployment

1. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your live domain.
2. Deploy to **Vercel** (`vercel --prod`) or any Node.js host running `npm run build && npm run start`.
