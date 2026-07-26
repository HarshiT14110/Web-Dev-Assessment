'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { ChevronUp, ChevronDown } from 'lucide-react'

export default function WhyUsSection() {
  const [openIndex, setOpenIndex] = useState<number>(0)

  const items = [
    {
      title: 'Human-Driven & AI-Enabled Strategy',
      content:
        'We blend cutting-edge AI for data analysis, trend prediction, and optimization with human creativity, storytelling, and Abu Dhabi cultural insight. This ethical, balanced approach delivers innovative, emotionally resonant campaigns that ensure lasting engagement and strong ROI.',
    },
    {
      title: 'Transparency & Collaboration',
      content:
        'We maintain 100% transparency with real-time reporting dashboards, clear campaign metrics, and open communication lines so you always know where your investment is going and the results it generates.',
    },
    {
      title: 'Tailored, Results-Driven Innovation',
      content:
        "Every strategy is bespoke—crafted specifically to target Abu Dhabi's unique consumer behaviors, cultural nuances, and high-conversion channels for maximum return on ad spend (ROAS).",
    },
    {
      title: 'Growth Engineering Expertise',
      content:
        'Our multi-disciplinary team combines full-funnel digital marketing, conversion rate optimization (CRO), and advanced analytics to transform traffic into long-term customer value.',
    },
  ]

  return (
    <section id="why-us" className="py-20 md:py-28 bg-[#04040A] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            What Sets Us Apart as a Leading Digital Marketing Agency in Abu Dhabi
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Graphic Photo Container */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-xl aspect-[4/3] sm:aspect-[16/11] rounded-3xl overflow-hidden glass-card border border-purple-500/30 p-1 flex items-center justify-center shadow-glow-sm">
              <Image
                src="/assets/Frame 1707483033.png"
                alt="What sets us apart graphic"
                fill
                className="object-cover object-center rounded-2xl hover:scale-105 transition-transform duration-500"
                priority
              />
            </div>
          </div>

          {/* Right Column: Accordions */}
          <div className="lg:col-span-6 space-y-4">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div
                  key={idx}
                  className={`rounded-2xl transition-all duration-300 ${
                    isOpen
                      ? 'bg-purple-900/20 border border-purple-500/40 shadow-glow-sm'
                      : 'bg-[#0E0C1E]/60 border border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left font-semibold text-white text-base sm:text-lg focus:outline-none"
                  >
                    <span>{item.title}</span>
                    <span
                      className={`p-1.5 rounded-full ${
                        isOpen ? 'bg-purple-600 text-white' : 'bg-white/10 text-gray-400'
                      } transition-colors`}
                    >
                      {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-gray-300 font-normal leading-relaxed animate-in fade-in duration-300">
                      {item.content}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

        </div>
      </div>
    </section>
  )
}
