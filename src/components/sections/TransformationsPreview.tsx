'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import siteConfig from '@/config/site-config'

const categoryColors: Record<string, string> = {
  Hair: '#B76E79',
  Nails: '#8E4585',
  Skin: '#C4A0A8',
  Massage: '#B68C5A',
}

export default function TransformationsPreview() {
  const items = siteConfig.transformations.slice(0, 3)

  return (
    <section className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold text-[#B76E79] uppercase tracking-widest">Before &amp; After</span>
          <h2
            className="text-4xl sm:text-5xl font-extrabold gradient-text mt-3 mb-4"
            style={{ fontFamily: 'var(--font-sora)' }}
          >
            Real Results
          </h2>
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            Side-by-side proof of the transformations that happen here every day.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {items.map((item, i) => {
            const color = categoryColors[item.service] ?? '#B76E79'
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -4 }}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden group hover:border-white/20 transition-all duration-300"
              >
                {/* Side-by-side images */}
                <div className="flex aspect-[3/4]">
                  <div className="relative w-1/2 overflow-hidden">
                    <Image
                      src={item.beforeImage}
                      alt={`Before - ${item.description}`}
                      fill
                      className="object-cover"
                      sizes="25vw"
                    />
                    <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm text-white text-xs px-1.5 py-0.5 rounded-full">
                      Before
                    </div>
                  </div>
                  <div className="relative w-1/2 overflow-hidden border-l border-white/10">
                    <Image
                      src={item.afterImage}
                      alt={`After - ${item.description}`}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="25vw"
                    />
                    <div
                      className="absolute bottom-2 right-2 backdrop-blur-sm text-xs px-1.5 py-0.5 rounded-full border"
                      style={{
                        background: `${color}20`,
                        color,
                        borderColor: `${color}40`,
                      }}
                    >
                      After
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="text-white text-sm font-medium">{item.description}</p>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full flex-shrink-0"
                      style={{ background: `${color}15`, color, border: `1px solid ${color}30` }}
                    >
                      {item.service}
                    </span>
                  </div>
                  <p className="text-white/30 text-xs">by {item.stylist}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/transformations"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-sm border border-[#B76E79]/30 text-[#B76E79] hover:bg-[#B76E79]/10 transition-all duration-300"
          >
            See All Transformations →
          </Link>
        </div>
      </div>
    </section>
  )
}
