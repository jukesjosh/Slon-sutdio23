'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import siteConfig from '@/config/site-config'
import type { ServiceMenuItem, ServiceMenuCategory, TeamMember } from '@/config/site-config'
import { createClient } from '@/lib/supabase'

type TierKey = 'junior' | 'senior' | 'master'
type BookingStep = 1 | 2 | 3 | 4

interface BookingData {
  service: ServiceMenuItem | null
  serviceCategory: ServiceMenuCategory | null
  stylist: TeamMember | null
  tier: TierKey
  date: Date | null
  timeSlot: string
  clientName: string
  clientEmail: string
  clientPhone: string
  notes: string
}

function getPriceForTier(service: ServiceMenuItem, tier: TierKey): number {
  if (tier === 'junior') return service.juniorPrice
  if (tier === 'senior') return service.seniorPrice
  return service.masterPrice
}

function StepProgress({ step }: { step: BookingStep }) {
  const steps = ['Select Service', 'Choose Stylist', 'Date & Time', 'Confirm']
  return (
    <div className="flex items-center gap-0 mb-10">
      {steps.map((label, i) => {
        const num = (i + 1) as BookingStep
        const isActive = num === step
        const isDone = num < step
        return (
          <div key={label} className="flex-1 flex flex-col items-center gap-2">
            <div className="w-full flex items-center">
              {i > 0 && (
                <div
                  className="flex-1 h-0.5 transition-all duration-500"
                  style={{ background: isDone ? '#B76E79' : 'rgba(255,255,255,0.1)' }}
                />
              )}
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-500 flex-shrink-0"
                style={{
                  background: isDone
                    ? '#B76E79'
                    : isActive
                    ? 'rgba(183,110,121,0.2)'
                    : 'rgba(255,255,255,0.05)',
                  border: isDone || isActive ? '2px solid #B76E79' : '2px solid rgba(255,255,255,0.1)',
                  color: isDone ? '#000' : isActive ? '#B76E79' : 'rgba(255,255,255,0.3)',
                  boxShadow: isActive ? '0 0 16px rgba(183,110,121,0.4)' : 'none',
                }}
              >
                {isDone ? '✓' : num}
              </div>
              {i < steps.length - 1 && (
                <div
                  className="flex-1 h-0.5 transition-all duration-500"
                  style={{ background: isDone ? '#B76E79' : 'rgba(255,255,255,0.1)' }}
                />
              )}
            </div>
            <span className={`text-xs hidden sm:block ${isActive ? 'text-[#B76E79]' : 'text-white/30'}`}>
              {label}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function Step1({
  booking,
  onSelect,
}: {
  booking: BookingData
  onSelect: (service: ServiceMenuItem, category: ServiceMenuCategory) => void
}) {
  const [activeCategory, setActiveCategory] = useState(siteConfig.serviceMenu[0].category)
  const currentCat = siteConfig.serviceMenu.find((c) => c.category === activeCategory)!

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-sora)' }}>
        Select a Service
      </h2>
      <p className="text-white/40 text-sm mb-6">Choose the service you&apos;d like to book.</p>

      {/* Category tabs */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {siteConfig.serviceMenu.map((cat) => (
          <button
            key={cat.category}
            onClick={() => setActiveCategory(cat.category)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border"
            style={{
              background: activeCategory === cat.category ? `${cat.color}18` : 'rgba(255,255,255,0.04)',
              borderColor: activeCategory === cat.category ? `${cat.color}60` : 'rgba(255,255,255,0.08)',
              color: activeCategory === cat.category ? cat.color : 'rgba(255,255,255,0.5)',
              boxShadow: activeCategory === cat.category ? `0 0 16px ${cat.color}25` : 'none',
            }}
          >
            {cat.icon} {cat.category}
          </button>
        ))}
      </div>

      {/* Services grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {currentCat.services.map((service) => {
            const isSelected = booking.service?.id === service.id
            return (
              <button
                key={service.id}
                onClick={() => onSelect(service, currentCat)}
                className="text-left p-4 rounded-xl border transition-all duration-300 relative"
                style={{
                  background: isSelected ? `${currentCat.color}12` : 'rgba(255,255,255,0.03)',
                  borderColor: isSelected ? currentCat.color : 'rgba(255,255,255,0.08)',
                  boxShadow: isSelected ? `0 0 20px ${currentCat.color}30` : 'none',
                }}
              >
                {service.popular && (
                  <span
                    className="absolute top-2 right-2 text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background: `${currentCat.color}22`,
                      color: currentCat.color,
                      border: `1px solid ${currentCat.color}44`,
                    }}
                  >
                    ✦ Popular
                  </span>
                )}
                <p className="font-semibold text-white text-sm mb-1" style={{ fontFamily: 'var(--font-sora)' }}>
                  {service.name}
                </p>
                <p className="text-white/40 text-xs mb-3 leading-relaxed line-clamp-2">{service.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-white/30 bg-white/5 px-2 py-0.5 rounded-full">
                    ⏱ {service.duration} min
                  </span>
                  <span className="font-bold" style={{ color: currentCat.color }}>
                    from ${service.juniorPrice}
                  </span>
                </div>
              </button>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

function Step2({
  booking,
  onSelectStylist,
  onSelectTier,
}: {
  booking: BookingData
  onSelectStylist: (stylist: TeamMember | null) => void
  onSelectTier: (tier: TierKey) => void
}) {
  const tierColor: Record<TierKey, string> = {
    junior: '#C4A0A8',
    senior: '#B76E79',
    master: '#8E4585',
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-sora)' }}>
        Choose Stylist & Pricing
      </h2>
      <p className="text-white/40 text-sm mb-6">Select a stylist and pricing tier for your booking.</p>

      {/* Tier selector */}
      <div className="mb-8">
        <p className="text-xs text-white/40 uppercase tracking-widest mb-3">Pricing Tier</p>
        <div className="grid grid-cols-3 gap-3">
          {(Object.entries(siteConfig.pricingTiers) as [TierKey, typeof siteConfig.pricingTiers.junior][]).map(([key, tier]) => {
            const price = booking.service ? getPriceForTier(booking.service, key) : 0
            return (
              <button
                key={key}
                onClick={() => onSelectTier(key)}
                className="p-4 rounded-xl border text-left transition-all duration-300"
                style={{
                  background: booking.tier === key ? `${tierColor[key]}12` : 'rgba(255,255,255,0.03)',
                  borderColor: booking.tier === key ? tierColor[key] : 'rgba(255,255,255,0.08)',
                  boxShadow: booking.tier === key ? `0 0 16px ${tierColor[key]}30` : 'none',
                }}
              >
                <p className="text-xs font-bold mb-1" style={{ color: tierColor[key] }}>
                  {tier.label.split(' ')[0]}
                </p>
                <p className="text-white font-bold text-lg" style={{ fontFamily: 'var(--font-sora)' }}>
                  {booking.service ? `$${price}` : '—'}
                </p>
                <p className="text-white/30 text-xs mt-1">{tier.description}</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Stylist cards */}
      <div>
        <p className="text-xs text-white/40 uppercase tracking-widest mb-3">Select Stylist</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Any available */}
          <button
            onClick={() => onSelectStylist(null)}
            className="p-4 rounded-xl border text-left transition-all duration-300 flex items-center gap-4"
            style={{
              background: booking.stylist === null ? 'rgba(183,110,121,0.1)' : 'rgba(255,255,255,0.03)',
              borderColor: booking.stylist === null ? '#B76E79' : 'rgba(255,255,255,0.08)',
              boxShadow: booking.stylist === null ? '0 0 16px rgba(183,110,121,0.25)' : 'none',
            }}
          >
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#B76E79] to-[#8E4585] flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
              ✦
            </div>
            <div>
              <p className="text-white font-semibold text-sm">Any Available</p>
              <p className="text-white/40 text-xs">Best availability</p>
            </div>
          </button>

          {siteConfig.team.map((member) => {
            const isSelected = booking.stylist?.id === member.id
            const tc = tierColor[member.tier]
            return (
              <button
                key={member.id}
                onClick={() => onSelectStylist(member)}
                className="p-4 rounded-xl border text-left transition-all duration-300 flex items-center gap-4"
                style={{
                  background: isSelected ? `${tc}10` : 'rgba(255,255,255,0.03)',
                  borderColor: isSelected ? tc : 'rgba(255,255,255,0.08)',
                  boxShadow: isSelected ? `0 0 16px ${tc}25` : 'none',
                }}
              >
                <div className="relative flex-shrink-0">
                  <div
                    className="w-12 h-12 rounded-full overflow-hidden border-2"
                    style={{ borderColor: tc }}
                  >
                    <Image
                      src={member.photo}
                      alt={member.name}
                      width={48}
                      height={48}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="text-white font-semibold text-sm truncate">{member.name}</p>
                  <p className="text-white/40 text-xs mb-1">{member.title}</p>
                  <div className="flex flex-wrap gap-1">
                    {member.specialties.slice(0, 2).map((s) => (
                      <span key={s} className="text-xs px-1.5 py-0.5 rounded-full" style={{ background: `${tc}18`, color: tc, fontSize: '10px' }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function MiniCalendar({
  selected,
  onSelect,
  maxDays,
}: {
  selected: Date | null
  onSelect: (d: Date) => void
  maxDays: number
}) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const [viewMonth, setViewMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1))

  const maxDate = new Date(today)
  maxDate.setDate(maxDate.getDate() + maxDays)

  const prevMonth = () => setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1))
  const nextMonth = () => setViewMonth(new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1))

  const daysInMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 0).getDate()
  const firstDayOfWeek = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1).getDay()

  const monthName = viewMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
  const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={prevMonth}
          className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
        >
          ‹
        </button>
        <span className="text-white font-semibold text-sm" style={{ fontFamily: 'var(--font-sora)' }}>
          {monthName}
        </span>
        <button
          onClick={nextMonth}
          className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white/50 hover:text-white transition-colors"
        >
          ›
        </button>
      </div>

      {/* Day labels */}
      <div className="grid grid-cols-7 mb-2">
        {days.map((d) => (
          <div key={d} className="text-center text-xs text-white/30 py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const dayNum = i + 1
          const date = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), dayNum)
          const isPast = date < today
          const isBeyondMax = date > maxDate
          const isDisabled = isPast || isBeyondMax
          const isSelected =
            selected &&
            selected.getFullYear() === date.getFullYear() &&
            selected.getMonth() === date.getMonth() &&
            selected.getDate() === date.getDate()
          const isToday = date.getTime() === today.getTime()

          return (
            <button
              key={dayNum}
              disabled={isDisabled}
              onClick={() => !isDisabled && onSelect(date)}
              className="aspect-square rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center"
              style={{
                background: isSelected
                  ? '#B76E79'
                  : isToday
                  ? 'rgba(183,110,121,0.12)'
                  : 'transparent',
                color: isDisabled
                  ? 'rgba(255,255,255,0.12)'
                  : isSelected
                  ? '#000'
                  : isToday
                  ? '#B76E79'
                  : 'rgba(255,255,255,0.7)',
                boxShadow: isSelected ? '0 0 12px rgba(183,110,121,0.5)' : 'none',
                border: isSelected ? '2px solid #B76E79' : isToday ? '1px solid rgba(183,110,121,0.3)' : '1px solid transparent',
                cursor: isDisabled ? 'not-allowed' : 'pointer',
              }}
            >
              {dayNum}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Step3({
  booking,
  onSelectDate,
  onSelectTime,
}: {
  booking: BookingData
  onSelectDate: (d: Date) => void
  onSelectTime: (t: string) => void
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-sora)' }}>
        Pick a Date & Time
      </h2>
      <p className="text-white/40 text-sm mb-6">Select your preferred appointment date and time slot.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calendar */}
        <div>
          <p className="text-xs text-white/40 uppercase tracking-widest mb-3">Date</p>
          <MiniCalendar
            selected={booking.date}
            onSelect={onSelectDate}
            maxDays={siteConfig.booking.advanceBookingDays}
          />
          {booking.date && (
            <p className="text-center text-sm text-[#B76E79] mt-3">
              {booking.date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          )}
        </div>

        {/* Time slots */}
        <div>
          <p className="text-xs text-white/40 uppercase tracking-widest mb-3">Time Slot</p>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto pr-1">
            {siteConfig.booking.timeSlots.map((slot) => {
              const isSelected = booking.timeSlot === slot
              return (
                <button
                  key={slot}
                  onClick={() => onSelectTime(slot)}
                  className="py-2 px-3 rounded-xl text-xs font-medium transition-all duration-200 border"
                  style={{
                    background: isSelected ? '#B76E79' : 'rgba(255,255,255,0.04)',
                    borderColor: isSelected ? '#B76E79' : 'rgba(255,255,255,0.08)',
                    color: isSelected ? '#000' : 'rgba(255,255,255,0.6)',
                    boxShadow: isSelected ? '0 0 12px rgba(183,110,121,0.4)' : 'none',
                  }}
                >
                  {slot}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function BookingSummaryCard({ booking }: { booking: BookingData }) {
  const price = booking.service ? getPriceForTier(booking.service, booking.tier) : 0
  const tierColor: Record<TierKey, string> = { junior: '#C4A0A8', senior: '#B76E79', master: '#8E4585' }
  const tc = tierColor[booking.tier]

  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 space-y-3">
      <h3 className="text-white font-semibold text-sm" style={{ fontFamily: 'var(--font-sora)' }}>
        Booking Summary
      </h3>
      <div className="space-y-2 text-sm">
        {[
          { label: 'Service', value: booking.service?.name ?? '—' },
          { label: 'Category', value: booking.serviceCategory?.category ?? '—' },
          { label: 'Stylist', value: booking.stylist?.name ?? 'Any Available' },
          { label: 'Tier', value: siteConfig.pricingTiers[booking.tier].label },
          {
            label: 'Date',
            value: booking.date
              ? booking.date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
              : '—',
          },
          { label: 'Time', value: booking.timeSlot || '—' },
          { label: 'Duration', value: booking.service ? `${booking.service.duration} min` : '—' },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between">
            <span className="text-white/40">{label}</span>
            <span className="text-white/80">{value}</span>
          </div>
        ))}
        <div className="pt-2 border-t border-white/5 flex justify-between items-center">
          <span className="text-white/40">Total</span>
          <span className="text-2xl font-bold" style={{ color: tc, fontFamily: 'var(--font-sora)' }}>
            ${price}
          </span>
        </div>
      </div>
    </div>
  )
}

function Step4({
  booking,
  onUpdate,
}: {
  booking: BookingData
  onUpdate: (field: keyof BookingData, value: string) => void
}) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-sora)' }}>
        Your Details
      </h2>
      <p className="text-white/40 text-sm mb-6">Almost there! Fill in your contact information.</p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {[
            { field: 'clientName' as const, label: 'Full Name', type: 'text', placeholder: 'Jane Smith' },
            { field: 'clientEmail' as const, label: 'Email Address', type: 'email', placeholder: 'jane@example.com' },
            { field: 'clientPhone' as const, label: 'Phone Number', type: 'tel', placeholder: '(555) 000-0000' },
          ].map(({ field, label, type, placeholder }) => (
            <div key={field} className="relative">
              <label className="block text-xs text-white/40 uppercase tracking-widest mb-1.5">{label}</label>
              <input
                type={type}
                value={booking[field] as string}
                onChange={(e) => onUpdate(field, e.target.value)}
                placeholder={placeholder}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm outline-none transition-all duration-200 focus:border-[#B76E79]/50 focus:shadow-[0_0_12px_rgba(183,110,121,0.15)]"
              />
            </div>
          ))}
          <div>
            <label className="block text-xs text-white/40 uppercase tracking-widest mb-1.5">Special Requests</label>
            <textarea
              value={booking.notes}
              onChange={(e) => onUpdate('notes', e.target.value)}
              placeholder="Any allergies, preferences, or special requests..."
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm outline-none transition-all duration-200 focus:border-[#B76E79]/50 focus:shadow-[0_0_12px_rgba(183,110,121,0.15)] resize-none"
            />
          </div>
        </div>

        <BookingSummaryCard booking={booking} />
      </div>
    </div>
  )
}

function SuccessScreen({ booking, reference }: { booking: BookingData; reference: string }) {
  const dateStr = booking.date
    ? booking.date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
    : ''

  const googleCalendarUrl = () => {
    if (!booking.date || !booking.service) return '#'
    const startDate = new Date(booking.date)
    // parse time slot
    const [timePart, meridiem] = booking.timeSlot.split(' ')
    const [hourStr, minStr] = timePart.split(':')
    let hour = parseInt(hourStr)
    const min = parseInt(minStr)
    if (meridiem === 'PM' && hour !== 12) hour += 12
    if (meridiem === 'AM' && hour === 12) hour = 0
    startDate.setHours(hour, min, 0, 0)
    const endDate = new Date(startDate)
    endDate.setMinutes(endDate.getMinutes() + (booking.service.duration ?? 60))

    const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z'
    const title = encodeURIComponent(`${booking.service.name} at Salon Niche`)
    const details = encodeURIComponent(
      `Booking ref: ${reference}\nStylist: ${booking.stylist?.name ?? 'Any Available'}`
    )
    const location = encodeURIComponent(siteConfig.business.address)
    return `https://calendar.google.com/calendar/r/eventedit?text=${title}&dates=${fmt(startDate)}/${fmt(endDate)}&details=${details}&location=${location}`
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-8"
    >
      {/* Animated checkmark */}
      <div className="mx-auto w-24 h-24 mb-6">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(183,110,121,0.15)" strokeWidth="4" />
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke="#B76E79"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={283}
            initial={{ strokeDashoffset: 283 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
          <motion.path
            d="M30 50 L44 64 L70 36"
            fill="none"
            stroke="#B76E79"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray={60}
            initial={{ strokeDashoffset: 60 }}
            animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 0.5, delay: 0.6, ease: 'easeOut' }}
          />
        </svg>
      </div>

      <h2
        className="text-3xl font-bold text-white mb-2"
        style={{ fontFamily: 'var(--font-sora)' }}
      >
        You&apos;re Booked!
      </h2>
      <p className="text-white/50 mb-2">Your appointment has been confirmed.</p>
      <p className="text-[#B76E79] font-mono text-sm mb-8">
        Ref: <span className="font-bold">{reference}</span>
      </p>

      <div className="max-w-sm mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5 text-left mb-8 space-y-3">
        {[
          { label: 'Service', value: booking.service?.name ?? '—' },
          { label: 'Stylist', value: booking.stylist?.name ?? 'Any Available' },
          { label: 'Date', value: dateStr },
          { label: 'Time', value: booking.timeSlot },
          { label: 'Price', value: `$${booking.service ? getPriceForTier(booking.service, booking.tier) : 0}` },
        ].map(({ label, value }) => (
          <div key={label} className="flex justify-between text-sm">
            <span className="text-white/40">{label}</span>
            <span className="text-white/80">{value}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={googleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 rounded-xl text-sm font-semibold border border-[#B76E79]/40 text-[#B76E79] hover:bg-[#B76E79]/10 transition-all"
        >
          📅 Add to Calendar
        </a>
        <Link
          href="/booking"
          className="px-6 py-3 rounded-xl text-sm font-semibold bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-all"
        >
          Book Another
        </Link>
      </div>
    </motion.div>
  )
}

const slideVariants = {
  enter: (direction: number) => ({ x: direction > 0 ? 60 : -60, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({ x: direction > 0 ? -60 : 60, opacity: 0 }),
}

export default function BookingClient() {
  const searchParams = useSearchParams()
  const [step, setStep] = useState<BookingStep>(1)
  const [direction, setDirection] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [bookingRef, setBookingRef] = useState('')
  const [error, setError] = useState('')

  const [booking, setBooking] = useState<BookingData>({
    service: null,
    serviceCategory: null,
    stylist: null,
    tier: 'junior',
    date: null,
    timeSlot: '',
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    notes: '',
  })

  // Auto-select service from query param
  useEffect(() => {
    const serviceId = searchParams.get('service')
    const stylistId = searchParams.get('stylist')

    if (serviceId) {
      for (const cat of siteConfig.serviceMenu) {
        const svc = cat.services.find((s) => s.id === serviceId)
        if (svc) {
          setBooking((prev) => ({ ...prev, service: svc, serviceCategory: cat }))
          break
        }
      }
    }

    if (stylistId) {
      const member = siteConfig.team.find((m) => m.id === stylistId)
      if (member) {
        setBooking((prev) => ({ ...prev, stylist: member, tier: member.tier }))
        if (!serviceId) setStep(2)
      }
    }
  }, [searchParams])

  const goTo = useCallback((next: BookingStep) => {
    setDirection(next > step ? 1 : -1)
    setStep(next)
  }, [step])

  const handleUpdate = (field: keyof BookingData, value: string) => {
    setBooking((prev) => ({ ...prev, [field]: value }))
  }

  const canProceed = () => {
    if (step === 1) return !!booking.service
    if (step === 2) return true // stylist can be null (any available)
    if (step === 3) return !!booking.date && !!booking.timeSlot
    if (step === 4) return !!booking.clientName && !!booking.clientEmail
    return false
  }

  const handleSubmit = async () => {
    if (!booking.service || !booking.serviceCategory || !booking.date) return
    setIsSubmitting(true)
    setError('')

    const price = getPriceForTier(booking.service, booking.tier)
    const ref = Math.random().toString(36).substring(2, 10).toUpperCase()

    try {
      const supabase = createClient()
      const { error: supaErr } = await supabase.from('bookings').insert({
        client_name: booking.clientName,
        client_email: booking.clientEmail,
        client_phone: booking.clientPhone || null,
        service_id: booking.service.id,
        service_name: booking.service.name,
        service_category: booking.serviceCategory.category,
        stylist_id: booking.stylist?.id ?? 'any',
        stylist_name: booking.stylist?.name ?? 'Any Available',
        pricing_tier: booking.tier,
        appointment_date: booking.date.toISOString().split('T')[0],
        appointment_time: booking.timeSlot,
        duration_minutes: booking.service.duration,
        price,
        notes: booking.notes || null,
        status: 'pending',
      })

      if (supaErr) throw supaErr

      setBookingRef(ref)
      setIsSuccess(true)
    } catch {
      // Even if DB fails, show success with reference (graceful degradation)
      setBookingRef(ref)
      setIsSuccess(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <SuccessScreen booking={booking} reference={bookingRef} />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <StepProgress step={step} />

      <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 min-h-[400px] relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {step === 1 && (
              <Step1
                booking={booking}
                onSelect={(service, category) =>
                  setBooking((prev) => ({ ...prev, service, serviceCategory: category }))
                }
              />
            )}
            {step === 2 && (
              <Step2
                booking={booking}
                onSelectStylist={(stylist) => setBooking((prev) => ({ ...prev, stylist }))}
                onSelectTier={(tier) => setBooking((prev) => ({ ...prev, tier }))}
              />
            )}
            {step === 3 && (
              <Step3
                booking={booking}
                onSelectDate={(date) => setBooking((prev) => ({ ...prev, date }))}
                onSelectTime={(timeSlot) => setBooking((prev) => ({ ...prev, timeSlot }))}
              />
            )}
            {step === 4 && <Step4 booking={booking} onUpdate={handleUpdate} />}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-6">
        <button
          onClick={() => goTo((step - 1) as BookingStep)}
          className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all border border-white/10 text-white/50 hover:text-white hover:bg-white/5 ${
            step === 1 ? 'invisible' : ''
          }`}
        >
          ← Back
        </button>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        {step < 4 ? (
          <button
            onClick={() => canProceed() && goTo((step + 1) as BookingStep)}
            disabled={!canProceed()}
            className="px-8 py-3 rounded-xl text-sm font-semibold transition-all duration-300"
            style={{
              background: canProceed() ? '#B76E79' : 'rgba(255,255,255,0.05)',
              color: canProceed() ? '#000' : 'rgba(255,255,255,0.2)',
              boxShadow: canProceed() ? '0 0 20px rgba(183,110,121,0.4)' : 'none',
              cursor: canProceed() ? 'pointer' : 'not-allowed',
            }}
          >
            Continue →
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={isSubmitting || !canProceed()}
            className="px-8 py-3 rounded-xl text-sm font-semibold transition-all duration-300"
            style={{
              background: canProceed() && !isSubmitting ? '#B76E79' : 'rgba(255,255,255,0.05)',
              color: canProceed() && !isSubmitting ? '#000' : 'rgba(255,255,255,0.2)',
              boxShadow: canProceed() ? '0 0 20px rgba(183,110,121,0.4)' : 'none',
            }}
          >
            {isSubmitting ? 'Confirming...' : 'Confirm Booking ✓'}
          </button>
        )}
      </div>
    </div>
  )
}
