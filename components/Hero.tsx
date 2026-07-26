'use client'

import React from 'react'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'

export default function Hero() {
  const brandLogosRow1 = [
    { name: 'atom INTERIORS', src: '/assets/image 19.svg' },
    { name: 'Hosachiguru', src: '/assets/cropped-shreemeralogo-Photoroom 1.svg' },
    { name: 'WICRGENESIS', src: '/assets/image 20-Photoroom 1.svg' },
    { name: 'Biogen', src: '/assets/image 21 1-Photoroom 1.svg' },
    { name: 'redseer', src: '/assets/image 23.svg' },
    { name: 'wintrust', src: '/assets/wintrust_logo.png.svg' },
  ]

  const brandLogosRow2 = [
    { name: 'HOLA', src: '/assets/image 26.svg' },
    { name: 'curtain label', src: '/assets/images (11)-Photoroom 1.svg' },
    { name: 'smartlinks', src: '/assets/images (3)-Photoroom 1.svg' },
    { name: 'TAKELEAP', src: '/assets/image 24.svg' },
    { name: 'T3', src: '/assets/g7ebupwX_400x400-Photoroom 1.svg' },
  ]

  return (
    <section className="relative overflow-hidden pt-12 pb-24 md:pt-20 md:pb-32 bg-[#04040A] min-h-[92vh] flex flex-col justify-between">
      
      {/* Background Graphic Asset: Frame 1707483068.png */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/assets/Frame 1707483068.png"
          alt="Purple glowing arc background net"
          fill
          className="object-cover object-top opacity-90"
          priority
        />
        {/* Subtle Gradient Blend at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#04040A] to-transparent" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center my-auto pt-8 sm:pt-12">
        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.15]">
          Digital Marketing Agency In Abu Dhabi
        </h1>

        {/* Subtitle Paragraph */}
        <p className="max-w-3xl mx-auto text-sm sm:text-base md:text-lg text-gray-300 font-normal leading-relaxed mb-10">
          Looking for a digital marketing agency in Abu Dhabi? With 12+ years of expertise, BrandStory delivers culturally intelligent, data-driven strategies that connect your brand with high-intent UAE audiences.
        </p>

        {/* CTA Button */}
        <div className="flex justify-center items-center mb-20">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-purple-400/40 bg-[#0B0919]/90 hover:bg-purple-900/40 hover:border-purple-400 text-white font-semibold text-sm sm:text-base transition-all duration-300 shadow-glow-sm hover:shadow-glow-lg transform hover:-translate-y-0.5 group"
          >
            <span className="p-1 rounded-full bg-white/10 group-hover:bg-purple-500 transition-colors">
              <ChevronRight className="w-4 h-4 text-white" />
            </span>
            <span>Get in Touch</span>
          </a>
        </div>
      </div>

      {/* Trusted Logos Section */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 w-full mt-auto">
        <p className="text-center text-sm font-semibold text-gray-300 uppercase tracking-widest mb-8">
          Trusted by Top Brands Across Industries
        </p>

        {/* Logos Row 1 */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16 mb-6 opacity-95">
          {brandLogosRow1.map((logo, idx) => (
            <div
              key={idx}
              className="relative h-10 w-24 sm:w-28 flex items-center justify-center p-1 grayscale contrast-125 brightness-150 hover:grayscale-0 hover:brightness-100 transition-all duration-300 transform hover:scale-105"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={100}
                height={40}
                className="max-h-8 w-auto object-contain"
              />
            </div>
          ))}
        </div>

        {/* Logos Row 2 */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16 opacity-95">
          {brandLogosRow2.map((logo, idx) => (
            <div
              key={idx}
              className="relative h-10 w-24 sm:w-28 flex items-center justify-center p-1 grayscale contrast-125 brightness-150 hover:grayscale-0 hover:brightness-100 transition-all duration-300 transform hover:scale-105"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={100}
                height={40}
                className="max-h-8 w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
