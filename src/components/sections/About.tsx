"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import siteConfig from "@/config/site-config";

function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  // Extract numeric part for display
  const numericMatch = value.match(/[\d.]+/);
  const numericValue = numericMatch ? parseFloat(numericMatch[0]) : 0;
  const prefix = value.replace(/[\d.]+.*$/, "");
  const suffix = value.replace(/^[\d.]+/, "");

  return (
    <span ref={ref} className="gradient-text-blue-violet">
      {prefix}
      {isInView ? numericValue : 0}
      {suffix}
    </span>
  );
}

export default function About() {
  const { about } = siteConfig;
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: "easeOut" as const },
    },
  };

  return (
    <div ref={sectionRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
      {/* Text side */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        <motion.div variants={itemVariants} className="mb-8">
          <span className="inline-block text-xs font-semibold text-[#B76E79] uppercase tracking-widest mb-4">
            Our Story
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-white leading-tight"
            style={{ fontFamily: "var(--font-sora)" }}
          >
            {about.headline}
          </h2>
        </motion.div>

        {about.story.map((paragraph, i) => (
          <motion.p
            key={i}
            variants={itemVariants}
            className="text-white/55 leading-relaxed mb-4 text-sm sm:text-base"
          >
            {paragraph}
          </motion.p>
        ))}

        {/* Mission */}
        <motion.div
          variants={itemVariants}
          className="mt-8 pl-5 border-l-2 border-[#8E4585] relative"
        >
          <div className="absolute -left-px top-0 bottom-0 w-px bg-gradient-to-b from-[#B76E79] to-[#8E4585]" />
          <p className="text-sm sm:text-base text-white/70 italic leading-relaxed">
            &ldquo;{about.mission}&rdquo;
          </p>
        </motion.div>
      </motion.div>

      {/* Stats + Visual side */}
      <div className="flex flex-col gap-6">
        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4">
          {about.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: "easeOut" as const }}
              className="glass rounded-2xl p-6 border border-white/8 hover:border-[#B76E79]/20 transition-colors duration-300 text-center group"
            >
              <div
                className="text-3xl sm:text-4xl font-extrabold mb-1 group-hover:scale-105 transition-transform"
                style={{ fontFamily: "var(--font-sora)" }}
              >
                <AnimatedCounter value={stat.value} />
              </div>
              <div className="text-white/40 text-xs uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative visual element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="relative glass rounded-3xl p-8 border border-white/8 overflow-hidden"
        >
          {/* Glow */}
          <div className="absolute top-0 right-0 w-40 h-40 orb-blue opacity-20 pointer-events-none" />

          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#B76E79]/20 to-[#8E4585]/20 border border-white/10 flex items-center justify-center text-2xl">
              ✨
            </div>
            <div>
              <p className="text-white font-semibold text-sm" style={{ fontFamily: "var(--font-sora)" }}>
                Award-Winning Excellence
              </p>
              <p className="text-white/40 text-xs">Beverly Hills Beauty Awards 2024</p>
            </div>
          </div>
          <p className="text-white/50 text-sm leading-relaxed">
            Recognized as Beverly Hills&apos; most innovative salon, combining artistry with cutting-edge techniques to deliver transformative results.
          </p>

          {/* Star row */}
          <div className="flex gap-1 mt-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} viewBox="0 0 20 20" fill="#B76E79" className="w-4 h-4 opacity-80">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="text-white/40 text-xs ml-2">5.0 / 5.0</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
