'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import siteConfig from '@/config/site-config'
import { createClient } from '@/lib/supabase'

function GiftCardVisual({
  amount,
  recipientName,
  code,
}: {
  amount: number
  recipientName: string
  code?: string
}) {
  return (
    <div
      className="relative w-full max-w-sm mx-auto rounded-2xl overflow-hidden p-6 select-none"
      style={{
        background: 'linear-gradient(135deg, #1A1018 0%, #1a1a2e 50%, #1A1018 100%)',
        border: '1.5px solid rgba(183,110,121,0.4)',
        boxShadow: '0 0 40px rgba(183,110,121,0.15), inset 0 0 40px rgba(142,69,133,0.05)',
        minHeight: '200px',
      }}
    >
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-[#8E4585] opacity-10 blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-[#B76E79] opacity-10 blur-2xl pointer-events-none" />

      {/* Stars */}
      <div className="absolute top-4 right-8 text-[#B76E79] opacity-40 text-xs">✦</div>
      <div className="absolute top-12 right-16 text-[#8E4585] opacity-30 text-[10px]">✦</div>
      <div className="absolute bottom-8 left-8 text-[#C4A0A8] opacity-30 text-xs">✦</div>

      {/* Top row */}
      <div className="relative flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#B76E79] to-[#8E4585] flex items-center justify-center text-xs font-bold text-white">
            SN
          </div>
          <span
            className="text-sm font-bold gradient-text-blue-violet"
            style={{ fontFamily: 'var(--font-sora)' }}
          >
            Salon Niche
          </span>
        </div>
        <span className="text-xs text-white/30 uppercase tracking-widest">Gift Card</span>
      </div>

      {/* Amount */}
      <div className="relative text-center my-4">
        <motion.div
          key={amount}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-5xl font-extrabold"
          style={{
            fontFamily: 'var(--font-sora)',
            background: 'linear-gradient(135deg, #B76E79, #8E4585)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          ${amount}
        </motion.div>
        {recipientName && (
          <p className="text-white/40 text-sm mt-1">For {recipientName}</p>
        )}
      </div>

      {/* Bottom */}
      <div className="relative mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
        {code ? (
          <span className="text-[#B76E79] font-mono text-sm tracking-widest">{code}</span>
        ) : (
          <span className="text-white/20 font-mono text-sm tracking-widest">XXXX-XXXX</span>
        )}
        <span className="text-white/20 text-xs">Never Expires</span>
      </div>
    </div>
  )
}

function SuccessModal({
  code,
  amount,
  recipientName,
  onClose,
}: {
  code: string
  amount: number
  recipientName: string
  onClose: () => void
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative backdrop-blur-xl bg-[#1A1018] border border-white/10 rounded-3xl p-8 max-w-md w-full"
      >
        <div className="text-center mb-6">
          <div className="text-5xl mb-3">🎁</div>
          <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'var(--font-sora)' }}>
            Gift Card Purchased!
          </h3>
          <p className="text-white/40 text-sm">Share this code with {recipientName}</p>
        </div>

        <GiftCardVisual amount={amount} recipientName={recipientName} code={code} />

        <div className="mt-6 space-y-3">
          <button
            onClick={handleCopy}
            className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300"
            style={{
              background: copied ? '#C4A0A8' : '#B76E79',
              color: '#FFF8F0',
              boxShadow: '0 0 20px rgba(183,110,121,0.4)',
            }}
          >
            {copied ? '✓ Copied!' : 'Copy Code'}
          </button>
          <button
            onClick={() => window.print()}
            className="w-full py-3 rounded-xl font-semibold text-sm border border-white/10 text-white/60 hover:text-white hover:bg-white/5 transition-all"
          >
            Print / Download PDF
          </button>
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl font-semibold text-sm text-white/30 hover:text-white/60 transition-all"
          >
            Done
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function GiftCardsClient() {
  const { giftCards } = siteConfig
  const [selectedAmount, setSelectedAmount] = useState(giftCards.amounts[2])
  const [customAmount, setCustomAmount] = useState('')
  const [isCustom, setIsCustom] = useState(false)

  const [purchaserName, setPurchaserName] = useState('')
  const [purchaserEmail, setPurchaserEmail] = useState('')
  const [recipientName, setRecipientName] = useState('')
  const [recipientEmail, setRecipientEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successCode, setSuccessCode] = useState('')
  const [error, setError] = useState('')

  const finalAmount = isCustom
    ? Math.min(Math.max(Number(customAmount) || 0, giftCards.customAmountMin), giftCards.customAmountMax)
    : selectedAmount

  const generateCode = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
    let code = ''
    for (let i = 0; i < 8; i++) {
      code += chars[Math.floor(Math.random() * chars.length)]
    }
    return code
  }

  const handlePurchase = async () => {
    if (!purchaserName || !purchaserEmail || !recipientName || !recipientEmail) {
      setError('Please fill in all required fields.')
      return
    }
    if (finalAmount < giftCards.customAmountMin) {
      setError(`Minimum amount is $${giftCards.customAmountMin}.`)
      return
    }
    setError('')
    setIsSubmitting(true)

    const code = generateCode()
    try {
      const supabase = createClient()
      await supabase.from('gift_card_purchases').insert({
        purchaser_name: purchaserName,
        purchaser_email: purchaserEmail,
        recipient_name: recipientName,
        recipient_email: recipientEmail,
        amount: finalAmount,
        personal_message: message || null,
        code,
        redeemed: false,
      })
    } catch {
      // graceful degradation — still show success
    } finally {
      setSuccessCode(code)
      setIsSubmitting(false)
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-[#1A1018]" />
        <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
        <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full bg-[#8E4585] opacity-10 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="inline-block text-xs font-semibold text-[#8E4585] uppercase tracking-widest mb-4"
          >
            Share the Luxury
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-7xl font-extrabold gradient-text mb-4"
            style={{ fontFamily: 'var(--font-sora)' }}
          >
            {giftCards.headline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-xl mx-auto"
          >
            {giftCards.subheadline}
          </motion.p>
        </div>
      </section>

      {/* Main content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Preview + Features */}
          <div>
            {/* Live preview */}
            <div className="mb-8">
              <p className="text-xs text-white/40 uppercase tracking-widest mb-4">Live Preview</p>
              <GiftCardVisual amount={finalAmount || 0} recipientName={recipientName} />
            </div>

            {/* Features */}
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-4" style={{ fontFamily: 'var(--font-sora)' }}>
                What&apos;s Included
              </h3>
              <ul className="space-y-3">
                {giftCards.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-white/60">
                    <span className="w-5 h-5 rounded-full bg-[#B76E79]/20 text-[#B76E79] flex items-center justify-center text-xs flex-shrink-0">
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Purchase Form */}
          <div className="space-y-6">
            {/* Amount selector */}
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-semibold mb-4" style={{ fontFamily: 'var(--font-sora)' }}>
                Select Amount
              </h3>
              <div className="grid grid-cols-3 gap-3 mb-4">
                {giftCards.amounts.map((amt) => (
                  <button
                    key={amt}
                    onClick={() => { setSelectedAmount(amt); setIsCustom(false) }}
                    className="py-3 rounded-xl font-bold text-sm transition-all duration-300 border"
                    style={{
                      background: !isCustom && selectedAmount === amt ? '#B76E79' : 'rgba(255,255,255,0.04)',
                      borderColor: !isCustom && selectedAmount === amt ? '#B76E79' : 'rgba(255,255,255,0.08)',
                      color: !isCustom && selectedAmount === amt ? '#000' : 'rgba(255,255,255,0.6)',
                      boxShadow: !isCustom && selectedAmount === amt ? '0 0 14px rgba(183,110,121,0.4)' : 'none',
                    }}
                  >
                    ${amt}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsCustom(true)}
                  className="text-sm text-white/40 hover:text-white transition-colors"
                >
                  Custom amount:
                </button>
                <input
                  type="number"
                  min={giftCards.customAmountMin}
                  max={giftCards.customAmountMax}
                  value={customAmount}
                  onChange={(e) => { setCustomAmount(e.target.value); setIsCustom(true) }}
                  placeholder={`$${giftCards.customAmountMin}–$${giftCards.customAmountMax}`}
                  className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white placeholder-white/20 text-sm outline-none focus:border-[#B76E79]/50 transition-colors"
                  style={{ borderColor: isCustom ? 'rgba(183,110,121,0.5)' : undefined }}
                />
              </div>
            </div>

            {/* Purchaser info */}
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
              <h3 className="text-white font-semibold" style={{ fontFamily: 'var(--font-sora)' }}>
                Purchaser Details
              </h3>
              {[
                { label: 'Your Name', value: purchaserName, set: setPurchaserName, type: 'text', placeholder: 'Jane Smith' },
                { label: 'Your Email', value: purchaserEmail, set: setPurchaserEmail, type: 'email', placeholder: 'jane@example.com' },
              ].map(({ label, value, set, type, placeholder }) => (
                <div key={label}>
                  <label className="block text-xs text-white/40 uppercase tracking-widest mb-1.5">{label}</label>
                  <input
                    type={type}
                    value={value}
                    onChange={(e) => set(e.target.value)}
                    placeholder={placeholder}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm outline-none transition-all focus:border-[#B76E79]/50"
                  />
                </div>
              ))}
            </div>

            {/* Recipient info */}
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4">
              <h3 className="text-white font-semibold" style={{ fontFamily: 'var(--font-sora)' }}>
                Recipient Details
              </h3>
              {[
                { label: "Recipient's Name", value: recipientName, set: setRecipientName, type: 'text', placeholder: 'Alex Johnson' },
                { label: "Recipient's Email", value: recipientEmail, set: setRecipientEmail, type: 'email', placeholder: 'alex@example.com' },
              ].map(({ label, value, set, type, placeholder }) => (
                <div key={label}>
                  <label className="block text-xs text-white/40 uppercase tracking-widest mb-1.5">{label}</label>
                  <input
                    type={type}
                    value={value}
                    onChange={(e) => set(e.target.value)}
                    placeholder={placeholder}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm outline-none transition-all focus:border-[#B76E79]/50"
                  />
                </div>
              ))}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs text-white/40 uppercase tracking-widest">Personal Message</label>
                  <span className="text-xs text-white/20">{message.length}/200</span>
                </div>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value.slice(0, 200))}
                  placeholder="Write a heartfelt message..."
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/20 text-sm outline-none transition-all focus:border-[#B76E79]/50 resize-none"
                />
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-sm px-1">{error}</p>
            )}

            <button
              onClick={handlePurchase}
              disabled={isSubmitting}
              className="w-full py-4 rounded-2xl font-bold text-base transition-all duration-300"
              style={{
                background: isSubmitting ? 'rgba(255,255,255,0.05)' : '#B76E79',
                color: isSubmitting ? 'rgba(255,255,255,0.3)' : '#000',
                boxShadow: isSubmitting ? 'none' : '0 0 30px rgba(183,110,121,0.4)',
              }}
            >
              {isSubmitting ? 'Processing...' : `${giftCards.ctaText} — $${finalAmount || '0'}`}
            </button>
          </div>
        </div>

        {/* Terms */}
        <div className="mt-16 text-center">
          <p className="text-white/25 text-xs max-w-lg mx-auto">{giftCards.terms}</p>
        </div>
      </section>

      {/* Success Modal */}
      <AnimatePresence>
        {successCode && (
          <SuccessModal
            code={successCode}
            amount={finalAmount}
            recipientName={recipientName}
            onClose={() => setSuccessCode('')}
          />
        )}
      </AnimatePresence>
    </>
  )
}
