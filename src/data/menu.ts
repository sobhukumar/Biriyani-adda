export type FoodType = "veg" | "non-veg" | "egg" | "neutral";

export type MenuCollectionId = "biryani-rice" | "starters";

export interface MenuItem {
  id: string;
  name: string;
  price: number | null;
  foodType: FoodType;
  available: boolean;
  description?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  collection: MenuCollectionId;
  categoryNumber: number;
  image: string;
  imageAlt: string;
  description: string;
  note?: string;
  items: MenuItem[];
}

export interface MenuCollectionInfo {
  id: MenuCollectionId;
  eyebrow: string;
  title: string;
  description: string;
}

export const MENU_COLLECTIONS: MenuCollectionInfo[] = [
  {
    id: "biryani-rice",
    eyebrow: "Collection A · 01 to 09",
    title: "THE BIRYANI & RICE COLLECTION",
    description:
      "Slow-sealed dum biryanis, fragrant fried rice, and traditional accompaniments prepared fresh at our Jaraka kitchen.",
  },
  {
    id: "starters",
    eyebrow: "Collection B · 10 to 19",
    title: "THE STARTERS COLLECTION",
    description:
      "Hot soups, crisp Chinese starters, sizzling platters, fresh salads, and chilled beverages.",
  },
];

export const MENU_DATA: MenuCategory[] = [
  // COLLECTION A — BIRYANI & RICE (01–09)
  {
    id: "veg-biryani",
    title: "Veg Biryani",
    collection: "biryani-rice",
    categoryNumber: 1,
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Aromatic vegetarian biryani spices and herbs",
    description: "Aromatic vegetarian biryani selections",
    items: [
      { id: "veg-dum-half", name: "Veg Dum Biryani - Half", price: 110, foodType: "veg", available: true },
      { id: "veg-dum-full", name: "Veg Dum Biryani - Full", price: 170, foodType: "veg", available: true },
      { id: "paneer-biryani-half", name: "Paneer Biryani - Half", price: 140, foodType: "veg", available: true },
      { id: "paneer-biryani-full", name: "Paneer Biryani - Full", price: 200, foodType: "veg", available: true },
      { id: "mushroom-biryani-half", name: "Mushroom Biryani - Half", price: 150, foodType: "veg", available: true },
      { id: "mushroom-biryani-full", name: "Mushroom Biryani - Full", price: 210, foodType: "veg", available: true },
      { id: "veg-65-biryani-half", name: "Veg 65 Biryani - Half", price: 120, foodType: "veg", available: true },
      { id: "veg-65-biryani-full", name: "Veg 65 Biryani - Full", price: 175, foodType: "veg", available: true },
      { id: "veg-zafrani-biryani-half", name: "Veg Zafrani Biryani - Half", price: 170, foodType: "veg", available: true },
      { id: "veg-zafrani-biryani-full", name: "Veg Zafrani Biryani - Full", price: 220, foodType: "veg", available: true },
    ],
  },
  {
    id: "chicken-biryani",
    title: "Chicken Biryani",
    collection: "biryani-rice",
    categoryNumber: 2,
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Chicken Hyderabadi Dum Biryani garnished with herbs",
    description: "Hyderabadi dum, Mughlai, Zafrani, and house-special chicken biryanis",
    items: [
      { id: "chicken-hyderabadi-half", name: "Chicken Hyderabadi Dum Biryani - Half", price: 140, foodType: "non-veg", available: true },
      { id: "chicken-hyderabadi-full", name: "Chicken Hyderabadi Dum Biryani - Full", price: 240, foodType: "non-veg", available: true },
      { id: "mughlai-chicken-biryani", name: "Mughlai Chicken Biryani", price: 270, foodType: "non-veg", available: true },
      { id: "chicken-zafrani-biryani", name: "Chicken Zafrani Biryani", price: 300, foodType: "non-veg", available: true },
      { id: "chicken-65-biryani", name: "Chicken 65 Biryani", price: 170, foodType: "non-veg", available: true },
      { id: "chicken-fry-piece-biryani", name: "Chicken Fry Piece Biryani", price: 190, foodType: "non-veg", available: true },
      { id: "disha-special-chicken-biryani", name: "Disha Special Chicken Biryani", price: 300, foodType: "non-veg", available: true },
    ],
  },
  {
    id: "mutton-biryani",
    title: "Mutton Biryani",
    collection: "biryani-rice",
    categoryNumber: 3,
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Rich Mutton Hyderabadi Dum Biryani",
    description: "Slow-cooked mutton biryanis in Hyderabadi, Fry Piece, and Mughlai styles",
    items: [
      { id: "mutton-hyderabadi-half", name: "Mutton Hyderabadi Dum Biryani - Half", price: 220, foodType: "non-veg", available: true },
      { id: "mutton-hyderabadi-full", name: "Mutton Hyderabadi Dum Biryani - Full", price: 340, foodType: "non-veg", available: true },
      { id: "mutton-fry-piece-half", name: "Mutton Fry Piece Biryani - Half", price: 210, foodType: "non-veg", available: true },
      { id: "mutton-fry-piece-full", name: "Mutton Fry Piece Biryani - Full", price: 330, foodType: "non-veg", available: true },
      { id: "mutton-mughlai-half", name: "Mutton Mughlai Biryani - Half", price: 230, foodType: "non-veg", available: true },
      { id: "mutton-mughlai-full", name: "Mutton Mughlai Biryani - Full", price: 350, foodType: "non-veg", available: true },
      { id: "disha-special-mutton-biryani", name: "Disha Special Mutton Biryani", price: 450, foodType: "non-veg", available: true },
    ],
  },
  {
    id: "fish-egg-biryani",
    title: "Fish & Egg Biryani",
    collection: "biryani-rice",
    categoryNumber: 4,
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Spiced Indian fish and egg rice preparation",
    description: "Classic fish biryani and egg biryani",
    items: [
      { id: "fish-biryani", name: "Fish Biryani", price: 340, foodType: "non-veg", available: true },
      { id: "egg-biryani", name: "Egg Biryani", price: 120, foodType: "egg", available: true },
    ],
  },
  {
    id: "prawn-biryani",
    title: "Prawn Biryani",
    collection: "biryani-rice",
    categoryNumber: 5,
    image:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Coastal spiced prawn rice dish",
    description: "Prawn 65, Fry Piece, and Mughlai prawn biryanis",
    items: [
      { id: "prawn-65-biryani", name: "Prawn 65 Biryani", price: 300, foodType: "non-veg", available: true },
      { id: "prawn-fry-piece-biryani", name: "Prawn Fry Piece Biryani", price: 280, foodType: "non-veg", available: true },
      { id: "prawn-mughlai-biryani", name: "Prawn Mughlai Biryani", price: 300, foodType: "non-veg", available: true },
    ],
  },
  {
    id: "veg-fried-rice",
    title: "Veg Fried Rice",
    collection: "biryani-rice",
    categoryNumber: 6,
    image:
      "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Wok-tossed vegetable fried rice",
    description: "Classic and Schezwan-style vegetarian fried rice",
    items: [
      { id: "veg-fried-rice", name: "Veg Fried Rice", price: 90, foodType: "veg", available: true },
      { id: "veg-schezwan-fried-rice", name: "Veg Schezwan Fried Rice", price: 100, foodType: "veg", available: true },
      { id: "paneer-fried-rice", name: "Paneer Fried Rice", price: 120, foodType: "veg", available: true },
      { id: "paneer-schezwan-fried-rice", name: "Paneer Schezwan Fried Rice", price: 130, foodType: "veg", available: true },
      { id: "mushroom-fried-rice", name: "Mushroom Fried Rice", price: 130, foodType: "veg", available: true },
      { id: "schezwan-mushroom-fried-rice", name: "Schezwan Mushroom Fried Rice", price: 140, foodType: "veg", available: true },
      { id: "corn-fried-rice", name: "Corn Fried Rice", price: 120, foodType: "veg", available: true },
      { id: "schezwan-corn-fried-rice", name: "Schezwan Corn Fried Rice", price: 130, foodType: "veg", available: true },
    ],
  },
  {
    id: "fried-rice-chicken-egg",
    title: "Fried Rice: Chicken / Egg",
    collection: "biryani-rice",
    categoryNumber: 7,
    image:
      "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Chicken and egg fried rice bowl",
    description: "Chicken and egg fried rice in classic and Schezwan flavours",
    items: [
      { id: "chicken-fried-rice", name: "Chicken Fried Rice", price: 130, foodType: "non-veg", available: true },
      { id: "chicken-schezwan-fried-rice", name: "Chicken Schezwan Fried Rice", price: 150, foodType: "non-veg", available: true },
      { id: "egg-fried-rice", name: "Egg Fried Rice", price: 110, foodType: "egg", available: true },
      { id: "egg-schezwan-fried-rice", name: "Egg Schezwan Fried Rice", price: 130, foodType: "egg", available: true },
    ],
  },
  {
    id: "extra",
    title: "Extra",
    collection: "biryani-rice",
    categoryNumber: 8,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Extra rice and boiled egg add-ons",
    description: "Add-ons for your biryani plate",
    items: [
      { id: "boiled-egg", name: "Boiled Egg", price: 20, foodType: "egg", available: true },
      { id: "extra-biryani-rice", name: "Extra Biryani Rice", price: 30, foodType: "veg", available: true },
    ],
  },
  {
    id: "extras-sides",
    title: "Extras / Sides",
    collection: "biryani-rice",
    categoryNumber: 9,
    image:
      "https://images.unsplash.com/photo-1742599361498-79824d24e355?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Traditional biryani sides and gravy accompaniments",
    description: "Accompaniments served alongside biryani",
    note: "Prices for these items are to be confirmed at the counter.",
    items: [
      { id: "side-raita", name: "Raita", price: null, foodType: "veg", available: true },
      { id: "side-salad", name: "Salad", price: null, foodType: "veg", available: true },
      { id: "side-pickle", name: "Pickle", price: null, foodType: "veg", available: true },
      { id: "side-gravy", name: "Gravy", price: null, foodType: "neutral", available: true },
    ],
  },

  // COLLECTION B — STARTERS (10–19)
  {
    id: "soup-veg",
    title: "Soup: Veg",
    collection: "starters",
    categoryNumber: 10,
    image:
      "https://images.unsplash.com/photo-1679542205038-31acae04151a?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Hot vegetarian soup in a ceramic bowl",
    description: "Steaming vegetarian soups",
    items: [
      { id: "veg-hot-sour-soup", name: "Veg Hot & Sour Soup", price: 90, foodType: "veg", available: true },
      { id: "veg-manchow-soup", name: "Veg Manchow Soup", price: 90, foodType: "veg", available: true },
      { id: "veg-dragon-soup", name: "Veg Dragon Soup", price: 90, foodType: "veg", available: true },
      { id: "veg-sweet-corn-soup", name: "Veg Sweet Corn Soup", price: 90, foodType: "veg", available: true },
      { id: "veg-clear-soup", name: "Veg Clear Soup", price: 90, foodType: "veg", available: true },
    ],
  },
  {
    id: "soup-non-veg",
    title: "Soup: Non Veg",
    collection: "starters",
    categoryNumber: 11,
    image:
      "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Hot chicken soup broth",
    description: "Hearty chicken soups",
    items: [
      { id: "chicken-manchow-soup", name: "Chicken Manchow Soup", price: 110, foodType: "non-veg", available: true },
      { id: "chicken-hot-sour-soup", name: "Chicken Hot & Sour Soup", price: 110, foodType: "non-veg", available: true },
      { id: "chicken-clear-soup", name: "Chicken Clear Soup", price: 120, foodType: "non-veg", available: true },
      { id: "chicken-dragon-soup", name: "Chicken Dragon Soup", price: 130, foodType: "non-veg", available: true },
      { id: "chicken-sweet-corn-soup", name: "Chicken Sweet Corn Soup", price: 100, foodType: "non-veg", available: true },
    ],
  },
  {
    id: "chinese-veg-starter",
    title: "Chinese Veg Starter",
    collection: "starters",
    categoryNumber: 12,
    image:
      "https://images.unsplash.com/photo-1737141499784-3d61670ec870?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Spiced paneer and vegetarian starter platter",
    description: "Paneer, mushroom, gobi, baby corn, and crispy veg starters",
    note: '"Walk Touch Baby Corn" is listed as printed on the menu poster pending owner confirmation.',
    items: [
      { id: "veg-manchurian", name: "Veg Manchurian", price: 140, foodType: "veg", available: true },
      { id: "gobi-65", name: "Gobi 65", price: 150, foodType: "veg", available: true },
      { id: "chilli-gobi", name: "Chilli Gobi", price: 160, foodType: "veg", available: true },
      { id: "gobi-manchurian", name: "Gobi Manchurian", price: 160, foodType: "veg", available: true },
      { id: "honey-chilli-potato", name: "Honey Chilli Potato", price: 170, foodType: "veg", available: true },
      { id: "chilli-potato", name: "Chilli Potato", price: 180, foodType: "veg", available: true },
      { id: "hong-kong-paneer", name: "Hong Kong Paneer", price: 200, foodType: "veg", available: true },
      { id: "paneer-manchurian", name: "Paneer Manchurian", price: 200, foodType: "veg", available: true },
      { id: "paneer-65", name: "Paneer 65", price: 200, foodType: "veg", available: true },
      { id: "paneer-pakoda", name: "Paneer Pakoda", price: 190, foodType: "veg", available: true },
      { id: "schezwan-paneer", name: "Schezwan Paneer", price: 230, foodType: "veg", available: true },
      { id: "chilli-paneer", name: "Chilli Paneer", price: 200, foodType: "veg", available: true },
      { id: "mushroom-manchurian", name: "Mushroom Manchurian", price: 200, foodType: "veg", available: true },
      { id: "mushroom-65", name: "Mushroom 65", price: 220, foodType: "veg", available: true },
      { id: "mushroom-salt-pepper", name: "Mushroom Salt & Pepper", price: 230, foodType: "veg", available: true },
      { id: "schezwan-mushroom", name: "Schezwan Mushroom", price: 250, foodType: "veg", available: true },
      { id: "chilli-mushroom", name: "Chilli Mushroom", price: 190, foodType: "veg", available: true },
      { id: "crispy-corn", name: "Crispy Corn", price: 150, foodType: "veg", available: true },
      { id: "walk-touch-baby-corn", name: "Walk Touch Baby Corn", price: 160, foodType: "veg", available: true },
      { id: "chilly-baby-corn", name: "Chilly Baby Corn", price: 170, foodType: "veg", available: true },
      { id: "baby-corn-manchurian", name: "Baby Corn Manchurian", price: 150, foodType: "veg", available: true },
      { id: "french-fries", name: "French Fries", price: 120, foodType: "veg", available: true },
      { id: "paneer-delite", name: "Paneer Delite", price: 170, foodType: "veg", available: true },
    ],
  },
  {
    id: "chinese-starter-chicken-egg",
    title: "Chinese Starter: Chicken / Egg",
    collection: "starters",
    categoryNumber: 13,
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Savory chicken and egg starter plate",
    description: "Crispy chicken, wings, lollypops, and egg starters",
    note: '"Chicken Tia Pai" and "Chicken Pakoda (Boneless)" are listed pending final owner confirmation.',
    items: [
      { id: "chicken-pakoda", name: "Chicken Pakoda", price: 130, foodType: "non-veg", available: true },
      { id: "chicken-manchurian", name: "Chicken Manchurian", price: 180, foodType: "non-veg", available: true },
      { id: "chilly-chicken-boneless", name: "Chilly Chicken (Boneless)", price: 170, foodType: "non-veg", available: true },
      { id: "chilly-chicken-bone", name: "Chilly Chicken (With Bone)", price: 160, foodType: "non-veg", available: true },
      { id: "chicken-65", name: "Chicken 65", price: 210, foodType: "non-veg", available: true },
      { id: "chicken-555", name: "Chicken 555", price: 200, foodType: "non-veg", available: true },
      { id: "dragon-chicken", name: "Dragon Chicken", price: 230, foodType: "non-veg", available: true },
      { id: "chicken-lollypop", name: "Chicken Lollypop", price: 220, foodType: "non-veg", available: true },
      { id: "chicken-drum-stick", name: "Chicken Drum Stick", price: 190, foodType: "non-veg", available: true },
      { id: "pepper-chicken", name: "Pepper Chicken", price: 210, foodType: "non-veg", available: true },
      { id: "schezwan-chicken-dry", name: "Schezwan Chicken Dry", price: 240, foodType: "non-veg", available: true },
      { id: "chilli-garlic-wings", name: "Chilli Garlic Wings", price: 210, foodType: "non-veg", available: true },
      { id: "crispy-fried-wings", name: "Crispy Fried Wings", price: 230, foodType: "non-veg", available: true },
      { id: "crispy-fried-chicken", name: "Crispy Fried Chicken", price: 230, foodType: "non-veg", available: true },
      { id: "honey-chilli-chicken", name: "Honey Chilli Chicken", price: 240, foodType: "non-veg", available: true },
      { id: "chicken-tia-pai", name: "Chicken Tia Pai", price: 240, foodType: "non-veg", available: true },
      { id: "sesame-chicken", name: "Sesame Chicken", price: 230, foodType: "non-veg", available: true },
      { id: "garlic-chicken", name: "Garlic Chicken", price: 240, foodType: "non-veg", available: true },
      { id: "butter-garlic-chicken", name: "Butter Garlic Chicken", price: 250, foodType: "non-veg", available: true },
      { id: "chilli-egg", name: "Chilli Egg", price: 140, foodType: "egg", available: true },
      { id: "egg-manchurian", name: "Egg Manchurian", price: 130, foodType: "egg", available: true },
      { id: "egg-65", name: "Egg 65", price: 150, foodType: "egg", available: true },
      { id: "chicken-pakoda-boneless", name: "Chicken Pakoda (Boneless)", price: 200, foodType: "non-veg", available: true },
    ],
  },
  {
    id: "chinese-veg-sizzler",
    title: "Chinese Veg Sizzler",
    collection: "starters",
    categoryNumber: 14,
    image:
      "https://images.unsplash.com/photo-1724024700151-40a132fa12c2?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Hot vegetarian sizzler platter",
    description: "Vegetarian sizzlers served hot",
    items: [
      { id: "veg-manchurian-sizzler", name: "Veg Manchurian Sizzler", price: 150, foodType: "veg", available: true },
      { id: "chilli-mushroom-sizzler", name: "Chilli Mushroom Sizzler", price: 200, foodType: "veg", available: true },
      { id: "hong-kong-paneer-sizzler", name: "Hong Kong Paneer Sizzler", price: 210, foodType: "veg", available: true },
      { id: "babycorn-manchurian-sizzler", name: "Babycorn Manchurian Sizzler", price: 170, foodType: "veg", available: true },
      { id: "paneer-65-sizzler", name: "Paneer 65 Sizzler", price: 210, foodType: "veg", available: true },
      { id: "chilli-gobi-sizzler", name: "Chilli Gobi Sizzler", price: 180, foodType: "veg", available: true },
      { id: "mushroom-65-sizzler", name: "Mushroom 65 Sizzler", price: 230, foodType: "veg", available: true },
      { id: "schezwan-paneer-sizzler", name: "Schezwan Paneer Sizzler", price: 230, foodType: "veg", available: true },
      { id: "honey-chilli-potato-sizzler", name: "Honey Chilli Potato Sizzler", price: 180, foodType: "veg", available: true },
      { id: "paneer-delite-sizzler", name: "Paneer Delite Sizzler", price: 240, foodType: "veg", available: true },
    ],
  },
  {
    id: "chinese-non-veg-sizzler",
    title: "Chinese Non Veg Sizzler",
    collection: "starters",
    categoryNumber: 15,
    image:
      "https://images.unsplash.com/photo-1698714242262-95f4e59877b5?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Sizzling non-vegetarian platter",
    description: "Chicken, egg, fish, and prawn sizzlers",
    items: [
      { id: "schezwan-chicken-sizzler", name: "Schezwan Chicken Sizzler", price: 260, foodType: "non-veg", available: true },
      { id: "chicken-manchurian-sizzler", name: "Chicken Manchurian Sizzler", price: 210, foodType: "non-veg", available: true },
      { id: "chilli-chicken-sizzler", name: "Chilli Chicken Sizzler", price: 200, foodType: "non-veg", available: true },
      { id: "chilli-garlic-wings-sizzler", name: "Chilli Garlic Wings Sizzler", price: 230, foodType: "non-veg", available: true },
      { id: "fish-65-sizzler", name: "Fish 65 Sizzler", price: 250, foodType: "non-veg", available: true },
      { id: "fish-chilli-mustard-sizzler", name: "Fish Chilli Mustard Sizzler", price: 270, foodType: "non-veg", available: true },
      { id: "schezwan-fish-sizzler", name: "Schezwan Fish Sizzler", price: 270, foodType: "non-veg", available: true },
      { id: "chilli-egg-sizzler", name: "Chilli Egg Sizzler", price: 140, foodType: "egg", available: true },
      { id: "egg-manchurian-sizzler", name: "Egg Manchurian Sizzler", price: 130, foodType: "egg", available: true },
      { id: "egg-65-sizzler", name: "Egg 65 Sizzler", price: 160, foodType: "egg", available: true },
      { id: "schezwan-prawns-sizzler", name: "Schezwan Prawns Sizzler", price: 270, foodType: "non-veg", available: true },
      { id: "honey-chilli-prawns-sizzler", name: "Honey Chilli Prawns Sizzler", price: 280, foodType: "non-veg", available: true },
    ],
  },
  {
    id: "salads",
    title: "Salads",
    collection: "starters",
    categoryNumber: 16,
    image:
      "https://images.unsplash.com/photo-1686225143293-b2c466cee3d0?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Fresh green salad bowl",
    description: "Fresh salads, raita, and crispy papad",
    items: [
      { id: "green-salad", name: "Green Salad", price: 70, foodType: "veg", available: true },
      { id: "cucumber-salad", name: "Cucumber Salad", price: 50, foodType: "veg", available: true },
      { id: "special-raita", name: "Special Raita", price: 40, foodType: "veg", available: true },
      { id: "masala-papad", name: "Masala Papad", price: 40, foodType: "veg", available: true },
      { id: "fry-papad", name: "Fry Papad", price: 30, foodType: "veg", available: true },
    ],
  },
  {
    id: "chinese-starter-fish",
    title: "Chinese Starter: Fish",
    collection: "starters",
    categoryNumber: 17,
    image:
      "https://images.unsplash.com/photo-1577193459085-2da60ca7fd77?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Crispy pan-seared fish starter",
    description: "Crispy fish starters in chilly, Schezwan, and mustard styles",
    items: [
      { id: "fish-65", name: "Fish 65", price: 250, foodType: "non-veg", available: true },
      { id: "chilly-fish", name: "Chilly Fish", price: 260, foodType: "non-veg", available: true },
      { id: "fish-manchurian", name: "Fish Manchurian", price: 240, foodType: "non-veg", available: true },
      { id: "schezwan-fish-dry", name: "Schezwan Fish Dry", price: 270, foodType: "non-veg", available: true },
      { id: "chilly-mustard-fish", name: "Chilly Mustard Fish", price: 270, foodType: "non-veg", available: true },
      { id: "hong-kong-fish", name: "Hong Kong Fish", price: 280, foodType: "non-veg", available: true },
    ],
  },
  {
    id: "chinese-starter-prawns",
    title: "Chinese Starter: Prawns",
    collection: "starters",
    categoryNumber: 18,
    image:
      "https://images.unsplash.com/photo-1695960682129-d35477676196?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Savory cooked seafood starter",
    description: "Prawn 65, Salt & Pepper, Bali Prawn, and honey chilli prawns",
    items: [
      { id: "prawn-65", name: "Prawn 65", price: 250, foodType: "non-veg", available: true },
      { id: "chilli-prawn", name: "Chilli Prawn", price: 260, foodType: "non-veg", available: true },
      { id: "prawn-manchurian", name: "Prawn Manchurian", price: 240, foodType: "non-veg", available: true },
      { id: "schezwan-prawn-dry", name: "Schezwan Prawn Dry", price: 270, foodType: "non-veg", available: true },
      { id: "hong-kong-prawn", name: "Hong Kong Prawn", price: 290, foodType: "non-veg", available: true },
      { id: "prawn-salt-pepper", name: "Prawn Salt & Pepper", price: 350, foodType: "non-veg", available: true },
      { id: "loose-prawn", name: "Loose Prawn", price: 290, foodType: "non-veg", available: true },
      { id: "bali-prawn", name: "Bali Prawn", price: 350, foodType: "non-veg", available: true },
      { id: "honey-chilli-prawn", name: "Honey Chilli Prawn", price: 270, foodType: "non-veg", available: true },
    ],
  },
  {
    id: "soft-drinks",
    title: "Soft Drinks",
    collection: "starters",
    categoryNumber: 19,
    image:
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=1000&q=80",
    imageAlt: "Chilled lime soda and refreshing beverages",
    description: "Chilled sodas, cold drinks, and bottled water",
    note: "Two Water Bottle entries are preserved as listed on the menu poster pending size confirmation.",
    items: [
      { id: "masala-cold-drink", name: "Masala Cold Drink", price: 40, foodType: "veg", available: true },
      { id: "masala-soda", name: "Masala Soda", price: 40, foodType: "veg", available: true },
      { id: "fresh-lime-soda", name: "Fresh Lime Soda Sweet and Salty", price: 50, foodType: "veg", available: true },
      { id: "water-bottle-20", name: "Water Bottle", price: 20, foodType: "veg", available: true },
      { id: "water-bottle-10", name: "Water Bottle", price: 10, foodType: "veg", available: true },
    ],
  },
];

export const ALL_MENU_ITEMS = MENU_DATA.flatMap((category) =>
  category.items.map((item) => ({
    ...item,
    categoryId: category.id,
    categoryTitle: category.title,
    collection: category.collection,
  }))
);
