export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  aspect: "wide" | "tall" | "square";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "The Sealed Handi",
    caption: "Slow-steamed Hyderabadi Dum Biryani garnished with fresh herbs & saffron.",
    src: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1600&q=85",
    alt: "Close-up of aromatic dum biryani served with herbs and spices",
    aspect: "wide",
  },
  {
    id: "gal-2",
    title: "Whole Spices",
    caption: "Cardamom, cloves, cinnamon, and roasted masala blended in-house.",
    src: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1200&q=85",
    alt: "Assortment of whole and ground Indian spices used in biryani preparation",
    aspect: "tall",
  },
  {
    id: "gal-3",
    title: "Layered Craft",
    caption: "Long-grain basmati rice layered over spiced marinade before sealing.",
    src: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=85",
    alt: "Fragrant layered Indian biryani with saffron strands",
    aspect: "square",
  },
  {
    id: "gal-4",
    title: "Warm Kitchen Service",
    caption: "Prepared fresh in small batches for dine-in, drive-through, and takeaway.",
    src: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=85",
    alt: "Traditional slow-cooked Indian dish served hot",
    aspect: "square",
  },
];
