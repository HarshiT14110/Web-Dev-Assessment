'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function CaseStudies() {
  const [slideOffset, setSlideOffset] = useState(0)

  const handlePrev = () => {
    setSlideOffset((prev) => (prev === 0 ? -10 : 0))
  }

  const handleNext = () => {
    setSlideOffset((prev) => (prev === 0 ? 10 : 0))
  }

  return (
    <section id="case-studies" className="py-20 md:py-28 bg-[#04040A] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header and Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight max-w-2xl leading-tight">
            Proven Digital Marketing Success Our Abu Dhabi Case Studies
          </h2>

          {/* Slider Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              aria-label="Previous case study"
              className="w-12 h-12 rounded-full border border-white/20 bg-white/5 hover:bg-purple-600/30 hover:border-purple-400 flex items-center justify-center text-white transition-all duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next case study"
              className="w-12 h-12 rounded-full bg-purple-600 hover:bg-purple-500 shadow-glow-sm flex items-center justify-center text-white transition-all duration-300"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Case Studies Asset Graphic (Frame 1707483054.png) */}
        <div className="relative w-full rounded-3xl overflow-hidden glass-card border border-white/10 p-2 sm:p-4 shadow-xl">
          <div
            className="relative w-full aspect-[16/9] sm:aspect-[2/1] transition-transform duration-500 ease-out"
            style={{ transform: `translateX(${slideOffset}px)` }}
          >
            <Image
              src="/assets/Frame 1707483054.png"
              alt="Proven Digital Marketing Success Case Studies"
              fill
              className="object-contain"
              priority
              sizes="(max-width: 1280px) 100vw, 1200px"
            />
          </div>
        </div>

      </div>
    </section>
  )
}
