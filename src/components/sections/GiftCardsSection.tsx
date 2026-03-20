'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import siteConfig from '@/config/site-config'

function MiniGiftCard() {
  return (
    <div
      className="relative w-full max-w-xs mx-auto rounded-2xl overflow-hidden p-5"
      style={{
        background: 'linear-gradient(135deg, #1A1018 0%, #1a1a2e 50%, #1A1018 100%)',
        border: '1.5px solid rgba(183,110,121,0.35)',
        boxShadow: '0 0 40px rgba(183,110,121,0.1), inset 0 0 40px rgba(142,69,133,0.04)',
      }}
    >
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-[#8E4585] opacity-15 blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-[#B76E79] opacity-15 blur-2xl pointer-events-none" />
      <div className="absolute top-3 right-6 text-[#B76E79] opacity-40 text-xs">✦</div>
      <div className="absolute bottom-6 left-6 text-[#C4A0A8] opacity-30 text-[10px]">✦</div>

      <div className="relative flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#B76E79] to-[#8E4585] flex items-center justify-center text-xs font-bold text-white">SN</div>
          <span className="text-sm font-bold gradient-text-blue-violet" style={{ fontFamily: 'var(--font-sora)' }}>Salon Niche</span>
        </div>
        <span className="text-xs text-white/30 uppercase tracking-widest">Gift Card</span>
      </div>

      <div className="relative text-center my-3">
        <div
          className="text-4xl font-extrabold"
          style={{
            fontFamily: 'var(--font-sora)',
            background: 'linear-gradient(135deg, #B76E79, #8E4585)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          $100
        </div>
      </div>

      <div className="relative mt-3 pt-2 border-t border-white/5 flex items-center justify-between">
        <span className="text-[#B76E79] font-mono text-xs tracking-widest opacity-60">XXXX-XXXX</span>
        <span className="text-white/20 text-xs">Never Expires</span>
      </div>
    </div>
  )
}

export default function GiftCardsSection() {
  const { giftCards } = siteConfig

  return (
    <section className="relative py-24 bg-[#1A1018] overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#8E4585] opacity-8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#B76E79] opacity-8 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-xs font-semibold text-[#8E4585] uppercase tracking-widest mb-4 block">
              For Someone Special
            </span>
            <h2
              className="text-4xl sm:text-5xl font-extrabold gradient-text mb-4"
              style={{ fontFamily: 'var(--font-sora)' }}
            >
              {giftCards.headline}
            </h2>
            <p className="text-white/50 text-lg mb-8">{giftCards.subheadline}</p>

            {/* Amount pills (display only) */}
            <div className="flex flex-wrap gap-2 mb-8">
              {giftCards.amounts.map((amt) => (
                <div
                  key={amt}
                  className="px-4 py-2 rounded-full text-sm font-semibold border border-white/10 text-white/50"
                >
                  ${amt}
                </div>
              ))}
              <div className="px-4 py-2 rounded-full text-sm font-semibold border border-white/10 text-white/30">
                Custom
              </div>
            </div>

            {/* Features */}
            <ul className="space-y-2 mb-8">
              {giftCards.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-white/60">
                  <span
                    className="w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0"
                    style={{ background: 'rgba(142,69,133,0.2)', color: '#8E4585' }}
                  >
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href="/gift-cards"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-[#FFF8F0] transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #B76E79, #8E4585)',
                boxShadow: '0 0 30px rgba(142,69,133,0.3)',
              }}
            >
              🎁 Give the Gift →
            </Link>
          </motion.div>

          {/* Right: Gift card visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            >
              <MiniGiftCard />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
