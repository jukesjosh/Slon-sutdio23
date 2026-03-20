'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import siteConfig from '@/config/site-config'
import type { ServiceMenuCategory, ServiceMenuItem } from '@/config/site-config'

type TierKey = 'junior' | 'senior' | 'master'

function getPriceForTier(service: ServiceMenuItem, tier: TierKey): number {
  if (tier === 'junior') return service.juniorPrice
  if (tier === 'senior') return service.seniorPrice
  return service.masterPrice
}

function ServiceCard({
  service,
  tier,
  categoryColor,
  index,
}: {
  service: ServiceMenuItem
  tier: TierKey
  categoryColor: string
  index: number
}) {
  const price = getPriceForTier(service, tier)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col gap-4 group transition-all duration-300"
      style={{
        boxShadow: `inset -3px 0 0 ${categoryColor}22`,
        borderLeft: `3px solid ${categoryColor}`,
      }}
      onMouseEnter={(e) => {
        ;(e.currentTarget as HTMLDivElement).style.borderColor = categoryColor
        ;(e.currentTarget as HTMLDivElement).style.boxShadow = `0 0 30px ${categoryColor}20, inset -3px 0 0 ${categoryColor}44`
      }}
      onMouseLeave={(e) => {
        ;(e.currentTarget as HTMLDivElement).style.borderColor = ''
        ;(e.currentTarget as HTMLDivElement).style.boxShadow = `inset -3px 0 0 ${categoryColor}22`
      }}
    >
      {/* Popular badge */}
      {service.popular && (
        <div
          className="absolute -top-3 right-4 text-xs font-bold px-3 py-1 rounded-full"
          style={{
            background: `${categoryColor}22`,
            color: categoryColor,
            border: `1px solid ${categoryColor}55`,
            boxShadow: `0 0 12px ${categoryColor}40`,
          }}
        >
          ✦ Popular
        </div>
      )}

      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-white font-semibold text-lg" style={{ fontFamily: 'var(--font-sora)' }}>
            {service.name}
          </h3>
          <p className="text-white/50 text-sm mt-1 leading-relaxed">{service.description}</p>
        </div>
        <div className="flex-shrink-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${service.id}-${tier}`}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className="text-2xl font-bold"
              style={{ color: categoryColor, fontFamily: 'var(--font-sora)' }}
            >
              ${price}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Duration badge */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-white/40 bg-white/5 px-3 py-1 rounded-full border border-white/8">
          ⏱ {service.duration} min
        </span>
        {service.addOns && service.addOns.length > 0 && (
          <span className="text-xs text-white/30 bg-white/5 px-3 py-1 rounded-full border border-white/8">
            + {service.addOns.length} add-on{service.addOns.length > 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Add-ons */}
      {service.addOns && service.addOns.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {service.addOns.map((addon) => (
            <span key={addon} className="text-xs text-white/30 bg-white/3 px-2 py-0.5 rounded border border-white/5">
              {addon}
            </span>
          ))}
        </div>
      )}

      {/* CTA */}
      <Link
        href={`/booking?service=${service.id}`}
        className="mt-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 border"
        style={{
          color: categoryColor,
          borderColor: `${categoryColor}40`,
          background: `${categoryColor}08`,
        }}
        onMouseEnter={(e) => {
          ;(e.currentTarget as HTMLAnchorElement).style.background = `${categoryColor}18`
          ;(e.currentTarget as HTMLAnchorElement).style.boxShadow = `0 0 16px ${categoryColor}30`
          ;(e.currentTarget as HTMLAnchorElement).style.borderColor = `${categoryColor}80`
        }}
        onMouseLeave={(e) => {
          ;(e.currentTarget as HTMLAnchorElement).style.background = `${categoryColor}08`
          ;(e.currentTarget as HTMLAnchorElement).style.boxShadow = ''
          ;(e.currentTarget as HTMLAnchorElement).style.borderColor = `${categoryColor}40`
        }}
      >
        Book This Service →
      </Link>
    </motion.div>
  )
}

function CategorySection({
  category,
  tier,
}: {
  category: ServiceMenuCategory
  tier: TierKey
}) {
  return (
    <section id={`category-${category.category.toLowerCase()}`} className="py-16 scroll-mt-32">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-10"
      >
        <span className="text-4xl">{category.icon}</span>
        <div>
          <h2
            className="text-3xl font-bold"
            style={{
              fontFamily: 'var(--font-sora)',
              color: category.color,
              textShadow: `0 0 30px ${category.color}60`,
            }}
          >
            {category.category}
          </h2>
          <div className="h-px w-24 mt-2" style={{ background: `linear-gradient(to right, ${category.color}, transparent)` }} />
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.services.map((service, i) => (
          <ServiceCard
            key={service.id}
            service={service}
            tier={tier}
            categoryColor={category.color}
            index={i}
          />
        ))}
      </div>
    </section>
  )
}

