'use client'
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import { createClient } from '@/lib/supabase'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'

type Status = 'new' | 'read' | 'replied'
type FilterStatus = 'all' | Status

interface Submission {
  id: string
  created_at: string
  name: string
  email: string
  phone: string | null
  service: string | null
  message: string
  status: Status
}

const statusConfig: Record<Status, { label: string; className: string }> = {
  new: {
    label: 'New',
    className: 'bg-[#00D4FF]/10 text-[#00D4FF] border border-[#00D4FF]/20',
  },
  read: {
    label: 'Read',
    className: 'bg-white/10 text-white/50 border border-white/10',
  },
  replied: {
    label: 'Replied',
    className: 'bg-[#00FFD1]/10 text-[#00FFD1] border border-[#00FFD1]/20',
  },
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function SubmissionsPage() {
  const [submissions, setSubmissions] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<FilterStatus>('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [notConfigured, setNotConfigured] = useState(false)
  const [updating, setUpdating] = useState<string | null>(null)

  const fetchSubmissions = useCallback(async () => {
    setLoading(true)
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from('contact_submissions')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        if (error.message.includes('relation') || error.message.includes('does not exist') || error.code === '42P01') {
          setNotConfigured(true)
        } else {
          throw error
        }
      } else {
        setSubmissions((data as Submission[]) || [])
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to load submissions'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchSubmissions()
  }, [fetchSubmissions])

  const updateStatus = async (id: string, newStatus: Status) => {
    setUpdating(id)
    try {
      const supabase = createClient()
      const { error } = await supabase
        .from('contact_submissions')
        .update({ status: newStatus })
        .eq('id', id)
      if (error) throw error
      setSubmissions((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: newStatus } : s))
      )
      toast.success(`Marked as ${newStatus}`)
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Update failed'
      toast.error(msg)
    } finally {
      setUpdating(null)
    }
  }

  const filtered = filter === 'all' ? submissions : submissions.filter((s) => s.status === filter)
  const counts = {
    all: submissions.length,
    new: submissions.filter((s) => s.status === 'new').length,
    read: submissions.filter((s) => s.status === 'read').length,
    replied: submissions.filter((s) => s.status === 'replied').length,
  }

  if (notConfigured) {
    return (
      <div>
        <AdminPageHeader title="Form Submissions" subtitle="Contact form inquiries" />
        <div className="backdrop-blur-xl bg-white/5 border border-[#8B5CF6]/20 rounded-2xl p-10 text-center">
          <div className="w-16 h-16 rounded-2xl bg-[#8B5CF6]/10 border border-[#8B5CF6]/20 flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-[#8B5CF6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
          </div>
          <h3 className="text-white font-semibold text-lg mb-2" style={{ fontFamily: 'var(--font-sora)' }}>
            Database Table Not Found
          </h3>
          <p className="text-white/50 text-sm max-w-md mx-auto mb-6">
            Run the SQL schema in your Supabase project to create the{' '}
            <code className="text-[#8B5CF6] bg-[#8B5CF6]/10 px-1.5 py-0.5 rounded">contact_submissions</code> table.
          </p>
          <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 text-left max-w-md mx-auto">
            <p className="text-white/40 text-xs mb-2 font-semibold uppercase tracking-wider">Instructions</p>
            <p className="text-white/40 text-xs font-mono space-y-1">
              <span className="block">1. Open Supabase SQL Editor</span>
              <span className="block">2. Run the schema from <strong className="text-white/60">supabase/schema.sql</strong></span>
              <span className="block">3. Enable Row Level Security policies</span>
            </p>
          </div>
          <button
            onClick={() => { setNotConfigured(false); fetchSubmissions() }}
            className="mt-6 px-5 py-2 rounded-xl bg-white/10 text-white/70 text-sm hover:bg-white/15 transition-all"
          >
            Retry Connection
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <AdminPageHeader
        title="Form Submissions"
        subtitle="Contact form inquiries from potential clients"
        action={
          <button
            onClick={fetchSubmissions}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white/60 text-sm hover:bg-white/10 hover:text-white/80 transition-all"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="23 4 23 10 17 10" />
              <polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
            </svg>
            Refresh
          </button>
        }
      />

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {(['all', 'new', 'read', 'replied'] as FilterStatus[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
              filter === f
                ? 'bg-gradient-to-r from-[#00D4FF]/20 to-[#8B5CF6]/20 text-white border border-white/15'
                : 'bg-white/5 border border-white/10 text-white/40 hover:text-white/70 hover:bg-white/8'
            }`}
          >
            {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            <span className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${filter === f ? 'bg-white/20' : 'bg-white/10'}`}>
              {counts[f]}
            </span>
          </button>
        ))}
      </div>

      {/* Table */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-16 bg-white/5 border border-white/10 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-12 text-center">
          <svg className="w-12 h-12 text-white/20 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
          <p className="text-white/40 text-sm">
            {filter === 'all' ? 'No submissions yet' : `No ${filter} submissions`}
          </p>
          <p className="text-white/25 text-xs mt-1">
            {filter === 'all' ? 'Submissions from the contact form will appear here' : 'Change filter to see other submissions'}
          </p>
        </div>
      ) : (
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-[1fr_1fr_auto_auto] gap-4 px-6 py-3 border-b border-white/5 text-white/30 text-xs uppercase tracking-wider">
            <span>Client</span>
            <span>Service / Message</span>
            <span>Date</span>
            <span>Status</span>
          </div>

          <div className="divide-y divide-white/5">
            {filtered.map((sub) => (
              <div key={sub.id}>
                <div
                  className="grid grid-cols-[1fr_1fr_auto_auto] gap-4 px-6 py-4 hover:bg-white/[0.02] transition-colors cursor-pointer items-center"
                  onClick={() => setExpandedId(expandedId === sub.id ? null : sub.id)}
                >
                  {/* Client */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00D4FF]/20 to-[#8B5CF6]/20 border border-white/10 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                      {sub.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-white/80 text-sm font-medium truncate">{sub.name}</p>
                      <p className="text-white/40 text-xs truncate">{sub.email}</p>
                    </div>
                  </div>

                  {/* Service / Message */}
                  <div className="min-w-0">
                    {sub.service && (
                      <p className="text-[#00D4FF]/70 text-xs mb-0.5">{sub.service}</p>
                    )}
                    <p className="text-white/40 text-xs truncate">{sub.message}</p>
                  </div>

                  {/* Date */}
                  <div className="text-white/30 text-xs whitespace-nowrap">
                    {formatDate(sub.created_at)}
                  </div>

                  {/* Status */}
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusConfig[sub.status].className}`}>
                      {statusConfig[sub.status].label}
                    </span>
                    <svg
                      className={`w-3 h-3 text-white/30 transition-transform ${expandedId === sub.id ? 'rotate-180' : ''}`}
                      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </div>

                {/* Expanded Row */}
                <AnimatePresence>
                  {expandedId === sub.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 py-5 bg-white/[0.02] border-t border-white/5">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-white/30 text-xs uppercase tracking-wider mb-1">Full Name</p>
                            <p className="text-white/80 text-sm">{sub.name}</p>
                          </div>
                          <div>
                            <p className="text-white/30 text-xs uppercase tracking-wider mb-1">Email</p>
                            <a href={`mailto:${sub.email}`} className="text-[#00D4FF] text-sm hover:underline">
                              {sub.email}
                            </a>
                          </div>
                          {sub.phone && (
                            <div>
                              <p className="text-white/30 text-xs uppercase tracking-wider mb-1">Phone</p>
                              <p className="text-white/80 text-sm">{sub.phone}</p>
                            </div>
                          )}
                        </div>
                        <div className="mb-4">
                          <p className="text-white/30 text-xs uppercase tracking-wider mb-2">Message</p>
                          <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                            <p className="text-white/70 text-sm leading-relaxed">{sub.message}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-white/30 text-xs mr-2">Mark as:</span>
                          {(['new', 'read', 'replied'] as Status[]).map((s) => (
                            <button
                              key={s}
                              onClick={() => updateStatus(sub.id, s)}
                              disabled={sub.status === s || updating === sub.id}
                              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all disabled:opacity-40 ${
                                sub.status === s
                                  ? statusConfig[s].className
                                  : 'bg-white/5 border border-white/10 text-white/50 hover:bg-white/10 hover:text-white/70'
                              }`}
                            >
                              {updating === sub.id ? (
                                <div className="w-3 h-3 border border-white/30 border-t-white rounded-full animate-spin" />
                              ) : (
                                statusConfig[s].label
                              )}
                            </button>
                          ))}
                          <a
                            href={`mailto:${sub.email}?subject=Re: Your inquiry at Salon Niche`}
                            className="ml-auto px-4 py-1.5 rounded-lg text-xs font-medium bg-gradient-to-r from-[#00D4FF]/20 to-[#8B5CF6]/20 text-[#00D4FF] border border-[#00D4FF]/20 hover:border-[#00D4FF]/40 transition-all"
                          >
                            Reply via Email
                          </a>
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
