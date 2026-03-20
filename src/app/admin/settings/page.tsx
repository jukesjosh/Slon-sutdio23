'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase'
import siteConfig from '@/config/site-config'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'

function InputField({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  type?: string
  placeholder?: string
}) {
  return (
    <div>
      <label className="block text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wider">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all"
      />
    </div>
  )
}

function SectionCard({
  title,
  description,
  children,
  onSave,
  saving,
  delay = 0,
}: {
  title: string
  description?: string
  children: React.ReactNode
  onSave: () => void
  saving: boolean
  delay?: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
    >
      <div className="px-6 py-4 border-b border-white/5">
        <h2 className="text-white font-semibold text-sm" style={{ fontFamily: 'var(--font-sora)' }}>
          {title}
        </h2>
        {description && <p className="text-white/40 text-xs mt-0.5">{description}</p>}
      </div>
      <div className="p-6 space-y-4">
        {children}
        <div className="flex justify-end pt-2">
          <button
            onClick={onSave}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#00D4FF] to-[#8B5CF6] text-white font-semibold text-sm hover:opacity-90 transition-all disabled:opacity-50"
          >
            {saving ? (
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
                Save Section
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  )
}

async function saveToSupabase(key: string, value: unknown) {
  const supabase = createClient()
  const { error } = await supabase
    .from('site_settings')
    .upsert({ key, value, updated_at: new Date().toISOString() })
  if (error) throw error
}

export default function SettingsPage() {
  // Business Info
  const [business, setBusiness] = useState({
    name: siteConfig.business.name,
    tagline: siteConfig.business.tagline,
    phone: siteConfig.business.phone,
    email: siteConfig.business.email,
    address: siteConfig.business.address,
  })
  const [savingBusiness, setSavingBusiness] = useState(false)

  // Business Hours
  const [hours, setHours] = useState({
    weekdays: siteConfig.business.hours.weekdays,
    saturday: siteConfig.business.hours.saturday,
    sunday: siteConfig.business.hours.sunday,
  })
  const [savingHours, setSavingHours] = useState(false)

  // Social Links
  const [social, setSocial] = useState({
    instagram: siteConfig.footer.socialLinks.find((s) => s.platform === 'Instagram')?.href || '',
    facebook: siteConfig.footer.socialLinks.find((s) => s.platform === 'Facebook')?.href || '',
    tiktok: siteConfig.footer.socialLinks.find((s) => s.platform === 'TikTok')?.href || '',
  })
  const [savingSocial, setSavingSocial] = useState(false)

  // SEO
  const [seo, setSeo] = useState({
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
  })
  const [savingSeo, setSavingSeo] = useState(false)

  const save = async (
    key: string,
    value: unknown,
    setSaving: (b: boolean) => void,
    label: string
  ) => {
    setSaving(true)
    try {
      await saveToSupabase(key, value)
      toast.success(`${label} saved!`)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to save'
      if (msg.includes('relation') || msg.includes('does not exist') || msg.includes('42P01')) {
        toast.error('Run the Supabase schema.sql first to create the site_settings table.')
      } else {
        toast.error(msg)
      }
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <AdminPageHeader
        title="Settings"
        subtitle="Manage business info, hours, social links, and SEO"
      />

      <div className="space-y-6">
        {/* Business Info */}
        <SectionCard
          title="Business Information"
          description="Basic contact and identity details"
          onSave={() => save('business_info', business, setSavingBusiness, 'Business info')}
          saving={savingBusiness}
          delay={0.05}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputField label="Business Name" value={business.name} onChange={(v) => setBusiness({ ...business, name: v })} />
            <InputField label="Tagline" value={business.tagline} onChange={(v) => setBusiness({ ...business, tagline: v })} />
            <InputField label="Phone" value={business.phone} type="tel" onChange={(v) => setBusiness({ ...business, phone: v })} placeholder="(555) 123-4567" />
            <InputField label="Email" value={business.email} type="email" onChange={(v) => setBusiness({ ...business, email: v })} placeholder="hello@salonniche.com" />
          </div>
          <InputField label="Address" value={business.address} onChange={(v) => setBusiness({ ...business, address: v })} placeholder="123 Main St, City, State 00000" />
        </SectionCard>

        {/* Business Hours */}
        <SectionCard
          title="Business Hours"
          description="When your salon is open"
          onSave={() => save('business_hours', hours, setSavingHours, 'Business hours')}
          saving={savingHours}
          delay={0.1}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <InputField
              label="Weekdays"
              value={hours.weekdays}
              onChange={(v) => setHours({ ...hours, weekdays: v })}
              placeholder="Mon–Fri: 9AM–7PM"
            />
            <InputField
              label="Saturday"
              value={hours.saturday}
              onChange={(v) => setHours({ ...hours, saturday: v })}
              placeholder="Sat: 9AM–6PM"
            />
            <InputField
              label="Sunday"
              value={hours.sunday}
              onChange={(v) => setHours({ ...hours, sunday: v })}
              placeholder="Sun: 11AM–5PM"
            />
          </div>
        </SectionCard>

        {/* Social Links */}
        <SectionCard
          title="Social Media Links"
          description="Your salon's social media profiles"
          onSave={() => save('social_links', social, setSavingSocial, 'Social links')}
          saving={savingSocial}
          delay={0.15}
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wider">
                Instagram
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                  </svg>
                </span>
                <input
                  type="url"
                  value={social.instagram}
                  onChange={(e) => setSocial({ ...social, instagram: e.target.value })}
                  placeholder="https://instagram.com/..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wider">
                Facebook
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                  </svg>
                </span>
                <input
                  type="url"
                  value={social.facebook}
                  onChange={(e) => setSocial({ ...social, facebook: e.target.value })}
                  placeholder="https://facebook.com/..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wider">
                TikTok
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 text-sm font-bold">
                  ♪
                </span>
                <input
                  type="url"
                  value={social.tiktok}
                  onChange={(e) => setSocial({ ...social, tiktok: e.target.value })}
                  placeholder="https://tiktok.com/@..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all"
                />
              </div>
            </div>
          </div>
        </SectionCard>

        {/* SEO Settings */}
        <SectionCard
          title="SEO Settings"
          description="Page title and meta description for search engines"
          onSave={() => save('seo', seo, setSavingSeo, 'SEO settings')}
          saving={savingSeo}
          delay={0.2}
        >
          <InputField
            label="Page Title"
            value={seo.title}
            onChange={(v) => setSeo({ ...seo, title: v })}
            placeholder="Salon Name | Tagline"
          />
          <div>
            <label className="block text-white/60 text-xs font-medium mb-1.5 uppercase tracking-wider">
              Meta Description
            </label>
            <textarea
              value={seo.description}
              onChange={(e) => setSeo({ ...seo, description: e.target.value })}
              rows={3}
              placeholder="Brief description for search engines (150-160 characters)"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 focus:outline-none focus:border-[#00D4FF]/50 focus:ring-1 focus:ring-[#00D4FF]/20 transition-all resize-none"
            />
            <p className={`text-xs mt-1 ${seo.description.length > 160 ? 'text-red-400' : 'text-white/30'}`}>
              {seo.description.length}/160 characters
            </p>
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
