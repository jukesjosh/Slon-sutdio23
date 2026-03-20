"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import siteConfig from "@/config/site-config";

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

function FAQItem({ question, answer, isOpen, onToggle, index }: FAQItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`glass rounded-2xl border transition-all duration-300 overflow-hidden ${
        isOpen
          ? "border-[#B76E79]/25 shadow-[0_0_20px_rgba(183,110,121,0.05)]"
          : "border-white/8 hover:border-white/15"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 group"
        aria-expanded={isOpen}
      >
        <span
          className={`text-sm sm:text-base font-medium leading-snug transition-colors duration-200 ${
            isOpen ? "text-[#B76E79]" : "text-white/80 group-hover:text-white"
          }`}
          style={{ fontFamily: "var(--font-sora)" }}
        >
          {/* Neon underline on open */}
          <span className={`pb-px ${isOpen ? "border-b border-[#B76E79]/40" : ""}`}>
            {question}
          </span>
        </span>

        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border transition-all duration-300 ${
            isOpen
              ? "bg-[#B76E79]/10 border-[#B76E79]/30 text-[#B76E79]"
              : "bg-white/5 border-white/10 text-white/40"
          }`}
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
            <path d="M8 3v10M3 8h10" strokeLinecap="round" />
          </svg>
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" as const }}
          >
            <div className="px-6 pb-5">
              <div className="h-px bg-gradient-to-r from-[#B76E79]/20 to-transparent mb-4" />
              <p className="text-white/55 text-sm leading-relaxed">{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ({ limit }: { limit?: number }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = limit ? siteConfig.faq.slice(0, limit) : siteConfig.faq;

  return (
    <div className="flex flex-col gap-3">
      {faqs.map((faq, i) => (
        <FAQItem
          key={i}
          question={faq.question}
          answer={faq.answer}
          isOpen={openIndex === i}
          onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          index={i}
        />
      ))}
    </div>
  );
}
