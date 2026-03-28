"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Product, formatPrice } from "@/lib/products";
import { CardGallery } from "./ImageGallery";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
    >
      <Link href={`/shop/${product.slug}`} className="group block">
        <div className="overflow-hidden rounded-2xl border border-pale-gold/60 bg-white shadow-sm transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-lg group-hover:shadow-amber-gold/15">
          <CardGallery
            images={product.images}
            emoji={product.emoji}
            gradient={product.gradient}
            alt={product.name}
          />
          {/* Info */}
          <div className="p-4 sm:p-5">
            <h3 className="font-serif text-lg text-charcoal">
              {product.name}
            </h3>
            <p className="mt-2 text-sm text-warm-gray line-clamp-2">
              {product.description}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-lg font-semibold text-amber-gold">
                {formatPrice(product.price)}
              </span>
              <span className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full border border-amber-gold px-4 py-2 text-xs font-medium text-amber-gold transition-colors duration-200 group-hover:bg-amber-gold group-hover:text-white">
                Add to Cart
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
