"use client";

import { motion } from "framer-motion";

export default function SectionHeader({
  label,
  title,
  highlightWord,
  description,
}: {
  label: string;
  title: string;
  highlightWord?: string;
  description?: string;
}) {
  const renderTitle = () => {
    if (!highlightWord) return title;
    const parts = title.split(highlightWord);
    return (
      <>
        {parts[0]}
        <span className="italic text-amber-gold">{highlightWord}</span>
        {parts[1] || ""}
      </>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6 }}
      className="mb-8 text-center sm:mb-12"
    >
      <span className="font-sans text-xs font-semibold uppercase tracking-[4px] text-amber-gold">
        {label}
      </span>
      <h2 className="mt-3 font-serif text-2xl text-charcoal sm:text-3xl md:text-4xl lg:text-5xl">
        {renderTitle()}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-xl text-warm-gray">{description}</p>
      )}
      <div className="mx-auto mt-4 flex items-center justify-center gap-2">
        <span className="h-px w-8 bg-soft-gold" />
        <span className="text-xs text-amber-gold">✦</span>
        <span className="h-px w-8 bg-soft-gold" />
      </div>
    </motion.div>
  );
}
