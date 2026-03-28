"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { BrandLogo } from "@/components/Logo";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";
import { products, scents } from "@/lib/products";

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
    { color: "bg-soft-gold", size: "w-64 h-64", top: "10%", left: "5%", delay: 0 },
    { color: "bg-pale-gold", size: "w-48 h-48", top: "60%", right: "8%", delay: 1 },
    { color: "bg-soft-peach", size: "w-32 h-32", top: "20%", right: "15%", delay: 2 },
    { color: "bg-blush-pink", size: "w-40 h-40", bottom: "15%", left: "12%", delay: 1.5 },
    { color: "bg-warm-beige", size: "w-24 h-24", top: "40%", left: "30%", delay: 0.8 },
    { color: "bg-amber-gold", size: "w-20 h-20", top: "15%", right: "35%", delay: 2.5 },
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
      {/* Floating flame/candle motifs */}
      {[...Array(5)].map((_, i) => (
        <div
          key={`flame-${i}`}
          className="absolute text-amber-gold opacity-[0.06]"
          style={{
            top: `${15 + i * 15}%`,
            left: `${10 + i * 18}%`,
            fontSize: `${14 + i * 4}px`,
            animation: `float-slow ${7 + i * 1.5}s ease-in-out infinite`,
            animationDelay: `${i * 0.7}s`,
          }}
        >
          ✦
        </div>
      ))}
    </div>
  );
}

