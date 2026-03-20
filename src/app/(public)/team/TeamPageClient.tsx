'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import siteConfig from '@/config/site-config'
import type { TeamMember } from '@/config/site-config'

type TierKey = 'junior' | 'senior' | 'master'

const tierColors: Record<TierKey, string> = {
  junior: '#C4A0A8',
  senior: '#B76E79',
  master: '#8E4585',
}

const tierLabels: Record<TierKey, string> = {
  junior: 'Junior',
  senior: 'Senior',
  master: 'Master',
}

function TierBadge({ tier }: { tier: TierKey }) {
  const color = tierColors[tier]
  return (
    <span
      className="inline-block text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest"
      style={{
        background: `${color}18`,
        color,
        border: `1px solid ${color}40`,
        boxShadow: `0 0 8px ${color}25`,
      }}
    >
      {tierLabels[tier]}
    </span>
  )
}

function FeaturedMemberCard({ member, index }: { member: TeamMember; index: number }) {
  const isEven = index % 2 === 0
  const color = tierColors[member.tier]

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-3xl border border-white/10 backdrop-blur-xl bg-white/5 ${
        isEven ? '' : ''
      }`}
    >
      {/* Image */}
      <div className={`relative aspect-[4/5] lg:aspect-auto min-h-[400px] ${isEven ? 'order-first' : 'lg:order-last'}`}>
        <Image
          src={member.photo}
          alt={member.name}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(to right, transparent 60%, rgba(13,17,23,0.8))` }}
        />
        <div className="absolute inset-0" style={{ boxShadow: `inset 0 0 60px ${color}15` }} />
      </div>

      {/* Content */}
      <div className={`p-8 lg:p-12 flex flex-col justify-center ${isEven ? '' : ''}`}>
        <div className="mb-4">
          <TierBadge tier={member.tier} />
        </div>
        <h2
          className="text-3xl lg:text-4xl font-bold text-white mb-1"
          style={{ fontFamily: 'var(--font-sora)' }}
        >
          {member.name}
        </h2>
        <p className="text-white/50 mb-2">{member.title}</p>
        <div className="flex items-center gap-2 mb-6">
          <span
            className="text-xs px-2 py-1 rounded-full"
            style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}
          >
            {member.yearsExperience} yrs experience
          </span>
        </div>

        <p className="text-white/60 leading-relaxed mb-6">{member.bio}</p>

        <div className="mb-8">
          <p className="text-xs text-white/30 uppercase tracking-widest mb-3">Specialties</p>
          <div className="flex flex-wrap gap-2">
            {member.specialties.map((s) => (
              <span
                key={s}
                className="text-sm px-3 py-1 rounded-full font-medium"
                style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href={`/booking?stylist=${member.id}`}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300"
            style={{
              background: color,
              color: '#FFF8F0',
              boxShadow: `0 0 20px ${color}40`,
            }}
          >
            Book with {member.name.split(' ')[0]} →
          </Link>
          {member.instagram && (
            <a
              href={`https://instagram.com/${member.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm border border-white/10 text-white/50 hover:text-white hover:bg-white/5 transition-all"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
              </svg>
              @{member.instagram}
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

function TeamMemberCard({ member, index }: { member: TeamMember; index: number }) {
  const color = tierColors[member.tier]
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -4 }}
      className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden group transition-all duration-300 hover:border-white/20"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={member.photo}
          alt={member.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <TierBadge tier={member.tier} />
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-white font-bold text-lg mb-0.5" style={{ fontFamily: 'var(--font-sora)' }}>
          {member.name}
        </h3>
        <p className="text-white/40 text-sm mb-3">{member.title}</p>
        <div className="flex flex-wrap gap-1 mb-4">
          {member.specialties.map((s) => (
            <span key={s} className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${color}15`, color, fontSize: '11px' }}>
              {s}
            </span>
          ))}
        </div>
        <Link
          href={`/booking?stylist=${member.id}`}
          className="block text-center py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 border"
          style={{
            color,
            borderColor: `${color}40`,
            background: `${color}08`,
          }}
        >
          Book with {member.name.split(' ')[0]}
        </Link>
      </div>
    </motion.div>
  )
}

export default function TeamPageClient() {
  const featured = siteConfig.team.filter((m) => m.featured)
  const rest = siteConfig.team.filter((m) => !m.featured)

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[#1A1018]" />
        <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
        <div className="absolute top-20 left-1/3 w-96 h-96 rounded-full bg-[#8E4585] opacity-10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block text-xs font-semibold text-[#B76E79] uppercase tracking-widest mb-4"
          >
            Our People
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-7xl font-extrabold gradient-text mb-6"
            style={{ fontFamily: 'var(--font-sora)' }}
          >
            Meet the Artists
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            A collective of passionate beauty professionals dedicated to transforming your look and elevating your experience.
          </motion.p>
        </div>
      </section>

      {/* Tier Legend */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {(Object.entries(siteConfig.pricingTiers) as [TierKey, typeof siteConfig.pricingTiers.junior][]).map(([key, tier]) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 flex items-start gap-4"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-sm font-bold"
                style={{ background: `${tierColors[key]}18`, color: tierColors[key], border: `1px solid ${tierColors[key]}30` }}
              >
                {tierLabels[key][0]}
              </div>
              <div>
                <p className="text-white font-semibold text-sm mb-0.5">{tier.label}</p>
                <p className="text-white/40 text-xs">{tier.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Members */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="mb-10">
          <span className="text-xs font-semibold text-[#8E4585] uppercase tracking-widest">Featured Artists</span>
          <h2 className="text-3xl font-bold text-white mt-2" style={{ fontFamily: 'var(--font-sora)' }}>
            Our Stars
          </h2>
        </div>
        <div className="space-y-8">
          {featured.map((member, i) => (
            <FeaturedMemberCard key={member.id} member={member} index={i} />
          ))}
        </div>
      </section>

      {/* Rest of team */}
      {rest.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          <div className="mb-10">
            <span className="text-xs font-semibold text-[#B76E79] uppercase tracking-widest">Also Available</span>
            <h2 className="text-3xl font-bold text-white mt-2" style={{ fontFamily: 'var(--font-sora)' }}>
              More Specialists
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {rest.map((member, i) => (
              <TeamMemberCard key={member.id} member={member} index={i} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
