"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import siteConfig from "@/config/site-config";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function Hero() {
  const { hero, business } = siteConfig;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Animated gradient mesh background */}
      <div
        className="absolute inset-0 animate-gradient"
        style={{
          background:
            "linear-gradient(135deg, #0a0a0f 0%, #1A1018 25%, #0a0a1a 50%, #1A1018 75%, #0a0a0f 100%)",
          backgroundSize: "400% 400%",
        }}
      />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern opacity-60 pointer-events-none" />

      {/* Glowing orbs */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 -left-20 w-[500px] h-[500px] orb-blue opacity-40 pointer-events-none"
      />
      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] orb-violet opacity-40 pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] orb-cyan pointer-events-none"
      />

      {/* Decorative floating ring */}
      <div className="absolute top-24 right-16 w-32 h-32 rounded-full border border-[#B76E79]/10 animate-spin-slow hidden lg:block" />
      <div className="absolute bottom-32 left-16 w-20 h-20 rounded-full border border-[#8E4585]/15 animate-spin-slow hidden lg:block" style={{ animationDirection: "reverse", animationDuration: "14s" }} />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Badge */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold text-[#B76E79] glass border border-[#B76E79]/20 rounded-full mb-8 tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C4A0A8] animate-glow-pulse" />
              {business.tagline}
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-7xl lg:text-8xl font-extrabold mb-6 leading-[1.05] tracking-tight"
            style={{ fontFamily: "var(--font-sora)" }}
          >
            <span className="gradient-text">{hero.headline}</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-white/55 max-w-2xl mb-12 leading-relaxed"
          >
            {hero.subheadline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link
              href={hero.ctaLink}
              className="group relative inline-flex items-center gap-3 px-10 py-4 text-base font-semibold text-[#FFF8F0] bg-gradient-to-r from-[#B76E79] to-[#C4A0A8] rounded-2xl overflow-hidden hover:shadow-[0_0_50px_rgba(183,110,121,0.5)] transition-all duration-300 hover:scale-105"
            >
              <span className="relative z-10">{hero.ctaText}</span>
              <svg className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>

            <Link
              href={hero.secondaryCtaLink}
              className="inline-flex items-center gap-3 px-10 py-4 text-base font-semibold text-white/80 glass border border-white/10 rounded-2xl hover:border-[#8E4585]/50 hover:text-white hover:shadow-[0_0_30px_rgba(142,69,133,0.2)] transition-all duration-300"
            >
              {hero.secondaryCtaText}
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            variants={itemVariants}
            className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-12"
          >
            {siteConfig.about.stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div
                  className="text-2xl sm:text-3xl font-bold gradient-text-blue-violet mb-1"
                  style={{ fontFamily: "var(--font-sora)" }}
                >
                  {stat.value}
                </div>
                <div className="text-white/40 text-xs uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/20 text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-[#B76E79] opacity-60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
