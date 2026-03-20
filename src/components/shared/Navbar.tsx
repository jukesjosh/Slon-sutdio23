"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import siteConfig from "@/config/site-config";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        aria-label="Main navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "backdrop-blur-xl bg-black/60 border-b border-white/5 shadow-2xl"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#B76E79] to-[#8E4585] flex items-center justify-center text-xs font-bold text-white shadow-lg group-hover:shadow-[0_0_20px_rgba(183,110,121,0.5)] transition-shadow duration-300">
                  SN
                </div>
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#B76E79] to-[#8E4585] blur-sm opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
              </div>
              <span
                className="text-lg font-bold gradient-text-blue-violet"
                style={{ fontFamily: "var(--font-sora)" }}
              >
                {siteConfig.business.name}
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1" role="menubar">
              {siteConfig.navigation.filter((link) => !link.isCTA).map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    role="menuitem"
                    aria-current={isActive ? "page" : undefined}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-lg group ${
                      isActive
                        ? "text-[#B76E79]"
                        : "text-white/70 hover:text-white"
                    }`}
                  >
                    {link.label}
                    <span
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-[#B76E79] to-[#8E4585] transition-all duration-300 ${
                        isActive ? "w-3/4 opacity-100" : "w-0 opacity-0 group-hover:w-3/4 group-hover:opacity-100"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>

            {/* CTA + Hamburger */}
            <div className="flex items-center gap-3">
              {siteConfig.navigation.filter((link) => link.isCTA).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FFF8F0] bg-[#B76E79] rounded-xl hover:shadow-[0_0_24px_rgba(183,110,121,0.5)] transition-all duration-300"
                  style={{ boxShadow: '0 0 16px rgba(183,110,121,0.3)' }}
                >
                  <span className="w-2 h-2 rounded-full bg-black/30" />
                  {link.label}
                </Link>
              ))}

              {/* Hamburger */}
              <button
                onClick={() => setIsMobileOpen((prev) => !prev)}
                className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-white/5 transition-colors"
                aria-label={isMobileOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMobileOpen}
              >
                <motion.span
                  animate={isMobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className="block w-5 h-px bg-white origin-center transition-colors"
                />
                <motion.span
                  animate={isMobileOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                  className="block w-5 h-px bg-white"
                />
                <motion.span
                  animate={isMobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  className="block w-5 h-px bg-white origin-center"
                />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 md:hidden pt-16"
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl" onClick={() => setIsMobileOpen(false)} />
            <div className="relative flex flex-col items-center justify-center h-full gap-6 p-8 overflow-y-auto">
              {siteConfig.navigation.filter((link) => !link.isCTA).map((link, i) => {
                const isActive = pathname === link.href;
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <Link
                      href={link.href}
                      className={`block text-2xl font-bold transition-colors duration-200 ${
                        isActive ? "gradient-text" : "text-white/80 hover:text-white"
                      }`}
                      style={{ fontFamily: "var(--font-sora)" }}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
              {siteConfig.navigation.filter((link) => link.isCTA).map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: siteConfig.navigation.filter((l) => !l.isCTA).length * 0.06 + i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    className="mt-2 inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold text-[#FFF8F0] bg-[#B76E79] rounded-2xl transition-all"
                    style={{ boxShadow: '0 0 24px rgba(183,110,121,0.4)' }}
                  >
                    <span className="w-2 h-2 rounded-full bg-black/30" />
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
