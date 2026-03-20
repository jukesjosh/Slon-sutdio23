"use client";

import { motion } from "framer-motion";
import siteConfig from "@/config/site-config";
import ContactForm from "@/components/shared/ContactForm";

function InfoCard({
  icon,
  label,
  children,
  delay,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="flex items-start gap-4 glass rounded-xl p-4 border border-white/8"
    >
      <div className="w-10 h-10 rounded-xl bg-[#B76E79]/10 border border-[#B76E79]/20 flex items-center justify-center flex-shrink-0 text-[#B76E79]">
        {icon}
      </div>
      <div>
        <p className="text-white/40 text-xs uppercase tracking-wider mb-1">{label}</p>
        <div className="text-white/80 text-sm leading-relaxed">{children}</div>
      </div>
    </motion.div>
  );
}

export default function Contact() {
  const { business } = siteConfig;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
      {/* Form */}
      <div className="lg:col-span-3">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <ContactForm />
        </motion.div>
      </div>

      {/* Info sidebar */}
      <div className="lg:col-span-2 flex flex-col gap-4">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-lg font-bold text-white mb-2"
          style={{ fontFamily: "var(--font-sora)" }}
        >
          Get in Touch
        </motion.h3>

        <InfoCard
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.01 1.18C.01.6.39.01 1 .01h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L5.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
          }
          label="Phone"
          delay={0.1}
        >
          <a href={`tel:${business.phone}`} className="hover:text-[#B76E79] transition-colors">
            {business.phone}
          </a>
        </InfoCard>

        <InfoCard
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          }
          label="Email"
          delay={0.2}
        >
          <a href={`mailto:${business.email}`} className="hover:text-[#B76E79] transition-colors">
            {business.email}
          </a>
        </InfoCard>

        <InfoCard
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          }
          label="Address"
          delay={0.3}
        >
          {business.address}
        </InfoCard>

        <InfoCard
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          }
          label="Hours"
          delay={0.4}
        >
          <div className="space-y-1">
            <p>{business.hours.weekdays}</p>
            <p>{business.hours.saturday}</p>
            <p>{business.hours.sunday}</p>
          </div>
        </InfoCard>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-2 glass rounded-2xl border border-white/8 overflow-hidden"
          style={{ height: "180px" }}
        >
          <div className="w-full h-full grid-pattern flex flex-col items-center justify-center gap-2">
            <div className="w-10 h-10 rounded-full bg-[#B76E79]/10 border border-[#B76E79]/30 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" stroke="#B76E79" strokeWidth="1.5" className="w-5 h-5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <p className="text-white/30 text-xs text-center px-4">
              123 Luxe Boulevard<br />Beverly Hills, CA 90210
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
