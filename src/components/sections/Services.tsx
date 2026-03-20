"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import siteConfig from "@/config/site-config";
import type { Service } from "@/config/site-config";

interface ServicesProps {
  limit?: number;
  showCTA?: boolean;
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" as const }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="group relative glass rounded-2xl p-6 border border-white/8 hover:border-[#B76E79]/25 hover:shadow-[0_0_40px_rgba(183,110,121,0.08)] transition-all duration-300 cursor-default overflow-hidden"
    >
      {/* Glow accent on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B76E79]/50 to-transparent" />
      </div>

      {/* Icon */}
      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
        {service.icon}
      </div>

      {/* Name */}
      <h3
        className="text-lg font-bold text-white mb-2 group-hover:text-[#B76E79] transition-colors duration-300"
        style={{ fontFamily: "var(--font-sora)" }}
      >
        {service.name}
      </h3>

      {/* Description */}
      <p className="text-white/50 text-sm leading-relaxed mb-5">
        {service.description}
      </p>

      {/* Meta */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
        <span className="text-[#B76E79] font-semibold text-sm">{service.price}</span>
        <span className="text-white/30 text-xs flex items-center gap-1">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-3.5 h-3.5">
            <circle cx="8" cy="8" r="6" />
            <path d="M8 5v3l2 2" strokeLinecap="round" />
          </svg>
          {service.duration}
        </span>
      </div>
    </motion.div>
  );
}

export default function Services({ limit, showCTA = true }: ServicesProps) {
  const services = limit
    ? siteConfig.services.slice(0, limit)
    : siteConfig.services;

  return (
    <div>
      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`}
      >
        {services.map((service, i) => (
          <ServiceCard key={service.name} service={service} index={i} />
        ))}
      </div>

      {showCTA && limit && siteConfig.services.length > limit && (
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold text-white/80 glass border border-white/10 rounded-xl hover:border-[#B76E79]/40 hover:text-white transition-all duration-300"
          >
            View All Services
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </motion.div>
      )}
    </div>
  );
}
