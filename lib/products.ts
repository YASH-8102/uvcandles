export interface Product {
  id: number;
  name: string;
  slug: string;
  subtitle: string;
  description: string;
  price: number;
  category: "jar" | "figurine";
  scent: string;
  weight: string;
  burnTime: string;
  emoji: string;
  gradient: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Twin Heart Jar",
    slug: "twin-heart-jar",
    subtitle: "Scented Soy Jar Candle",
    description:
      "Scented soy wax jar candle topped with pink & white hearts. Perfect for gifting & home decor.",
    price: 599,
    category: "jar",
    scent: "French Vanilla",
    weight: "220g",
    burnTime: "30+ hours",
    emoji: "💕",
    gradient: "from-soft-peach to-blush-pink",
  },
  {
    id: 2,
    name: "Bloom Jar",
    slug: "bloom-jar",
    subtitle: "Scented Soy Jar Candle",
    description:
      "Soy wax jar with a delicate flower design on top. Elegantly scented. A beautiful decorative piece.",
    price: 599,
    category: "jar",
    scent: "Rose Garden",
    weight: "220g",
    burnTime: "30+ hours",
    emoji: "🌸",
    gradient: "from-blush-pink to-rose-petal",
  },
  {
    id: 3,
    name: "Rose Teddy",
    slug: "rose-teddy",
    subtitle: "Decorative Soy Candle",
    description:
      "Rose-textured teddy bear holding a heart. Available in blush pink & ivory white. Handcrafted soy wax.",
    price: 549,
    category: "figurine",
    scent: "Lavender",
    weight: "180g",
    burnTime: "Decorative",
    emoji: "🧸",
    gradient: "from-lavender to-blush-pink",
  },
  {
    id: 4,
    name: "Bubble Bliss",
    slug: "bubble-bliss",
    subtitle: "Decorative Soy Candle",
    description:
      "Smooth bubble ball candle. Modern, minimal, statement decor piece. Pure soy wax.",
    price: 499,
    category: "figurine",
    scent: "Ocean Breeze",
    weight: "160g",
    burnTime: "Decorative",
    emoji: "🫧",
    gradient: "from-golden-honey to-soft-peach",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function formatPrice(price: number): string {
  return `₹${price}`;
}
