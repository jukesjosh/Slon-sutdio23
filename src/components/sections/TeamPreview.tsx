'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import siteConfig from '@/config/site-config'

type TierKey = 'junior' | 'senior' | 'master'

const tierColors: Record<TierKey, string> = {
  junior: '#C4A0A8',
  senior: '#B76E79',
  master: '#8E4585',
}

export default function TeamPreview() {
  const featured = siteConfig.team.filter((m) => m.featured).slice(0, 3)

  return (
    <section className="relative py-24 bg-[#1A1018]">
      <div className="absolute inset-0 dot-pattern opacity-20 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold text-[#8E4585] uppercase tracking-widest">Our People</span>
          <h2
            className="text-4xl sm:text-5xl font-extrabold gradient-text mt-3 mb-4"
            style={{ fontFamily: 'var(--font-sora)' }}
          >
            Meet the Artists
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            A passionate collective dedicated to elevating your experience.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {featured.map((member, i) => {
            const color = tierColors[member.tier]
            return (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden group transition-all duration-300 hover:border-white/20"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded-full"
                      style={{
                        background: `${color}18`,
                        color,
                        border: `1px solid ${color}40`,
                      }}
                    >
                      {member.tier.charAt(0).toUpperCase() + member.tier.slice(1)}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-white font-bold text-lg mb-0.5" style={{ fontFamily: 'var(--font-sora)' }}>
                    {member.name}
                  </h3>
                  <p className="text-white/40 text-sm mb-3">{member.title}</p>
                  <div className="flex flex-wrap gap-1">
                    {member.specialties.slice(0, 2).map((s) => (
                      <span key={s} className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${color}15`, color, fontSize: '11px' }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/team"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-sm border border-white/10 text-white/70 hover:text-white hover:bg-white/5 transition-all duration-300"
          >
            View Full Team →
          </Link>
        </div>
      </div>
    </section>
  )
}
