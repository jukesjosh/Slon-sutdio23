'use client'
import { useRef, useState, useCallback } from 'react'
import Image from 'next/image'

interface BeforeAfterSliderProps {
  beforeSrc: string
  afterSrc: string
  beforeAlt?: string
  afterAlt?: string
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeAlt = 'Before',
  afterAlt = 'After',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    setPosition((x / rect.width) * 100)
  }, [])

  const onMouseDown = () => {
    isDragging.current = true
  }
  const onMouseMove = (e: React.MouseEvent) => {
    if (isDragging.current) updatePosition(e.clientX)
  }
  const onMouseUp = () => {
    isDragging.current = false
  }
  const onTouchMove = (e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX)
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setPosition((p) => Math.max(0, p - 5))
    else if (e.key === 'ArrowRight') setPosition((p) => Math.min(100, p + 5))
    else if (e.key === 'Home') setPosition(0)
    else if (e.key === 'End') setPosition(100)
  }

  return (
    <div
      ref={containerRef}
      role="slider"
      aria-label="Before and after comparison slider"
      aria-valuenow={Math.round(position)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      className="relative w-full aspect-[3/4] overflow-hidden rounded-xl cursor-col-resize select-none"
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchMove={onTouchMove}
      onKeyDown={onKeyDown}
    >
      {/* After image (full) */}
      <Image src={afterSrc} alt={afterAlt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />

      {/* Before image (clipped) */}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
        <Image
          src={beforeSrc}
          alt={beforeAlt}
          fill
          className="object-cover"
          style={{ width: `${10000 / Math.max(position, 1)}%`, maxWidth: 'none' }}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Divider */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_10px_rgba(183,110,121,0.6)]"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white shadow-[0_0_15px_rgba(183,110,121,0.5)] flex items-center justify-center">
          <span className="text-[#B76E79] text-xs font-bold select-none">⟷</span>
        </div>
      </div>

      {/* Labels */}
      <div className="absolute bottom-3 left-3 bg-[#2D1F2D]/70 backdrop-blur-sm text-[#FFF8F0] text-xs px-2 py-1 rounded-full pointer-events-none">
        Before
      </div>
      <div className="absolute bottom-3 right-3 bg-[#B76E79]/20 backdrop-blur-sm text-[#FFF8F0] text-xs px-2 py-1 rounded-full border border-[#B76E79]/40 pointer-events-none">
        After
      </div>
    </div>
  )
}
