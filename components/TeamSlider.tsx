'use client'

import React, { useState, useRef } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function TeamSlider() {
  const teamImages = [
    { src: '/assets/team-1.png', alt: 'BrandStory Team Work 1' },
    { src: '/assets/team-2.png', alt: 'BrandStory Office Work 2' },
    { src: '/assets/team-3.png', alt: 'BrandStory Creative Team 3' },
    { src: '/assets/team-1.png', alt: 'BrandStory Strategy Session 4' },
    { src: '/assets/team-2.png', alt: 'BrandStory Workspace 5' },
    { src: '/assets/team-3.png', alt: 'BrandStory Collaboration 6' },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  // Touch Swipe Refs
  const touchStartX = useRef<number | null>(null)
  const touchEndX = useRef<number | null>(null)

  const minSwipeDistance = 50

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? teamImages.length - 1 : prev - 1))
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === teamImages.length - 1 ? 0 : prev + 1))
  }

  const onTouchStart = (e: React.TouchEvent) => {
    touchEndX.current = null
    touchStartX.current = e.targetTouches[0].clientX
  }

  const onTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX
  }

  const onTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return
    const distance = touchStartX.current - touchEndX.current
    const isLeftSwipe = distance > minSwipeDistance
    const isRightSwipe = distance < -minSwipeDistance

    if (isLeftSwipe) {
      nextSlide()
    } else if (isRightSwipe) {
      prevSlide()
    }
  }

  return (
    <section className="py-20 md:py-28 bg-[#04040A] relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Meet Our Expart Team
          </h2>

          {/* Functional Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prevSlide}
              aria-label="Previous team slide"
              className="w-12 h-12 rounded-full border border-white/20 bg-white/5 hover:bg-purple-600/40 hover:border-purple-400 flex items-center justify-center text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              aria-label="Next team slide"
              className="w-12 h-12 rounded-full bg-purple-600 hover:bg-purple-500 shadow-glow-sm flex items-center justify-center text-white transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-400"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Slider */}
        <div
          className="relative overflow-hidden rounded-3xl touch-pan-y cursor-grab active:cursor-grabbing"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex transition-transform duration-500 ease-out gap-6"
            style={{
              transform: `translateX(-${currentIndex * (100 / 3)}%)`,
            }}
          >
            {teamImages.map((img, idx) => (
              <div
                key={idx}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] flex-shrink-0 relative aspect-[4/3] rounded-2xl overflow-hidden glass-card group"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