/* ─── Hero Section ─── */
function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-cream via-pale-gold/30 to-soft-peach/20">
      <FloatingShapes />
      <div className="relative z-10 px-4 text-center sm:px-6">
        <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible">
          <BrandLogo size="small" className="mx-auto mb-6" />
        </motion.div>
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-serif text-4xl text-charcoal sm:text-5xl md:text-6xl lg:text-7xl"
        >
          Luxury in <span className="italic text-amber-gold">Every Flame</span>
        </motion.h1>
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mx-auto mt-4 max-w-lg text-lg font-light text-warm-gray"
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
            className="min-h-[44px] min-w-[44px] rounded-full bg-amber-gold px-8 py-3 font-medium text-white transition-all hover:bg-charcoal hover:shadow-lg hover:shadow-amber-gold/25 inline-flex items-center justify-center"
          >
            Shop Collection
          </Link>
          <Link
            href="/about"
            className="min-h-[44px] min-w-[44px] rounded-full border-2 border-charcoal px-8 py-3 font-medium text-charcoal transition-all hover:bg-charcoal hover:text-white inline-flex items-center justify-center"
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
          {["100% Soy Wax", "Handcrafted", "Eco-Friendly", "Premium Scented"].map(
            (badge, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <span className="text-xs text-amber-gold">✦</span>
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
    "Premium Scented",
    "Eco-Friendly",
    "Luxury",
    "Elegant",
    "Gift-Ready",
    "Natural",
  ];
  const repeated = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-pale-gold/40 bg-cream/80 py-3 sm:py-4">
      <div
        className="flex whitespace-nowrap"
        style={{ animation: "marquee 30s linear infinite" }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            className="mx-6 font-serif text-sm text-warm-gray/60"
          >
            {item} <span className="mx-2 text-amber-gold/40">•</span>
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
        <SectionHeader label="OUR COLLECTION" title="Crafted to Adorn" highlightWord="Adorn" />
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-10 text-center sm:mt-12">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 font-medium text-amber-gold transition-colors hover:text-warm-gold"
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
    <section className="bg-warm-beige/40 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="font-sans text-xs font-semibold uppercase tracking-[4px] text-amber-gold">
              OUR STORY
            </span>
            <h2 className="mt-3 font-serif text-3xl text-charcoal md:text-4xl">
              Handcrafted with <span className="italic text-amber-gold">Love</span>
            </h2>
            <div className="mt-4 flex items-center gap-2">
              <span className="h-px w-8 bg-soft-gold" />
              <span className="text-xs text-amber-gold">✦</span>
              <span className="h-px w-8 bg-soft-gold" />
            </div>
            <p className="mt-6 leading-relaxed text-warm-gray">
              UV Candles was born from a simple belief — that luxury should be
              accessible, personal, and meaningful. We&apos;re Urvashi and Vani.
              Every candle is hand-poured with 100% natural soy wax and shaped
              into elegant designs that are as beautiful to look at as they are
              wonderful to experience.
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 font-medium text-amber-gold transition-colors hover:text-warm-gold"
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
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pale-gold/50 via-soft-peach/40 to-blush-pink/30 p-8 md:p-14">
              <span className="pointer-events-none absolute -top-10 right-5 text-[200px] text-amber-gold opacity-[0.06]">
                ✦
              </span>
              <div className="relative z-10 text-center">
                <span className="mb-4 inline-block text-4xl">🕯️</span>
                <p className="font-hand text-2xl leading-relaxed text-charcoal md:text-3xl">
                  &ldquo;We believe every candle should be a little work of
                  art — something that makes you smile the moment you see it,
                  and fills your space with warmth and fragrance.&rdquo;
                </p>
                <p className="mt-6 font-hand text-xl text-amber-gold">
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

/* ─── Scent Collection ─── */
function ScentCollection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader label="OUR FRAGRANCES" title="Scents That Linger" highlightWord="Linger" />
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-5">
          {scents.map((scent, i) => (
            <motion.div
              key={scent.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-2xl border border-pale-gold/60 bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-gold/10 sm:p-6"
            >
              <span className="mb-3 inline-block text-4xl">{scent.icon}</span>
              <h3 className="font-hand text-xl font-semibold text-amber-gold">
                {scent.name}
              </h3>
              <p className="mt-1 text-xs text-warm-gray">{scent.mood}</p>
            </motion.div>
          ))}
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
      desc: "Hand-poured with care by Urvashi & Vani.",
    },
    {
      emoji: "🌸",
      title: "Premium Scented",
      desc: "Luxury fragrances — from Velvet Rose to Oudh Royale.",
    },
    {
      emoji: "🎁",
      title: "Gift-Ready",
      desc: "Elegant designs in premium tin packaging. Ready to gift.",
    },
  ];

  return (
    <section className="bg-warm-beige/40 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          label="WHY UV CANDLES"
          title="More Than Just a Candle"
          highlightWord="Candle"
        />
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl border border-pale-gold/60 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-gold/10 sm:p-8"
            >
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-pale-gold/50">
                <span className="text-2xl">{f.emoji}</span>
              </div>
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
    <section className="bg-pale-gold/30 py-16 sm:py-24">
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
              className="rounded-2xl border border-pale-gold/60 bg-white p-6 sm:p-8"
            >
              <div className="mb-3 text-amber-gold">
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
    "from-pale-gold to-soft-peach",
    "from-soft-peach to-blush-pink",
    "from-soft-gold to-pale-gold",
    "from-blush-pink to-pale-gold",
    "from-warm-beige to-soft-peach",
    "from-pale-gold to-blush-pink",
  ];

  return (
    <section className="bg-gradient-to-r from-pale-gold/40 to-soft-peach/40 py-16 sm:py-24">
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
              className="font-medium text-amber-gold transition-colors hover:text-warm-gold"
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
                {["🕯️", "✨", "🌸", "🌹", "🧸", "🫧"][i]}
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
            Stay in the <span className="italic text-amber-gold">Glow</span>
          </h2>
          <p className="mt-3 text-warm-gray">
            Get updates on new launches, festive collections, and exclusive
            offers.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center">
            <input
              type="email"
              placeholder="Your email address"
              className="min-h-[44px] w-full rounded-full border border-pale-gold bg-white px-6 py-3 text-charcoal outline-none transition-all placeholder:text-warm-gray/50 focus:border-amber-gold focus:ring-2 focus:ring-amber-gold/20 sm:w-72"
            />
            <button className="min-h-[44px] rounded-full bg-amber-gold px-8 py-3 font-medium text-white transition-all hover:bg-charcoal hover:shadow-lg">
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
      <ScentCollection />
      <WhyUVCandles />
      <Testimonials />
      <InstagramCTA />
      <Newsletter />
    </>
  );
}
