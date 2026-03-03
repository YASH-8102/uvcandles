"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HeartFlameLogo } from "@/components/Logo";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

/* ─── Animation helpers ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6 },
  }),
};

/* ─── Floating decorative shapes for hero ─── */
function FloatingShapes() {
  const shapes = [
    { color: "bg-blush-pink", size: "w-64 h-64", top: "10%", left: "5%", delay: 0 },
    { color: "bg-lavender", size: "w-48 h-48", top: "60%", right: "8%", delay: 1 },
    { color: "bg-butter", size: "w-32 h-32", top: "20%", right: "15%", delay: 2 },
    { color: "bg-mint", size: "w-40 h-40", bottom: "15%", left: "12%", delay: 1.5 },
    { color: "bg-soft-peach", size: "w-24 h-24", top: "40%", left: "30%", delay: 0.8 },
    { color: "bg-rose-petal", size: "w-20 h-20", top: "15%", right: "35%", delay: 2.5 },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {shapes.map((s, i) => (
        <div
          key={i}
          className={`absolute rounded-full ${s.color} ${s.size} opacity-[0.08]`}
          style={{
            top: s.top,
            left: s.left,
            right: s.right,
            bottom: s.bottom,
            animation: `float ${6 + i}s ease-in-out infinite`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
      {/* Floating hearts */}
      {[...Array(6)].map((_, i) => (
        <div
          key={`heart-${i}`}
          className="absolute text-deep-rose opacity-[0.06]"
          style={{
            top: `${15 + i * 15}%`,
            left: `${10 + i * 16}%`,
            fontSize: `${14 + i * 4}px`,
            animation: `float-slow ${7 + i * 1.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.7}s`,
          }}
        >
          ♥
        </div>
      ))}
    </div>
  );
}

/* ─── Hero Section ─── */
function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-soft-peach/30 to-blush-pink/20">
      <FloatingShapes />
      <div className="relative z-10 px-4 text-center sm:px-6">
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible">
          <HeartFlameLogo size="small" className="mx-auto mb-6" />
        </motion.div>
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-serif text-4xl text-charcoal sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Little Joys, Handcrafted
        </motion.h1>
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mx-auto mt-4 max-w-lg text-lg text-warm-gray"
        >
          Scent Your Space, Style Your Moments
        </motion.p>
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link
            href="/shop"
            className="min-h-[44px] min-w-[44px] rounded-full bg-deep-rose px-8 py-3 font-medium text-white transition-all hover:bg-rose-petal hover:shadow-lg hover:shadow-deep-rose/25 inline-flex items-center justify-center"
          >
            Shop Collection
          </Link>
          <Link
            href="/about"
            className="min-h-[44px] min-w-[44px] rounded-full border-2 border-deep-rose px-8 py-3 font-medium text-deep-rose transition-all hover:bg-deep-rose hover:text-white inline-flex items-center justify-center"
          >
            Our Story
          </Link>
        </motion.div>
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-warm-gray"
        >
          {["100% Soy Wax", "Handcrafted", "Eco-Friendly", "Scented"].map(
            (badge, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <span className="text-xs text-deep-rose">♥</span>
                {badge}
              </span>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Scrolling Marquee ─── */
function Marquee() {
  const items = [
    "Handcrafted",
    "Soy Wax",
    "Scented",
    "Eco-Friendly",
    "Made with Love",
    "Premium",
    "Elegant",
    "Decorative",
  ];
  const repeated = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-blush-pink/30 bg-white/50 py-3 sm:py-4">
      <div
        className="flex whitespace-nowrap"
        style={{ animation: "marquee 30s linear infinite" }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            className="mx-6 font-serif text-sm text-warm-gray/60"
          >
            {item} <span className="mx-2 text-blush-pink">•</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── Featured Products ─── */
function FeaturedProducts() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader label="OUR COLLECTION" title="Crafted to Adorn" />
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-10 text-center sm:mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-medium text-deep-rose transition-colors hover:text-rose-petal"
          >
            View All Products →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Our Story ─── */
function OurStory() {
  return (
    <section className="bg-white/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-sans text-xs font-semibold uppercase tracking-[4px] text-deep-rose">
              OUR STORY
            </span>
            <h2 className="mt-3 font-serif text-3xl text-charcoal md:text-4xl">
              Handcrafted with Love
            </h2>
            <div className="mt-4 flex items-center gap-2">
              <span className="h-px w-8 bg-blush-pink" />
              <span className="text-xs text-deep-rose">♥</span>
              <span className="h-px w-8 bg-blush-pink" />
            </div>
            <p className="mt-6 leading-relaxed text-warm-gray">
              UV Candles is the creative vision of Urvashi and Vani. Every
              candle is hand-poured with 100% natural soy wax and shaped into
              elegant designs that are as beautiful to look at as they are
              wonderful to experience.
            </p>
            <p className="mt-4 leading-relaxed text-warm-gray">
              From delicate heart-topped jars to rose-textured figurines, each
              piece is crafted to bring a little joy into your space — whether
              as decor, a gift, or a fragrant companion for cozy evenings.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 font-medium text-deep-rose transition-colors hover:text-rose-petal"
            >
              Read Our Story →
            </Link>
          </motion.div>

          {/* Visual card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blush-pink/40 via-soft-peach/40 to-lavender/40 p-8 md:p-14">
              <span className="pointer-events-none absolute -top-10 right-5 text-[200px] text-deep-rose opacity-[0.08]">
                ♥
              </span>
              <div className="relative z-10 text-center">
                <span className="mb-4 inline-block text-4xl">🕯️</span>
                <p className="font-hand text-2xl leading-relaxed text-charcoal md:text-3xl">
                  &ldquo;We believe every candle should be a little work of
                  art — something that makes you smile the moment you see it,
                  and fills your space with warmth and fragrance.&rdquo;
                </p>
                <p className="mt-6 font-hand text-xl text-deep-rose">
                  — Urvashi & Vani
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ─── Why UV Candles ─── */
function WhyUVCandles() {
  const features = [
    {
      emoji: "🌿",
      title: "Pure Soy Wax",
      desc: "100% natural, eco-friendly soy wax. Clean burning, no harmful chemicals.",
    },
    {
      emoji: "✋",
      title: "Handcrafted",
      desc: "Every piece is hand-poured with care. No two candles are exactly alike.",
    },
    {
      emoji: "🌸",
      title: "Beautifully Scented",
      desc: "Premium fragrances that fill your space with lasting, elegant scents.",
    },
    {
      emoji: "🎁",
      title: "Perfect Gifts",
      desc: "Elegant designs in premium packaging. Ready to gift, ready to adore.",
    },
  ];

  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          label="WHY UV CANDLES"
          title="More Than Just a Candle"
        />
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl border border-blush-pink/20 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-blush-pink/10 sm:p-8"
            >
              <span className="mb-4 inline-block text-4xl">{f.emoji}</span>
              <h3 className="font-serif text-lg text-charcoal">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-warm-gray">
                {f.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ─── */
function Testimonials() {
  const reviews = [
    {
      quote:
        "The Twin Heart Jar is absolutely gorgeous! The scent fills the room beautifully. Ordered two more as gifts.",
      name: "Priya S.",
      stars: 5,
    },
    {
      quote:
        "I gifted the Rose Teddy to my best friend and she loved it! The attention to detail is incredible.",
      name: "Ananya M.",
      stars: 5,
    },
    {
      quote:
        "Beautiful candles with amazing fragrance. The packaging is so premium — felt like opening a luxury gift!",
      name: "Riya K.",
      stars: 5,
    },
  ];

  return (
    <section className="bg-white/50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader label="LOVE NOTES" title="What Our Customers Say" />
        <div className="grid gap-4 sm:gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-blush-pink/20 bg-white p-6 sm:p-8"
            >
              <div className="mb-3 text-golden-honey">
                {"★".repeat(r.stars)}
              </div>
              <p className="leading-relaxed text-warm-gray italic">
                &ldquo;{r.quote}&rdquo;
              </p>
              <p className="mt-4 font-medium text-charcoal">{r.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Instagram CTA ─── */
function InstagramCTA() {
  const gradients = [
    "from-blush-pink to-rose-petal",
    "from-soft-peach to-golden-honey",
    "from-lavender to-blush-pink",
    "from-mint to-butter",
    "from-rose-petal to-soft-mauve",
    "from-butter to-soft-peach",
  ];

  return (
    <section className="bg-gradient-to-r from-blush-pink/30 to-soft-peach/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-3xl text-charcoal md:text-4xl">
            Follow Our Journey
          </h2>
          <p className="mt-2 text-warm-gray">
            <a
              href="https://instagram.com/uvcandles.in"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-deep-rose transition-colors hover:text-rose-petal"
            >
              @uvcandles.in
            </a>
          </p>
        </motion.div>
        <div className="mt-8 grid grid-cols-3 gap-2 sm:mt-10 sm:gap-3 md:grid-cols-6">
          {gradients.map((g, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className={`aspect-square rounded-xl bg-gradient-to-br ${g} flex items-center justify-center`}
            >
              <span className="text-3xl opacity-60">
                {["🕯️", "💕", "🌸", "✨", "🧸", "🫧"][i]}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Newsletter CTA ─── */
function Newsletter() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-3xl text-charcoal md:text-4xl">
            Stay in the Glow
          </h2>
          <p className="mt-3 text-warm-gray">
            Get updates on new launches, festive collections, and exclusive
            offers.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
            <input
              type="email"
              placeholder="Your email address"
              className="min-h-[44px] w-full rounded-full border border-blush-pink/40 bg-white px-6 py-3 text-charcoal outline-none transition-all placeholder:text-warm-gray/50 focus:border-deep-rose focus:ring-2 focus:ring-deep-rose/20 sm:w-72"
            />
            <button className="min-h-[44px] rounded-full bg-deep-rose px-8 py-3 font-medium text-white transition-all hover:bg-rose-petal hover:shadow-lg">
              Subscribe
            </button>
          </div>
          <p className="mt-6 text-warm-gray">or</p>
          <a
            href="https://wa.me/919999999999?text=Hi!%20I%27d%20like%20to%20stay%20updated%20on%20UV%20Candles"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border-2 border-[#25D366] px-8 py-3 font-medium text-[#25D366] transition-all hover:bg-[#25D366] hover:text-white"
          >
            <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat on WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Homepage ─── */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedProducts />
      <OurStory />
      <WhyUVCandles />
      <Testimonials />
      <InstagramCTA />
      <Newsletter />
    </>
  );
}
