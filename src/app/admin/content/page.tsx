'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase'
import siteConfig from '@/config/site-config'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'

type Tab = 'hero' | 'about' | 'services' | 'testimonials'

const tabs: { id: Tab; label: string }[] = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
]

function InputField({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  multiline?: boolean
  rows?: number
}) {
  return (
    <div>
      <label className="block text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wider">
        {label}
      </label>
      {multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all resize-none"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all"
        />
      )}
    </div>
  )
}

function SaveButton({
  loading,
  onClick,
}: {
  loading: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] text-white font-semibold text-sm hover:opacity-90 transition-all disabled:opacity-50"
    >
      {loading ? (
        <>
          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          Saving...
        </>
      ) : (
        <>
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
            <polyline points="17 21 17 13 7 13 7 21" />
            <polyline points="7 3 7 8 15 8" />
          </svg>
          Save Changes
        </>
      )}
    </button>
  )
}

// Hero Section
function HeroEditor() {
  const [data, setData] = useState({
    headline: siteConfig.hero.headline,
    subheadline: siteConfig.hero.subheadline,
    ctaText: siteConfig.hero.ctaText,
    ctaLink: siteConfig.hero.ctaLink,
    secondaryCtaText: siteConfig.hero.secondaryCtaText,
    secondaryCtaLink: siteConfig.hero.secondaryCtaLink,
  })
  const [loading, setLoading] = useState(false)

  const save = async () => {
    setLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('site_content')
        .upsert({ section: 'hero', data, updated_at: new Date().toISOString() })
      if (error) throw error
      toast.success('Hero content saved!')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5">
      <InputField label="Headline" value={data.headline} onChange={(v) => setData({ ...data, headline: v })} />
      <InputField label="Subheadline" value={data.subheadline} onChange={(v) => setData({ ...data, subheadline: v })} multiline rows={2} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <InputField label="Primary CTA Text" value={data.ctaText} onChange={(v) => setData({ ...data, ctaText: v })} />
        <InputField label="Primary CTA Link" value={data.ctaLink} onChange={(v) => setData({ ...data, ctaLink: v })} />
        <InputField label="Secondary CTA Text" value={data.secondaryCtaText} onChange={(v) => setData({ ...data, secondaryCtaText: v })} />
        <InputField label="Secondary CTA Link" value={data.secondaryCtaLink} onChange={(v) => setData({ ...data, secondaryCtaLink: v })} />
      </div>
      <div className="flex justify-end pt-2">
        <SaveButton loading={loading} onClick={save} />
      </div>
    </div>
  )
}