export default function ServicesClient() {
  const [activeTier, setActiveTier] = useState<TierKey>('junior')
  const [activeCategory, setActiveCategory] = useState(siteConfig.serviceMenu[0].category)
  const [isSticky, setIsSticky] = useState(false)
  const tabBarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsSticky(!entry.isIntersecting),
      { threshold: 0, rootMargin: '-80px 0px 0px 0px' }
    )
    if (tabBarRef.current) observer.observe(tabBarRef.current)
    return () => observer.disconnect()
  }, [])

  // Track active category on scroll
  useEffect(() => {
    const handleScroll = () => {
      for (const cat of siteConfig.serviceMenu) {
        const el = document.getElementById(`category-${cat.category.toLowerCase()}`)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= 200 && rect.bottom > 200) {
          setActiveCategory(cat.category)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToCategory = (category: string) => {
    const el = document.getElementById(`category-${category.toLowerCase()}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setActiveCategory(category)
  }

  const tiers: { key: TierKey; label: string }[] = [
    { key: 'junior', label: siteConfig.pricingTiers.junior.label },
    { key: 'senior', label: siteConfig.pricingTiers.senior.label },
    { key: 'master', label: siteConfig.pricingTiers.master.label },
  ]

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-[#1A1018]" />
        <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#B76E79] opacity-10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#8E4585] opacity-10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-xs font-semibold text-[#B76E79] uppercase tracking-widest mb-4"
          >
            What We Offer
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-7xl font-extrabold gradient-text mb-6"
            style={{ fontFamily: 'var(--font-sora)' }}
          >
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-xl mx-auto leading-relaxed"
          >
            Every service is a bespoke experience, tailored to your unique goals
            and delivered with uncompromising precision.
          </motion.p>
        </div>
      </section>

      {/* Sticky Tab Bar Sentinel */}
      <div ref={tabBarRef} />

      {/* Pricing Tier Selector + Category Tabs — sticky */}
      <div
        className={`sticky top-16 z-40 transition-all duration-300 ${
          isSticky ? 'bg-black/80 backdrop-blur-xl border-b border-white/5 shadow-2xl' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center gap-4">
          {/* Tier Selector */}
          <div className="flex items-center gap-2 bg-white/5 rounded-full p-1 border border-white/10">
            {tiers.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveTier(key)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTier === key
                    ? 'bg-[#B76E79] text-[#FFF8F0] shadow-[0_0_16px_rgba(183,110,121,0.5)]'
                    : 'text-white/50 hover:text-white'
                }`}
              >
                {label.split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Tier description */}
          <AnimatePresence mode="wait">
            <motion.p
              key={activeTier}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="text-white/30 text-xs hidden sm:block"
            >
              {siteConfig.pricingTiers[activeTier].description}
            </motion.p>
          </AnimatePresence>

          {/* Spacer */}
          <div className="flex-1" />

          {/* Category Tabs */}
          <div className="flex items-center gap-1">
            {siteConfig.serviceMenu.map((cat) => (
              <button
                key={cat.category}
                onClick={() => scrollToCategory(cat.category)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 relative ${
                  activeCategory === cat.category ? 'text-white' : 'text-white/40 hover:text-white/70'
                }`}
              >
                <span>{cat.icon}</span>
                <span className="hidden sm:inline">{cat.category}</span>
                {activeCategory === cat.category && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
                    style={{ background: cat.color }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Service Categories */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {siteConfig.serviceMenu.map((category) => (
          <CategorySection key={category.category} category={category} tier={activeTier} />
        ))}
      </div>

      {/* Pricing Note */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="backdrop-blur-xl bg-white/5 rounded-2xl p-8 border border-white/8 text-center">
          <p className="text-white/50 text-sm leading-relaxed">
            <span className="text-white/80 font-semibold">Pricing Note:</span> All prices listed vary by
            styling tier. Junior stylists offer the same premium products and training — perfect for
            budget-conscious clients. A complimentary consultation is included with every booking.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            {(Object.entries(siteConfig.pricingTiers) as [TierKey, typeof siteConfig.pricingTiers.junior][]).map(([key, tier]) => (
              <div key={key} className="text-center px-6 py-3 rounded-xl bg-white/5 border border-white/8">
                <p className="text-white font-semibold text-sm">{tier.label}</p>
                <p className="text-white/40 text-xs mt-0.5">{tier.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
