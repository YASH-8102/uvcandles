"use client";

import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className="min-h-screen pt-24 pb-24 sm:pt-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="font-serif text-3xl text-charcoal sm:text-4xl md:text-5xl">
            Get in Touch
          </h1>
          <p className="mt-3 text-warm-gray">
            We&apos;d love to hear from you! Reach out via WhatsApp for the
            fastest response.
          </p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-2">
            <span className="h-px w-8 bg-soft-gold" />
            <span className="text-xs text-amber-gold">✦</span>
            <span className="h-px w-8 bg-soft-gold" />
          </div>
        </motion.div>

        {/* WhatsApp CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-10 rounded-2xl bg-gradient-to-br from-[#25D366]/10 to-[#25D366]/5 p-6 text-center sm:mt-12 sm:p-8"
        >
          <span className="text-4xl">💬</span>
          <h2 className="mt-3 font-serif text-2xl text-charcoal">
            Chat with Us on WhatsApp
          </h2>
          <p className="mt-2 text-warm-gray">
            The quickest way to place orders, ask questions, or request custom
            candles.
          </p>
          <a
            href="https://wa.me/919999999999?text=Hi!%20I%27m%20interested%20in%20UV%20Candles%20%F0%9F%95%AF%EF%B8%8F"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 py-3 font-medium text-white transition-all hover:bg-[#1da851] hover:shadow-lg"
          >
            <svg
              viewBox="0 0 24 24"
              width={20}
              height={20}
              fill="currentColor"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat on WhatsApp
          </a>
        </motion.div>

        {/* Contact form + Info grid */}
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-12 sm:mt-16">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="mb-6 font-serif text-2xl text-charcoal">
              Send a Message
            </h3>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="min-h-[44px] w-full rounded-xl border border-pale-gold bg-white px-5 py-3 text-charcoal outline-none transition-all placeholder:text-warm-gray/50 focus:border-amber-gold focus:ring-2 focus:ring-amber-gold/20"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="min-h-[44px] w-full rounded-xl border border-pale-gold bg-white px-5 py-3 text-charcoal outline-none transition-all placeholder:text-warm-gray/50 focus:border-amber-gold focus:ring-2 focus:ring-amber-gold/20"
              />
              <textarea
                rows={5}
                placeholder="Your Message"
                className="min-h-[120px] w-full resize-none rounded-xl border border-pale-gold bg-white px-5 py-3 text-charcoal outline-none transition-all placeholder:text-warm-gray/50 focus:border-amber-gold focus:ring-2 focus:ring-amber-gold/20"
              />
              <button
                type="submit"
                className="min-h-[44px] w-full rounded-full bg-amber-gold px-8 py-3 font-medium text-white transition-all hover:bg-charcoal hover:shadow-lg sm:w-auto"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div>
              <h3 className="mb-6 font-serif text-2xl text-charcoal">
                Other Ways to Reach Us
              </h3>
            </div>
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pale-gold/50 text-xl">
                📧
              </span>
              <div>
                <h4 className="font-medium text-charcoal">Email</h4>
                <a
                  href="mailto:hello@uvcandles.in"
                  className="text-sm text-warm-gray transition-colors hover:text-amber-gold"
                >
                  hello@uvcandles.in
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pale-gold/50 text-xl">
                📸
              </span>
              <div>
                <h4 className="font-medium text-charcoal">Instagram</h4>
                <a
                  href="https://instagram.com/uvcandles.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-warm-gray transition-colors hover:text-amber-gold"
                >
                  @uvcandles.in
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pale-gold/50 text-xl">
                🕐
              </span>
              <div>
                <h4 className="font-medium text-charcoal">Business Hours</h4>
                <p className="text-sm text-warm-gray">
                  Mon — Sat: 10am — 7pm IST
                </p>
                <p className="text-sm text-warm-gray">
                  Sunday: By appointment only
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-pale-gold/50 text-xl">
                📍
              </span>
              <div>
                <h4 className="font-medium text-charcoal">Location</h4>
                <p className="text-sm text-warm-gray">India</p>
                <p className="text-sm text-warm-gray">
                  Shipping available nationwide
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
