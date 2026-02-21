export const MENU_CATEGORIES = [
  {
    id: "espresso",
    name: "Espresso",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&q=85",
    items: "Single & double · Ristretto",
    description: "Our house blend and single-origin shots, pulled to order.",
    details: ["Single shot", "Double shot", "Ristretto", "Lungo", "Americano"],
  },
  {
    id: "pour-over",
    name: "Pour Over",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=85",
    items: "V60 · Chemex · Kalita",
    description: "Hand-brewed with precision. Choose your method and origin.",
    details: ["V60", "Chemex", "Kalita Wave", "AeroPress"],
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=85",
    items: "Nitro · Iced · Concentrate",
    description: "Slow-steeped for 18 hours. Smooth, low-acid, and refreshing.",
    details: ["Classic cold brew", "Nitro cold brew", "Iced pour over", "Concentrate (take home)"],
  },
  {
    id: "single-origin",
    name: "Single Origin",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=85",
    items: "Ethiopia · Colombia · Kenya",
    description: "Rotating single-origin offerings. Ask for today’s selection.",
    details: ["Ethiopia Yirgacheffe", "Colombia Huila", "Kenya AA", "Seasonal guest"],
  },
  {
    id: "pastries",
    name: "Pastries",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=85",
    items: "Fresh daily · House-baked",
    description: "Baked in-house each morning. Croissants, muffins, and seasonal treats.",
    details: ["Butter croissant", "Chocolate croissant", "Morning muffin", "Seasonal tart", "Toast & jam"],
  },
  {
    id: "merch",
    name: "Merch",
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&q=85",
    items: "Beans · Mugs · Brew gear",
    description: "Take Coffee Hub home. Whole beans, merch, and brewing equipment.",
    details: ["Whole beans (250g)", "House blend", "Single origin bags", "Ceramic mugs", "Brew gear"],
  },
] as const;

export type MenuCategory = (typeof MENU_CATEGORIES)[number];
