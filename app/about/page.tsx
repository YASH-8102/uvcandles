"use client";

import { motion } from "framer-motion";
import SectionHeader from "@/components/SectionHeader";

const values = [
  {
    emoji: "🌿",
    title: "Pure Soy Wax",
    desc: "We use 100% natural soy wax — clean burning, renewable, and free from harmful chemicals.",
  },
  {
    emoji: "✋",
    title: "Handcrafted",
    desc: "Every candle is hand-poured and shaped with care, making each piece uniquely beautiful.",
  },
  {
    emoji: "🌍",
    title: "Eco-Friendly",
    desc: "From ingredients to packaging, we choose sustainability at every step.",
  },
  {
    emoji: "🌸",
    title: "Premium Scented",
    desc: "Carefully curated luxury fragrances that transform your space into an elegant retreat.",
  },
];

const steps = [
  {
    num: "01",
    title: "Fragrance Selection",
    desc: "We carefully select and blend premium fragrances to create scents that are elegant and lasting.",
  },
  {
    num: "02",
    title: "Wax Preparation",
    desc: "100% natural soy wax is melted and mixed with our chosen fragrance oils at the perfect temperature.",
  },
  {
    num: "03",
    title: "Hand Pouring",
    desc: "Each candle is hand-poured into moulds and jars, shaped and detailed with love and care.",
  },
  {
    num: "04",
    title: "Finishing Touches",
    desc: "Every candle is inspected, decorated, and packaged in premium wrapping — ready to delight.",
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-24 pb-24 sm:pt-28">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-8 text-center sm:px-6 sm:py-12">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-pale-gold/30 to-transparent" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <h1 className="font-serif text-3xl text-charcoal sm:text-4xl md:text-5xl lg:text-6xl">
            Our <span className="italic text-amber-gold">Story</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-warm-gray">
            The story of two friends, a shared passion, and a dream to bring
            luxury into every flame.
          </p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-soft-gold" />
            <span className="text-xs text-amber-gold">✦</span>
            <span className="h-px w-8 bg-soft-gold" />
          </div>
        </motion.div>
      </section>

      {/* Full story */}
      <section className="mx-auto mt-8 max-w-3xl px-4 sm:mt-12 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6 text-center leading-relaxed text-warm-gray"
        >
          <div className="mb-8 text-5xl">🕯️</div>
          <p className="text-lg">
            <span className="font-serif text-charcoal">UV Candles</span> was
            born from a simple belief — that luxury should be accessible,
            personal, and meaningful. Founded by{" "}
            <span className="font-medium text-charcoal">Urvashi</span> and{" "}
            <span className="font-medium text-charcoal">Vani</span>, two
            friends who bonded over their love for beautiful things and
            elegant spaces.
          </p>
          <p>
            What started as a weekend hobby — experimenting with soy wax,
            fragrances, and moulds in a tiny kitchen — quickly grew into
            something magical. Friends and family fell in love with their
            creations, and UV Candles was born.
          </p>
          <p>
            Today, every candle is still hand-poured with the same love and
            attention to detail. We use only 100% natural soy wax and premium
            fragrance oils. Each piece is carefully shaped, decorated, and
            packaged — because we believe that a candle isn&apos;t just
            something you light, it&apos;s something you experience.
          </p>
          <p className="font-hand text-2xl text-amber-gold">
            &ldquo;Luxury in Every Flame&rdquo;
          </p>
        </motion.div>
      </section>

      {/* Values */}
      <section className="mt-16 px-4 sm:mt-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeader label="OUR VALUES" title="What We Stand For" />
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-pale-gold/60 bg-white p-6 text-center transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-amber-gold/10 sm:p-8"
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-pale-gold/50">
                  <span className="text-2xl">{v.emoji}</span>
                </div>
                <h3 className="font-serif text-lg text-charcoal">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-warm-gray">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mt-16 bg-warm-beige/40 py-16 sm:mt-24 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <SectionHeader label="OUR PROCESS" title="How the Magic Happens" highlightWord="Magic" />
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-4 rounded-2xl border border-pale-gold/60 bg-white p-5 sm:gap-5 sm:p-6"
              >
                <span className="font-serif text-3xl text-amber-gold">
                  {s.num}
                </span>
                <div>
                  <h3 className="font-serif text-lg text-charcoal">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-warm-gray">
                    {s.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="py-16 text-center sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-xl px-4 sm:px-6"
        >
          <span className="text-5xl">✨</span>
          <h2 className="mt-4 font-serif text-3xl text-charcoal md:text-4xl">
            Luxury in Every <span className="italic text-amber-gold">Flame</span>
          </h2>
          <p className="mt-4 leading-relaxed text-warm-gray">
            Thank you for choosing UV Candles. When you bring one of our
            candles into your home, you&apos;re bringing in a piece of our
            passion — and that means the world to us.
          </p>
          <p className="mt-4 font-hand text-xl text-amber-gold">
            With love, Urvashi & Vani ✦
          </p>
        </motion.div>
      </section>
    </main>
  );
}
