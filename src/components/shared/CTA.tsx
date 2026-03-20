"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import siteConfig from "@/config/site-config";

interface CTAProps {
  headline?: string;
  subtext?: string;
  ctaText?: string;
  ctaLink?: string;
}

export default function CTA({
  headline = "Ready to Transform Your Look?",
  subtext = "Book your appointment today and experience the future of beauty.",
  ctaText = siteConfig.hero.ctaText,
  ctaLink = siteConfig.hero.ctaLink,
}: CTAProps) {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#B76E79]/10 via-[#8E4585]/15 to-[#C4A0A8]/10 animate-gradient" />
      <div className="absolute inset-0 bg-[#1A1018]/80" />

      {/* Glowing orbs */}
      <div className="absolute -top-20 -left-20 w-96 h-96 orb-violet opacity-30 pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 orb-blue opacity-30 pointer-events-none" />

      {/* Border */}
      <div className="absolute top-0 left-0 right-0 gradient-divider" />
      <div className="absolute bottom-0 left-0 right-0 gradient-divider" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <h2
            className="text-4xl sm:text-5xl font-bold mb-6 gradient-text"
            style={{ fontFamily: "var(--font-sora)" }}
          >
            {headline}
          </h2>
          <p className="text-white/60 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            {subtext}
          </p>
          <Link
            href={ctaLink}
            className="inline-flex items-center gap-3 px-10 py-4 text-base font-semibold text-[#FFF8F0] bg-gradient-to-r from-[#B76E79] to-[#C4A0A8] rounded-2xl hover:shadow-[0_0_40px_rgba(183,110,121,0.5)] hover:scale-105 transition-all duration-300"
          >
            <span className="w-2 h-2 rounded-full bg-black/40" />
            {ctaText}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
