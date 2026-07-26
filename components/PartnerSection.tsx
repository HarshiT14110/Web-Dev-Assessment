'use client'

import React from 'react'
import Image from 'next/image'

export default function PartnerSection() {
  const cards = [
    {
      title: 'We Understand The Landscape',
      icon: '/assets/Frame 1707483070.png',
      description:
        "With deep local digital marketing expertise in Abu Dhabi, we provide sharp Abu Dhabi market insights into cultural nuances, affluent consumer behaviors, multilingual demands, and regulatory challenges. This insider knowledge helps us navigate the emirate's dynamic ecosystem from Hub71 startups to ADGM enterprises for authentic, impactful brand connections.",
    },
    {
      title: 'Tailored Strategies for Success',
      icon: '/assets/Frame 1707483071.png',
      description:
        "We craft fully customized digital strategies that address Abu Dhabi's unique digital marketing challenges, including intense competition, cultural diversity, and evolving trends. Blending global best practices with hyper-local insights, our approach delivers sustainable visibility, higher engagement, and measurable growth turning your brand into a preferred choice across the UAE.",
    },
    {
      title: 'Overcoming Market Challenges',
      icon: '/assets/Frame 1707483072.png',
      description:
        "Our team excels in tackling Abu Dhabi's specific digital marketing challenges, from multilingual audience targeting and rapid trend shifts to strict regulations and high expectations. Through data-driven, culturally attuned solutions, we create robust, adaptable strategies that ensure long-term success, strong ROI, and lasting brand preference in the competitive UAE landscape.",
    },
  ]

  return (
    <section id="partner" className="py-20 md:py-28 bg-[#04040A] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Your Trusted Digital Marketing Partner in Abu Dhabi
          </h2>
          <p className="text-base sm:text-lg text-gray-300 font-normal leading-relaxed max-w-3xl mx-auto">
            Selecting the right digital marketing partner in Abu Dhabi is essential to ensure your brand connects with the right audience, maximizes ROI, and achieves sustainable growth in a competitive market.
          </p>
        </div>

        {/* 3 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-[#0C0B1B] border border-white/10 hover:border-purple-500/40 p-8 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 group shadow-lg hover:shadow-glow-sm"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-2xl bg-purple-950/40 border border-purple-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Image
                  src={card.icon}
                  alt={card.title}
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-4 leading-snug group-hover:text-purple-300 transition-colors">
                {card.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-300 leading-relaxed font-normal">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
