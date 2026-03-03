"use client";

import { motion } from "framer-motion";

export default function SectionHeader({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-8 text-center sm:mb-12"
    >
      <span className="font-sans text-xs font-semibold uppercase tracking-[4px] text-deep-rose">
        {label}
      </span>
      <h2 className="mt-3 font-serif text-2xl text-charcoal sm:text-3xl md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-xl text-warm-gray">{description}</p>
      )}
      <div className="mx-auto mt-4 flex items-center justify-center gap-2">
        <span className="h-px w-8 bg-blush-pink" />
        <span className="text-xs text-deep-rose">♥</span>
        <span className="h-px w-8 bg-blush-pink" />
      </div>
    </motion.div>
  );
}
