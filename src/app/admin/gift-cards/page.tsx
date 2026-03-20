'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { useSupabase } from '@/components/providers/SupabaseProvider'

interface GiftCardPurchase {
  id: string
  created_at: string
  purchaser_name: string
  purchaser_email: string
  recipient_name: string
  recipient_email: string
  amount: number
  personal_message: string | null
  code: string
  redeemed: boolean
  redeemed_at: string | null
}

function StatCard({ label, value, color, sub }: { label: string; value: string; color: string; sub?: string }) {
  return (
    <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-5">
      <p className="text-white/40 text-xs uppercase tracking-wider mb-2">{label}</p>
      <p className="text-3xl font-bold mb-1" style={{ color, fontFamily: 'var(--font-sora)' }}>{value}</p>
      {sub && <p className="text-white/30 text-xs">{sub}</p>}
    </div>
  )
}

export default function AdminGiftCardsPage() {
  const { supabase } = useSupabase()
  const [cards, setCards] = useState<GiftCardPurchase[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [filterRedeemed, setFilterRedeemed] = useState('all')
  const [copiedCode, setCopiedCode] = useState('')

  const fetchCards = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const { data, error: err } = await supabase
        .from('gift_card_purchases')
        .select('*')
        .order('created_at', { ascending: false })

      if (err) throw err
      setCards((data as GiftCardPurchase[]) ?? [])
    } catch (e) {
      setError('Could not load gift cards. Check your Supabase connection.')
      console.error(e)
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    fetchCards()
  }, [fetchCards])

  const markRedeemed = async (id: string) => {
    const { error: err } = await supabase
      .from('gift_card_purchases')
      .update({ redeemed: true, redeemed_at: new Date().toISOString() })
      .eq('id', id)
    if (!err) {
      setCards((prev) =>
        prev.map((c) => (c.id === id ? { ...c, redeemed: true, redeemed_at: new Date().toISOString() } : c))
      )
    }
  }

  const copyCode = async (code: string) => {
    await navigator.clipboard.writeText(code)
    setCopiedCode(code)
    setTimeout(() => setCopiedCode(''), 2000)
  }

  const totalSold = cards.length
  const totalValue = cards.reduce((sum, c) => sum + Number(c.amount), 0)
  const redeemedCount = cards.filter((c) => c.redeemed).length
  const unredeemed = cards.filter((c) => !c.redeemed)
  const unredeemedValue = unredeemed.reduce((sum, c) => sum + Number(c.amount), 0)

  const filtered = filterRedeemed === 'all'
    ? cards
    : filterRedeemed === 'redeemed'
    ? cards.filter((c) => c.redeemed)
    : cards.filter((c) => !c.redeemed)

  return (
    <div>
      <AdminPageHeader title="Gift Cards" subtitle="Manage gift card purchases and redemptions." />

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Sold" value={String(totalSold)} color="#8B5CF6" sub="gift cards" />
        <StatCard label="Total Value" value={`$${totalValue.toFixed(0)}`} color="#00D4FF" sub="all purchases" />
        <StatCard label="Redeemed" value={String(redeemedCount)} color="#F59E0B" sub={`of ${totalSold}`} />
        <StatCard label="Outstanding" value={`$${unredeemedValue.toFixed(0)}`} color="#00FFD1" sub="unredeemed value" />
      </div>

      {/* Filter */}
      <div className="flex gap-3 mb-6">
        <select
          value={filterRedeemed}
          onChange={(e) => setFilterRedeemed(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm outline-none focus:border-[#00D4FF]/50"
        >
          <option value="all">All Gift Cards</option>
          <option value="active">Active (Not Redeemed)</option>
          <option value="redeemed">Redeemed</option>
        </select>
        <span className="text-white/30 text-sm self-center ml-auto">{filtered.length} results</span>
      </div>

      {/* Content */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-14 bg-white/5 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : error ? (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
          <p className="text-4xl mb-4">⚠️</p>
          <p className="text-white/50 mb-2">{error}</p>
          <p className="text-white/30 text-sm">Make sure the gift_card_purchases table exists in your Supabase project.</p>
          <button
            onClick={fetchCards}
            className="mt-4 px-6 py-2 rounded-xl text-sm border border-white/10 text-white/50 hover:text-white transition-all"
          >
            Retry
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
          <p className="text-4xl mb-4">🎁</p>
          <p className="text-white/50">No gift cards found.</p>
          <p className="text-white/30 text-sm mt-1">Gift card purchases will appear here.</p>
        </div>
      ) : (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-[1fr_1fr_1fr_auto_auto] gap-4 px-6 py-3 border-b border-white/5 text-xs text-white/30 uppercase tracking-wider">
            <span>Date / Purchaser</span>
            <span>Recipient</span>
            <span>Code</span>
            <span>Amount</span>
            <span>Status</span>
          </div>

          {/* Rows */}
          <div className="divide-y divide-white/5">
            {filtered.map((card) => (
              <div key={card.id}>
                <button
                  onClick={() => setExpandedId(expandedId === card.id ? null : card.id)}
                  className="w-full grid grid-cols-[1fr_1fr_1fr_auto_auto] gap-4 px-6 py-4 text-left hover:bg-white/[0.02] transition-colors items-center"
                >
                  <div>
                    <p className="text-white text-sm">{card.purchaser_name}</p>
                    <p className="text-white/40 text-xs">
                      {new Date(card.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-white text-sm">{card.recipient_name}</p>
                    <p className="text-white/40 text-xs truncate">{card.recipient_email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <code className="text-[#00D4FF] text-sm font-mono">{card.code}</code>
                    <button
                      onClick={(e) => { e.stopPropagation(); copyCode(card.code) }}
                      className="text-white/20 hover:text-white/60 transition-colors text-xs"
                    >
                      {copiedCode === card.code ? '✓' : '⎘'}
                    </button>
                  </div>
                  <p className="text-[#8B5CF6] font-bold">${Number(card.amount).toFixed(0)}</p>
                  <span
                    className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={
                      card.redeemed
                        ? { background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.35)', border: '1px solid rgba(255,255,255,0.12)' }
                        : { background: 'rgba(0,255,209,0.12)', color: '#00FFD1', border: '1px solid rgba(0,255,209,0.3)' }
                    }
                  >
                    {card.redeemed ? 'Redeemed' : 'Active'}
                  </span>
                </button>

                <AnimatePresence>
                  {expandedId === card.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 py-4 bg-white/[0.02] border-t border-white/5">
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4 text-sm">
                          {[
                            { label: 'Purchaser Email', value: card.purchaser_email },
                            { label: 'Recipient Email', value: card.recipient_email },
                            { label: 'Redeemed At', value: card.redeemed_at ? new Date(card.redeemed_at).toLocaleDateString() : '—' },
                          ].map(({ label, value }) => (
                            <div key={label}>
                              <p className="text-white/30 text-xs mb-0.5">{label}</p>
                              <p className="text-white/70 text-sm truncate">{value}</p>
                            </div>
                          ))}
                        </div>
                        {card.personal_message && (
                          <div className="mb-4">
                            <p className="text-white/30 text-xs mb-0.5">Personal Message</p>
                            <p className="text-white/60 text-sm italic">&ldquo;{card.personal_message}&rdquo;</p>
                          </div>
                        )}
                        {!card.redeemed && (
                          <button
                            onClick={() => markRedeemed(card.id)}
                            className="px-4 py-2 rounded-xl text-xs font-semibold transition-all"
                            style={{ background: 'rgba(245,158,11,0.15)', color: '#F59E0B', border: '1px solid rgba(245,158,11,0.3)' }}
                          >
                            Mark as Redeemed
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
