"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

const filters = [
  { label: "All", value: "all" },
  { label: "Jar Candles", value: "jar" },
  { label: "Figurine Candles", value: "figurine" },
];

export default function ShopPage() {
  const [active, setActive] = useState("all");

  const filtered =
    active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <main className="min-h-screen pt-24 pb-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center sm:mb-12"
        >
          <h1 className="font-serif text-3xl text-charcoal sm:text-4xl md:text-5xl">
            Our Collection
          </h1>
          <p className="mt-3 text-warm-gray">
            Handcrafted scented soy wax candles, made with love.
          </p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-blush-pink" />
            <span className="text-xs text-deep-rose">♥</span>
            <span className="h-px w-8 bg-blush-pink" />
          </div>
        </motion.div>

        {/* Filter pills */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-2 sm:mb-10 sm:gap-3">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setActive(f.value)}
              className={`min-h-[44px] rounded-full px-5 py-2.5 text-sm font-medium transition-all sm:px-6 ${
                active === f.value
                  ? "bg-deep-rose text-white shadow-md shadow-deep-rose/25"
                  : "border border-blush-pink/40 bg-white text-charcoal hover:border-deep-rose hover:text-deep-rose"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}
