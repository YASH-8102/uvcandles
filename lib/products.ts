export interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  mrp: number;
  category: "jar" | "figurine";
  weight: string;
  availableScents: string[];
  emoji: string;
  gradient: string;
  images: string[];
}

export interface Scent {
  name: string;
  icon: string;
  mood: string;
}

export const scents: Scent[] = [
  { name: "Velvet Rose", icon: "🌹", mood: "Floral • Romantic" },
  { name: "Vanilla Cream Dream", icon: "🍦", mood: "Sweet • Warm" },
  { name: "Oudh Royale", icon: "🪵", mood: "Woody • Premium" },
  { name: "Coffee Comfort", icon: "☕", mood: "Rich • Cozy" },
  { name: "Silent Night Blossom", icon: "🌙", mood: "Calming • Elegant" },
];

export const products: Product[] = [
  {
    id: 1,
    name: "Twin Heart Jar",
    slug: "twin-heart-jar",
    description:
      "Scented soy wax jar candle topped with pink & white hearts. Perfect for gifting & elegant home decor.",
    price: 599,
    mrp: 499,
    category: "jar",
    weight: "150g",
    availableScents: ["Velvet Rose", "Vanilla Cream Dream", "Silent Night Blossom"],
    emoji: "💕",
    gradient: "from-pale-gold to-soft-peach",
    images: ["/products/twin-heart-jar.jpg", "/products/twin-heart-jar-2.jpg"],
  },
  {
    id: 2,
    name: "Bloom Jar",
    slug: "bloom-jar",
    description:
      "Soy wax jar with a delicate flower design on top. Elegantly scented. A beautiful decorative statement.",
    price: 599,
    mrp: 499,
    category: "jar",
    weight: "150g",
    availableScents: ["Velvet Rose", "Vanilla Cream Dream", "Silent Night Blossom"],
    emoji: "🌸",
    gradient: "from-soft-peach to-blush-pink",
    images: ["/products/bloom-jar.jpg"],
  },
  {
    id: 3,
    name: "Rose Teddy",
    slug: "rose-teddy",
    description:
      "Rose-texture teddy bear holding a heart. Handcrafted soy wax. Available in blush pink & ivory white.",
    price: 549,
    mrp: 499,
    category: "figurine",
    weight: "150g",
    availableScents: ["Velvet Rose", "Coffee Comfort", "Oudh Royale"],
    emoji: "🧸",
    gradient: "from-pale-gold to-blush-pink",
    images: ["/products/rose-teddy.jpg", "/products/rose-teddy-white.jpg"],
  },
  {
    id: 4,
    name: "Bubble Bliss",
    slug: "bubble-bliss",
    description:
      "Smooth bubble ball candle. Modern, minimal, elegant decor piece. Pure soy wax.",
    price: 499,
    mrp: 499,
    category: "figurine",
    weight: "150g",
    availableScents: ["Oudh Royale", "Coffee Comfort", "Vanilla Cream Dream"],
    emoji: "🫧",
    gradient: "from-soft-gold to-soft-peach",
    images: ["/products/bubble-bliss.jpg"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(price: number): string {
  return `₹${price}`;
}
