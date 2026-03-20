"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import siteConfig from "@/config/site-config";

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.5}
      className={`w-4 h-4 ${filled ? "text-[#B76E79]" : "text-white/20"}`}
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function QuoteIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className="w-8 h-8 text-[#B76E79]/20">
      <path d="M10 8C6.686 8 4 10.686 4 14v10h10V14H8c0-1.105.895-2 2-2V8zm14 0c-3.314 0-6 2.686-6 6v10h10V14h-6c0-1.105.895-2 2-2V8z" />
    </svg>
  );
}

export default function Testimonials() {
  const testimonials = siteConfig.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isPaused) {
      intervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonials.length);
      }, 4000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPaused, testimonials.length]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Desktop grid */}
      <div className="hidden lg:grid grid-cols-3 gap-6">
        {testimonials.slice(0, 3).map((testimonial, i) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="glass rounded-2xl p-6 border border-white/8 hover:border-[#8E4585]/30 hover:shadow-[0_0_30px_rgba(142,69,133,0.1)] transition-all duration-300"
          >
            <TestimonialCard testimonial={testimonial} />
          </motion.div>
        ))}
      </div>

      {/* Mobile/Tablet carousel */}
      <div className="lg:hidden">
        <div className="overflow-hidden">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.5 }}
            className="glass rounded-2xl p-6 border border-white/8 mx-auto max-w-lg"
          >
            <TestimonialCard testimonial={testimonials[activeIndex]} />
          </motion.div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`transition-all duration-300 rounded-full ${
                i === activeIndex
                  ? "w-8 h-2 bg-[#B76E79]"
                  : "w-2 h-2 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Extra testimonials row for larger screens */}
      <div className="hidden lg:grid grid-cols-2 gap-6 mt-6">
        {testimonials.slice(3, 5).map((testimonial, i) => (
          <motion.div
            key={testimonial.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="glass rounded-2xl p-6 border border-white/8 hover:border-[#C4A0A8]/30 hover:shadow-[0_0_30px_rgba(196,160,168,0.08)] transition-all duration-300"
          >
            <TestimonialCard testimonial={testimonial} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof siteConfig.testimonials)[0];
}) {
  return (
    <div>
      <div className="flex items-start justify-between mb-4">
        <QuoteIcon />
        <div className="flex gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarIcon key={i} filled={i < testimonial.rating} />
          ))}
        </div>
      </div>
      <p className="text-white/70 text-sm leading-relaxed mb-6 italic">
        &ldquo;{testimonial.content}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#B76E79] to-[#8E4585] flex items-center justify-center text-sm font-bold text-white">
            {testimonial.avatar}
          </div>
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#B76E79] to-[#8E4585] blur-sm opacity-40" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">{testimonial.name}</p>
          <p className="text-xs text-white/40">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}
