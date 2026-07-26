'use client'

import React from 'react'
import Image from 'next/image'

export default function Statistics() {
  const stats = [
    { number: '350+', label: 'Campaigns Executed' },
    { number: '180+', label: 'Satisfied Clients' },
    { number: '10+', label: 'Satisfied Clients' },
    { number: '600+', label: 'Cups of Coffee' },
  ]

  return (
    <section className="py-16 md:py-24 bg-[#04040A] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Statistics Banner Wrapper */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#7042F8] via-[#855BFF] to-[#6A38F5] p-6 sm:p-10 md:p-14 shadow-glow-lg border border-purple-400/30">
          
          {/* Top Banner Row with Illustration and Title */}
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
            
            {/* Left Illustration Asset (Frame 1707483040.png) */}
            <div className="relative w-full md:w-1/2 h-36 sm:h-48 md:h-56">
              <Image
                src="/assets/Frame 1707483040.png"
                alt="Our Statistics Illustration"
                fill
                className="object-contain object-left-top md:object-left"
                priority
              />
            </div>

            {/* Right Title */}
            <div className="text-center md:text-right w-full md:w-1/2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight drop-shadow-md">
                Our Statistics
              </h2>
            </div>

          </div>

          {/* Stat Cards Grid */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-8 text-center shadow-xl border border-white/20 transform hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="text-4xl sm:text-5xl font-extrabold text-[#7C3AED] mb-2 tracking-tight group-hover:scale-105 transition-transform">
                  {stat.number}
                </div>
                <div className="text-sm sm:text-base font-semibold text-gray-700">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}
