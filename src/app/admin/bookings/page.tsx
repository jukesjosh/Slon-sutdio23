'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { useSupabase } from '@/components/providers/SupabaseProvider'

interface Booking {
  id: string
  created_at: string
  client_name: string
  client_email: string
  client_phone: string | null
  service_id: string
  service_name: string
  service_category: string
  stylist_id: string
  stylist_name: string
  pricing_tier: string
  appointment_date: string
  appointment_time: string
  duration_minutes: number
  price: number
  notes: string | null
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  add_ons: string[] | null
}

const statusConfig = {
  pending: { label: 'Pending', color: '#F59E0B', bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.3)' },
  confirmed: { label: 'Confirmed', color: '#00FFD1', bg: 'rgba(0,255,209,0.12)', border: 'rgba(0,255,209,0.3)' },
  cancelled: { label: 'Cancelled', color: '#EF4444', bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.3)' },
  completed: { label: 'Completed', color: 'rgba(255,255,255,0.4)', bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.15)' },
}

function StatusBadge({ status }: { status: Booking['status'] }) {
  const cfg = statusConfig[status]
  return (
    <span
      className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full"
      style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}
    >
      {cfg.label}
    </span>
  )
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

export default function AdminBookingsPage() {
  const { supabase } = useSupabase()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  // Filters
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterCategory, setFilterCategory] = useState('all')
  const [filterDate, setFilterDate] = useState('')

  const fetchBookings = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const { data, error: err } = await supabase
        .from('bookings')
        .select('*')
        .order('appointment_date', { ascending: false })
        .order('appointment_time', { ascending: true })

      if (err) throw err
      setBookings((data as Booking[]) ?? [])
    } catch (e) {
      setError('Could not load bookings. Check your Supabase connection.')
      console.error(e)
    } finally {
      setLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    fetchBookings()
  }, [fetchBookings])

  const updateStatus = async (id: string, status: Booking['status']) => {
    const { error: err } = await supabase.from('bookings').update({ status }).eq('id', id)
    if (!err) {
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)))
    }
  }

  const today = new Date().toISOString().split('T')[0]
  const weekStart = new Date()
  weekStart.setDate(weekStart.getDate() - weekStart.getDay())
  const weekStartStr = weekStart.toISOString().split('T')[0]

  const todayBookings = bookings.filter((b) => b.appointment_date === today)
  const weekBookings = bookings.filter((b) => b.appointment_date >= weekStartStr)
  const completedRevenue = bookings
    .filter((b) => b.status === 'completed')
    .reduce((sum, b) => sum + Number(b.price), 0)

  const categories = ['all', ...Array.from(new Set(bookings.map((b) => b.service_category)))]

  const filtered = bookings.filter((b) => {
    if (filterStatus !== 'all' && b.status !== filterStatus) return false
    if (filterCategory !== 'all' && b.service_category !== filterCategory) return false
    if (filterDate && b.appointment_date !== filterDate) return false
    return true
  })

  return (
    <div>
      <AdminPageHeader title="Bookings" subtitle="Manage all appointment bookings." />

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatCard label="Today" value={String(todayBookings.length)} color="#00D4FF" sub="appointments" />
        <StatCard label="This Week" value={String(weekBookings.length)} color="#8B5CF6" sub="appointments" />
        <StatCard label="Total Bookings" value={String(bookings.length)} color="#00FFD1" sub="all time" />
        <StatCard label="Revenue (Completed)" value={`$${completedRevenue.toFixed(0)}`} color="#F59E0B" sub="from completed" />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm outline-none focus:border-[#00D4FF]/50"
        >
          <option value="all">All Statuses</option>
          {Object.entries(statusConfig).map(([key, { label }]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm outline-none focus:border-[#00D4FF]/50"
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c === 'all' ? 'All Categories' : c}</option>
          ))}
        </select>
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white text-sm outline-none focus:border-[#00D4FF]/50"
        />
        {(filterStatus !== 'all' || filterCategory !== 'all' || filterDate) && (
          <button
            onClick={() => { setFilterStatus('all'); setFilterCategory('all'); setFilterDate('') }}
            className="px-4 py-2 rounded-xl text-sm text-white/40 hover:text-white border border-white/5 hover:bg-white/5 transition-all"
          >
            Clear filters
          </button>
        )}
        <span className="ml-auto text-white/30 text-sm self-center">{filtered.length} results</span>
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
          <p className="text-white/30 text-sm">Supabase tables may not be set up yet. Run the schema SQL first.</p>
          <button
            onClick={fetchBookings}
            className="mt-4 px-6 py-2 rounded-xl text-sm border border-white/10 text-white/50 hover:text-white transition-all"
          >
            Retry
          </button>
        </div>
      ) : filtered.length === 0 ? (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
          <p className="text-4xl mb-4">📅</p>
          <p className="text-white/50">No bookings found.</p>
          <p className="text-white/30 text-sm mt-1">Bookings will appear here when clients book appointments.</p>
        </div>
      ) : (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          {/* Table header */}
          <div className="grid grid-cols-[1fr_1fr_1fr_1fr_auto_auto] gap-4 px-6 py-3 border-b border-white/5 text-xs text-white/30 uppercase tracking-wider">
            <span>Date / Time</span>
            <span>Client</span>
            <span>Service</span>
            <span>Stylist</span>
            <span>Price</span>
            <span>Status</span>
          </div>

          {/* Rows */}
          <div className="divide-y divide-white/5">
            {filtered.map((booking) => (
              <div key={booking.id}>
                <button
                  onClick={() => setExpandedId(expandedId === booking.id ? null : booking.id)}
                  className="w-full grid grid-cols-[1fr_1fr_1fr_1fr_auto_auto] gap-4 px-6 py-4 text-left hover:bg-white/[0.02] transition-colors items-center"
                >
                  <div>
                    <p className="text-white text-sm">{booking.appointment_date}</p>
                    <p className="text-white/40 text-xs">{booking.appointment_time}</p>
                  </div>
                  <div>
                    <p className="text-white text-sm">{booking.client_name}</p>
                    <p className="text-white/40 text-xs truncate">{booking.client_email}</p>
                  </div>
                  <div>
                    <p className="text-white text-sm">{booking.service_name}</p>
                    <p className="text-white/40 text-xs">{booking.service_category}</p>
                  </div>
                  <p className="text-white/70 text-sm">{booking.stylist_name}</p>
                  <p className="text-[#00D4FF] font-bold text-sm">${Number(booking.price).toFixed(2)}</p>
                  <StatusBadge status={booking.status} />
                </button>

                {/* Expanded row */}
                <AnimatePresence>
                  {expandedId === booking.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 py-4 bg-white/[0.02] border-t border-white/5">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4 text-sm">
                          {[
                            { label: 'Phone', value: booking.client_phone || '—' },
                            { label: 'Tier', value: booking.pricing_tier },
                            { label: 'Duration', value: `${booking.duration_minutes} min` },
                            { label: 'Booking ID', value: booking.id.slice(0, 8) + '...' },
                          ].map(({ label, value }) => (
                            <div key={label}>
                              <p className="text-white/30 text-xs mb-0.5">{label}</p>
                              <p className="text-white/80">{value}</p>
                            </div>
                          ))}
                        </div>
                        {booking.notes && (
                          <div className="mb-4">
                            <p className="text-white/30 text-xs mb-0.5">Notes</p>
                            <p className="text-white/60 text-sm">{booking.notes}</p>
                          </div>
                        )}

                        {/* Action buttons */}
                        <div className="flex flex-wrap gap-2">
                          {booking.status !== 'confirmed' && (
                            <button
                              onClick={() => updateStatus(booking.id, 'confirmed')}
                              className="px-4 py-2 rounded-xl text-xs font-semibold transition-all"
                              style={{ background: 'rgba(0,255,209,0.15)', color: '#00FFD1', border: '1px solid rgba(0,255,209,0.3)' }}
                            >
                              Confirm
                            </button>
                          )}
                          {booking.status !== 'completed' && booking.status !== 'cancelled' && (
                            <button
                              onClick={() => updateStatus(booking.id, 'completed')}
                              className="px-4 py-2 rounded-xl text-xs font-semibold transition-all"
                              style={{ background: 'rgba(255,255,255,0.07)', color: 'rgba(255,255,255,0.6)', border: '1px solid rgba(255,255,255,0.12)' }}
                            >
                              Mark Complete
                            </button>
                          )}
                          {booking.status !== 'cancelled' && (
                            <button
                              onClick={() => updateStatus(booking.id, 'cancelled')}
                              className="px-4 py-2 rounded-xl text-xs font-semibold transition-all"
                              style={{ background: 'rgba(239,68,68,0.12)', color: '#EF4444', border: '1px solid rgba(239,68,68,0.3)' }}
                            >
                              Cancel
                            </button>
                          )}
                        </div>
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
