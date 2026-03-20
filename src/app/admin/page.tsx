'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'
import siteConfig from '@/config/site-config'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'

const stats = [
  {
    label: 'Total Submissions',
    value: '0',
    sub: 'From contact form',
    color: '#00D4FF',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
  },
  {
    label: 'This Month',
    value: '0',
    sub: 'New inquiries',
    color: '#8B5CF6',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    label: 'Services Listed',
    value: String(siteConfig.services.length),
    sub: 'Active services',
    color: '#00FFD1',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="8" y1="6" x2="21" y2="6" />
        <line x1="8" y1="12" x2="21" y2="12" />
        <line x1="8" y1="18" x2="21" y2="18" />
        <line x1="3" y1="6" x2="3.01" y2="6" />
        <line x1="3" y1="12" x2="3.01" y2="12" />
        <line x1="3" y1="18" x2="3.01" y2="18" />
      </svg>
    ),
  },
  {
    label: 'Gallery Images',
    value: String(siteConfig.gallery.length),
    sub: 'In gallery',
    color: '#00D4FF',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <polyline points="21 15 16 10 5 21" />
      </svg>
    ),
  },
]

const quickActions = [
  {
    label: 'Edit Content',
    description: 'Update hero, services & about',
    href: '/admin/content',
    color: '#00D4FF',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    ),
  },
  {
    label: 'Upload Media',
    description: 'Manage gallery images',
    href: '/admin/media',
    color: '#8B5CF6',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="16 16 12 12 8 16" />
        <line x1="12" y1="12" x2="12" y2="21" />
        <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3" />
      </svg>
    ),
  },
  {
    label: 'View Submissions',
    description: 'Read contact form messages',
    href: '/admin/submissions',
    color: '#00FFD1',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: 'Settings',
    description: 'Business info & social links',
    href: '/admin/settings',
    color: '#00D4FF',
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    ),
  },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function AdminDashboard() {
  return (
    <div>
      <AdminPageHeader
        title="Dashboard"
        subtitle={`Welcome back. Managing ${siteConfig.business.name}.`}
      />

      {/* Live indicator */}
      <div className="flex items-center gap-2 mb-8">
        <div className="w-2 h-2 rounded-full bg-[#00FFD1] animate-pulse" />
        <span className="text-xs text-[#00FFD1] uppercase tracking-widest font-semibold">
          Live Dashboard
        </span>
      </div>

      {/* Stats Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={item}
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-white/20 transition-all group"
          >
            <div className="flex items-start justify-between mb-3">
              <p className="text-white/40 text-xs uppercase tracking-wider">{stat.label}</p>
              <div
                className="p-1.5 rounded-lg opacity-70 group-hover:opacity-100 transition-opacity"
                style={{ color: stat.color, background: `${stat.color}15` }}
              >
                {stat.icon}
              </div>
            </div>
            <p
              className="text-3xl font-bold mb-1"
              style={{ color: stat.color, fontFamily: 'var(--font-sora)' }}
            >
              {stat.value}
            </p>
            <p className="text-white/30 text-xs">{stat.sub}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mb-8"
      >
        <h2
          className="text-white font-semibold mb-4 text-sm uppercase tracking-wider"
          style={{ fontFamily: 'var(--font-sora)' }}
        >
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <motion.div key={action.label} variants={item}>
              <Link href={action.href}>
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-white/20 hover:bg-white/8 transition-all group cursor-pointer h-full">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all group-hover:scale-110"
                    style={{ color: action.color, background: `${action.color}15`, border: `1px solid ${action.color}25` }}
                  >
                    {action.icon}
                  </div>
                  <p
                    className="text-white font-semibold text-sm mb-1"
                    style={{ fontFamily: 'var(--font-sora)' }}
                  >
                    {action.label}
                  </p>
                  <p className="text-white/40 text-xs">{action.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Site Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
          <h2
            className="text-white font-semibold text-sm"
            style={{ fontFamily: 'var(--font-sora)' }}
          >
            Site Overview
          </h2>
          <span className="text-xs text-[#00D4FF]/60 bg-[#00D4FF]/10 px-2 py-1 rounded-full">
            From site config
          </span>
        </div>
        <div className="divide-y divide-white/5">
          {[
            { label: 'Business Name', value: siteConfig.business.name },
            { label: 'Tagline', value: siteConfig.business.tagline },
            { label: 'Phone', value: siteConfig.business.phone },
            { label: 'Email', value: siteConfig.business.email },
            { label: 'Address', value: siteConfig.business.address },
            { label: 'Hours (Weekdays)', value: siteConfig.business.hours.weekdays },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between px-6 py-3 hover:bg-white/[0.02] transition-colors"
            >
              <span className="text-white/40 text-xs">{row.label}</span>
              <span className="text-white/70 text-sm">{row.value}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
