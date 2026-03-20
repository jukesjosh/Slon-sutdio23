import { Metadata } from 'next'
import { Suspense } from 'react'
import { siteConfig } from '@/config/site-config'
import BookingClient from './BookingClient'

export const metadata: Metadata = {
  title: siteConfig.pageSeo.booking.title,
  description: siteConfig.pageSeo.booking.description,
  openGraph: {
    title: siteConfig.pageSeo.booking.title,
    description: siteConfig.pageSeo.booking.description,
    images: [{ url: siteConfig.pageSeo.booking.ogImage, width: 1200, height: 630 }],
  },
}

function BookingLoading() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="h-12 bg-white/5 rounded-xl mb-8 animate-pulse" />
      <div className="h-96 bg-white/5 rounded-2xl animate-pulse" />
    </div>
  )
}

export default function BookingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-[#1A1018]" />
        <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" />
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#8E4585] opacity-10 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold text-[#B76E79] uppercase tracking-widest mb-4">
            Online Booking
          </span>
          <h1
            className="text-5xl sm:text-6xl font-extrabold gradient-text mb-4"
            style={{ fontFamily: 'var(--font-sora)' }}
          >
            {siteConfig.booking.headline}
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto">{siteConfig.booking.subheadline}</p>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-8 pb-24">
        <Suspense fallback={<BookingLoading />}>
          <BookingClient />
        </Suspense>
      </section>
    </>
  )
}
