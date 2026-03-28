"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { getProductBySlug, products, formatPrice, scents } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import { DetailGallery } from "@/components/ImageGallery";

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const product = getProductBySlug(slug);
  const [qty, setQty] = useState(1);
  const [selectedScent, setSelectedScent] = useState<string | null>(null);

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center px-4 pt-24 sm:pt-28">
        <div className="text-center">
          <span className="text-5xl">🕯️</span>
          <h1 className="mt-4 font-serif text-2xl text-charcoal">
            Product Not Found
          </h1>
          <Link
            href="/shop"
            className="mt-4 inline-block rounded-full bg-amber-gold px-6 py-2 text-sm font-medium text-white"
          >
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  const scentName = selectedScent || product.availableScents[0];
  const whatsappMsg = encodeURIComponent(
    `Hi! I'd like to order the ${product.name} (${formatPrice(product.price)}) — Scent: ${scentName} x${qty}.`
  );

  return (
    <main className="min-h-screen pt-24 pb-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Breadcrumb */}
        <div className="mb-6 text-sm text-warm-gray sm:mb-8">
          <Link href="/" className="transition-colors hover:text-amber-gold">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link
            href="/shop"
            className="transition-colors hover:text-amber-gold"
          >
            Shop
          </Link>
          <span className="mx-2">/</span>
          <span className="text-charcoal">{product.name}</span>
        </div>

        {/* Product detail */}
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Image gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <DetailGallery
              images={product.images}
              emoji={product.emoji}
              gradient={product.gradient}
              alt={product.name}
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h1 className="font-serif text-2xl text-charcoal sm:text-3xl md:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-3xl font-semibold text-amber-gold">
              {formatPrice(product.price)}
            </p>
            {product.mrp !== product.price && (
              <p className="mt-1 text-sm text-warm-gray">
                MRP: <span className="line-through">{formatPrice(product.mrp)}</span>
              </p>
            )}

            <p className="mt-6 font-light leading-relaxed text-warm-gray">
              {product.description}
            </p>

            {/* Scent selector */}
            <div className="mt-6 border-t border-pale-gold pt-6">
              <span className="text-sm font-medium text-charcoal">Select Scent</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.availableScents.map((scentName) => {
                  const scentData = scents.find((s) => s.name === scentName);
                  const isSelected = selectedScent === scentName || (!selectedScent && scentName === product.availableScents[0]);
                  return (
                    <button
                      key={scentName}
                      onClick={() => setSelectedScent(scentName)}
                      className={`min-h-[36px] rounded-full px-4 py-2 text-sm transition-all ${
                        isSelected
                          ? "bg-amber-gold text-white shadow-sm"
                          : "border border-pale-gold bg-white text-charcoal hover:border-amber-gold"
                      }`}
                    >
                      {scentData?.icon} {scentName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Details */}
            <div className="mt-6 space-y-3 border-t border-pale-gold pt-6">
              <div className="flex justify-between text-sm">
                <span className="text-warm-gray">Weight</span>
                <span className="font-medium text-charcoal">
                  {product.weight}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-warm-gray">Category</span>
                <span className="font-medium text-charcoal capitalize">
                  {product.category} candle
                </span>
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-6 flex items-center gap-4">
              <span className="text-sm text-warm-gray">Quantity:</span>
              <div className="flex items-center rounded-full border border-pale-gold">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="min-h-[44px] min-w-[44px] px-4 py-2 text-charcoal transition-colors hover:text-amber-gold"
                >
                  −
                </button>
                <span className="min-w-[2rem] text-center font-medium text-charcoal">
                  {qty}
                </span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="min-h-[44px] min-w-[44px] px-4 py-2 text-charcoal transition-colors hover:text-amber-gold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
              <button className="flex-1 min-h-[44px] rounded-full bg-amber-gold px-8 py-3 font-medium text-white transition-all hover:bg-charcoal hover:shadow-lg">
                Add to Cart
              </button>
              <a
                href={`https://wa.me/919999999999?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-1 min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#25D366] px-8 py-3 font-medium text-[#25D366] transition-all hover:bg-[#25D366] hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  width={18}
                  height={18}
                  fill="currentColor"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Order on WhatsApp
              </a>
            </div>

            {/* Trust badges */}
            <div className="mt-8 flex flex-wrap gap-3 border-t border-pale-gold pt-6">
              {[
                { emoji: "🌿", text: "100% Soy Wax" },
                { emoji: "✋", text: "Handcrafted" },
                { emoji: "🌍", text: "Eco-Friendly" },
                { emoji: "🌸", text: "Premium Scented" },
              ].map((badge, i) => (
                <span
                  key={i}
                  className="flex items-center gap-1.5 rounded-full bg-pale-gold/40 px-3 py-1.5 text-xs text-charcoal"
                >
                  {badge.emoji} {badge.text}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related products */}
        <section className="mt-16 sm:mt-24">
          <h2 className="mb-6 text-center font-serif text-lg text-charcoal sm:mb-8 sm:text-2xl">
            You May Also Like
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
