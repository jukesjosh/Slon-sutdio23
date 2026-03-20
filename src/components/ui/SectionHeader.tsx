"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  headline: string;
  subtext?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  headline,
  subtext,
  align = "center",
}: SectionHeaderProps) {
  const alignClass = align === "left" ? "text-left" : "text-center";
  const maxwClass = align === "left" ? "" : "mx-auto";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: "easeOut" as const }}
      className={`mb-14 ${alignClass}`}
    >
      <span className="inline-block text-xs font-semibold text-[#B76E79] uppercase tracking-widest mb-3">
        {eyebrow}
      </span>
      <h2
        className={`text-3xl sm:text-4xl lg:text-5xl font-bold gradient-text-blue-violet mb-4 max-w-2xl ${maxwClass}`}
        style={{ fontFamily: "var(--font-sora)" }}
      >
        {headline}
      </h2>
      {subtext && (
        <p className={`text-white/50 text-base sm:text-lg max-w-xl leading-relaxed ${maxwClass}`}>
          {subtext}
        </p>
      )}
    </motion.div>
  );
}
