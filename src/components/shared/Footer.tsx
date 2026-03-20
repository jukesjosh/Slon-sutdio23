"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import siteConfig from "@/config/site-config";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.35 6.35 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.14a8.27 8.27 0 0 0 4.83 1.54V7.23a4.85 4.85 0 0 1-1.06-.54z" />
    </svg>
  );
}

function getSocialIcon(icon: string) {
  switch (icon) {
    case "instagram":
      return <InstagramIcon />;
    case "facebook":
      return <FacebookIcon />;
    case "tiktok":
      return <TikTokIcon />;
    default:
      return null;
  }
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#1A1018] border-t border-white/5 overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />

      {/* Gradient top divider */}
      <div className="gradient-divider" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 group mb-4 w-fit">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#B76E79] to-[#8E4585] flex items-center justify-center text-sm font-bold text-white">
                SN
              </div>
              <span
                className="text-xl font-bold gradient-text-blue-violet"
                style={{ fontFamily: "var(--font-sora)" }}
              >
                {siteConfig.business.name}
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-sm">
              {siteConfig.footer.tagline} — Beverly Hills&apos; premier destination for cutting-edge hair artistry and luxury beauty experiences.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {siteConfig.footer.socialLinks.map((social) => (
                <motion.a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/50 hover:text-[#B76E79] hover:border-[#B76E79]/30 transition-colors duration-200"
                  aria-label={social.platform}
                >
                  {getSocialIcon(social.icon)}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3
              className="text-sm font-semibold text-white/90 mb-4 uppercase tracking-widest"
              style={{ fontFamily: "var(--font-sora)" }}
            >
              Navigation
            </h3>
            <ul className="space-y-3">
              {siteConfig.navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-[#B76E79] text-sm transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3
              className="text-sm font-semibold text-white/90 mb-4 uppercase tracking-widest"
              style={{ fontFamily: "var(--font-sora)" }}
            >
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/50">
              <li>
                <a
                  href={`tel:${siteConfig.business.phone}`}
                  className="hover:text-[#B76E79] transition-colors duration-200"
                >
                  {siteConfig.business.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.business.email}`}
                  className="hover:text-[#B76E79] transition-colors duration-200"
                >
                  {siteConfig.business.email}
                </a>
              </li>
              <li className="leading-relaxed">{siteConfig.business.address}</li>
              <li className="pt-2 space-y-1">
                <p>{siteConfig.business.hours.weekdays}</p>
                <p>{siteConfig.business.hours.saturday}</p>
                <p>{siteConfig.business.hours.sunday}</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="gradient-divider mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {currentYear} {siteConfig.business.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {siteConfig.footer.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/30 hover:text-white/60 text-xs transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