// About Section
function AboutEditor() {
  const [data, setData] = useState({
    headline: siteConfig.about.headline,
    story: [...siteConfig.about.story],
    mission: siteConfig.about.mission,
    stats: siteConfig.about.stats.map((s) => ({ ...s })),
  })
  const [loading, setLoading] = useState(false)

  const save = async () => {
    setLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('site_content')
        .upsert({ section: 'about', data, updated_at: new Date().toISOString() })
      if (error) throw error
      toast.success('About content saved!')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-5">
      <InputField label="Headline" value={data.headline} onChange={(v) => setData({ ...data, headline: v })} />
      {data.story.map((para, i) => (
        <InputField
          key={i}
          label={`Story Paragraph ${i + 1}`}
          value={para}
          onChange={(v) => {
            const updated = [...data.story]
            updated[i] = v
            setData({ ...data, story: updated })
          }}
          multiline
          rows={3}
        />
      ))}
      <InputField label="Mission Statement" value={data.mission} onChange={(v) => setData({ ...data, mission: v })} multiline rows={3} />
      <div>
        <label className="block text-white/60 text-xs font-medium mb-3 uppercase tracking-wider">Stats</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {data.stats.map((stat, i) => (
            <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-3 space-y-2">
              <input
                type="text"
                value={stat.value}
                onChange={(e) => {
                  const updated = [...data.stats]
                  updated[i] = { ...updated[i], value: e.target.value }
                  setData({ ...data, stats: updated })
                }}
                placeholder="Value"
                className="w-full bg-transparent text-[#00D4FF] text-sm font-bold focus:outline-none placeholder-white/20"
              />
              <input
                type="text"
                value={stat.label}
                onChange={(e) => {
                  const updated = [...data.stats]
                  updated[i] = { ...updated[i], label: e.target.value }
                  setData({ ...data, stats: updated })
                }}
                placeholder="Label"
                className="w-full bg-transparent text-white/50 text-xs focus:outline-none placeholder-white/20"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="flex justify-end pt-2">
        <SaveButton loading={loading} onClick={save} />
      </div>
    </div>
  )
}

// Services Section
function ServicesEditor() {
  const [services, setServices] = useState(siteConfig.services.map((s) => ({ ...s })))
  const [loading, setLoading] = useState(false)

  const save = async () => {
    setLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('site_content')
        .upsert({ section: 'services', data: services, updated_at: new Date().toISOString() })
      if (error) throw error
      toast.success('Services saved!')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      {services.map((service, i) => (
        <div
          key={i}
          className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 space-y-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{service.icon}</span>
            <h3 className="text-white/70 text-sm font-semibold">{service.name}</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Name"
              value={service.name}
              onChange={(v) => {
                const updated = [...services]
                updated[i] = { ...updated[i], name: v }
                setServices(updated)
              }}
            />
            <div className="grid grid-cols-2 gap-3">
              <InputField
                label="Price"
                value={service.price}
                onChange={(v) => {
                  const updated = [...services]
                  updated[i] = { ...updated[i], price: v }
                  setServices(updated)
                }}
              />
              <InputField
                label="Duration"
                value={service.duration}
                onChange={(v) => {
                  const updated = [...services]
                  updated[i] = { ...updated[i], duration: v }
                  setServices(updated)
                }}
              />
            </div>
          </div>
          <InputField
            label="Description"
            value={service.description}
            onChange={(v) => {
              const updated = [...services]
              updated[i] = { ...updated[i], description: v }
              setServices(updated)
            }}
            multiline
            rows={2}
          />
        </div>
      ))}
      <div className="flex justify-end pt-2">
        <SaveButton loading={loading} onClick={save} />
      </div>
    </div>
  )
}

// Testimonials Section
function TestimonialsEditor() {
  const [testimonials, setTestimonials] = useState(siteConfig.testimonials.map((t) => ({ ...t })))
  const [loading, setLoading] = useState(false)

  const save = async () => {
    setLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('site_content')
        .upsert({ section: 'testimonials', data: testimonials, updated_at: new Date().toISOString() })
      if (error) throw error
      toast.success('Testimonials saved!')
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-4">
      {testimonials.map((t, i) => (
        <div key={i} className="bg-white/[0.03] border border-white/10 rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00D4FF]/20 to-[#8B5CF6]/20 border border-white/10 flex items-center justify-center text-xs font-bold text-white">
              {t.avatar}
            </div>
            <span className="text-white/60 text-sm">{t.name}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField
              label="Name"
              value={t.name}
              onChange={(v) => {
                const updated = [...testimonials]
                updated[i] = { ...updated[i], name: v }
                setTestimonials(updated)
              }}
            />
            <InputField
              label="Role"
              value={t.role}
              onChange={(v) => {
                const updated = [...testimonials]
                updated[i] = { ...updated[i], role: v }
                setTestimonials(updated)
              }}
            />
          </div>
          <InputField
            label="Review Content"
            value={t.content}
            onChange={(v) => {
              const updated = [...testimonials]
              updated[i] = { ...updated[i], content: v }
              setTestimonials(updated)
            }}
            multiline
            rows={3}
          />
        </div>
      ))}
      <div className="flex justify-end pt-2">
        <SaveButton loading={loading} onClick={save} />
      </div>
    </div>
  )
}

export default function ContentEditorPage() {
  const [activeTab, setActiveTab] = useState<Tab>('hero')

  return (
    <div>
      <AdminPageHeader
        title="Content Editor"
        subtitle="Edit site content — changes save to database and override defaults"
      />

      {/* Info banner */}
      <div className="mb-6 bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 rounded-xl px-4 py-3 flex items-start gap-3">
        <svg className="w-4 h-4 text-[#8B5CF6] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <p className="text-white/50 text-xs leading-relaxed">
          Changes save to the <code className="text-[#8B5CF6]">site_content</code> table in Supabase and override default site config values. Ensure Supabase is connected for saves to persist.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-white/5 border border-white/10 rounded-xl p-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-[#00D4FF]/20 to-[#8B5CF6]/20 text-white border border-white/10'
                : 'text-white/40 hover:text-white/70'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'hero' && <HeroEditor />}
            {activeTab === 'about' && <AboutEditor />}
            {activeTab === 'services' && <ServicesEditor />}
            {activeTab === 'testimonials' && <TestimonialsEditor />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
