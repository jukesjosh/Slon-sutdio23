'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import siteConfig from '@/config/site-config'
import { BeforeAfterSlider } from '@/components/shared/BeforeAfterSlider'
import type { Transformation } from '@/config/site-config'

const categoryColors: Record<string, string> = {
  Hair: '#B76E79',
  Nails: '#8E4585',
  Skin: '#C4A0A8',
  Massage: '#B68C5A',
  All: 'rgba(255,255,255,0.5)',
}

function TransformationCard({ item, index }: { item: Transformation; index: number }) {
  const color = categoryColors[item.service] ?? '#B76E79'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden group hover:border-white/20 transition-all duration-300"
    >
      <div className="relative">
        <BeforeAfterSlider
          beforeSrc={item.beforeImage}
          afterSrc={item.afterImage}
          beforeAlt={`Before - ${item.description}`}
          afterAlt={`After - ${item.description}`}
        />
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <p className="text-white font-semibold text-sm mb-1" style={{ fontFamily: 'var(--font-sora)' }}>
              {item.description}
            </p>
            <p className="text-white/40 text-xs">by {item.stylist}</p>
          </div>
          <span
            className="text-xs px-2 py-1 rounded-full flex-shrink-0"
            style={{
              background: `${color}15`,
              color,
              border: `1px solid ${color}30`,
            }}
          >
            {item.service}
          </span>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {item.tags.map((tag) => (
            <span key={tag} className="text-xs text-white/30 bg-white/5 px-2 py-0.5 rounded border border-white/5">
              #{tag}
            </span>
          ))}
        </div>

        <Link
          href={`/booking?service=${item.service.toLowerCase()}`}
          className="block text-center py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 border"
          style={{
            color,
            borderColor: `${color}40`,
            background: `${color}08`,
          }}
        >
          Book This Look →
        </Link>
      </div>
    </motion.div>
  )
}

const filters = ['All', 'Hair', 'Nails', 'Skin']

export default function TransformationsClient() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered =
    activeFilter === 'All'
      ? siteConfig.transformations
      : siteConfig.transformations.filter((t) => t.service === activeFilter)

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[#1A1018]" />
        <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-96 h-96 rounded-full bg-[#B76E79] opacity-10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#8E4585] opacity-10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block text-xs font-semibold text-[#B76E79] uppercase tracking-widest mb-4"
          >
            Before &amp; After
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-7xl font-extrabold gradient-text mb-4"
            style={{ fontFamily: 'var(--font-sora)' }}
          >
            Transformations
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            Witness the artistry. Drag the slider to reveal the transformation.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex items-center gap-2 flex-wrap">
          {filters.map((f) => {
            const isActive = activeFilter === f
            const color = categoryColors[f]
            return (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border"
                style={{
                  background: isActive ? `${color}18` : 'rgba(255,255,255,0.04)',
                  borderColor: isActive ? `${color}60` : 'rgba(255,255,255,0.08)',
                  color: isActive ? color : 'rgba(255,255,255,0.5)',
                  boxShadow: isActive ? `0 0 14px ${color}25` : 'none',
                }}
              >
                {f}
              </button>
            )
          })}
          <span className="text-white/30 text-sm ml-2">{filtered.length} results</span>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <TransformationCard key={item.id} item={item} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-white/30">
            No transformations found for this filter.
          </div>
        )}
      </section>
    </>
  )
}
