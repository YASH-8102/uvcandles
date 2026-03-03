"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Product, formatPrice } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
    >
      <Link href={`/shop/${product.slug}`} className="group block">
        <div className="overflow-hidden rounded-2xl border border-blush-pink/30 bg-white shadow-sm transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-lg group-hover:shadow-blush-pink/20">
          {/* Image area */}
          <div
            className={`flex aspect-square items-center justify-center bg-gradient-to-br ${product.gradient}`}
          >
            <span className="text-7xl transition-transform duration-300 group-hover:scale-110">
              {product.emoji}
            </span>
          </div>
          {/* Info */}
          <div className="p-4 sm:p-5">
            <h3 className="font-serif text-lg text-charcoal">
              {product.name}
            </h3>
            <p className="mt-1 font-hand text-base text-deep-rose">
              {product.subtitle}
            </p>
            <p className="mt-2 text-sm text-warm-gray line-clamp-2">
              {product.description}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className="inline-block rounded-full bg-blush-pink/20 px-4 py-1.5 text-xs font-semibold text-deep-rose">
                {formatPrice(product.price)}
              </span>
              <span className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full bg-deep-rose/10 px-4 py-2 text-xs font-medium text-deep-rose transition-colors duration-200 group-hover:bg-deep-rose group-hover:text-white">
                Add to Cart
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
