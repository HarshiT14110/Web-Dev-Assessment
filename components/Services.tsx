'use client'

import React from 'react'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export default function Services() {
  const services = [
    {
      title: 'Search Engine Optimization (SEO)',
      icon: '/assets/Search Engine Optimization (SEO).svg',
      description:
        "Search Engine Optimization (SEO) is crucial for enhancing your website's visibility and attracting organic traffic. Our SEO experts in Abu Dhabi implement proven strategies to improve rankings, drive qualified traffic, and secure top positions in search results (SERPs).",
      link: '#',
    },
    {
      title: 'Social Media Marketing (SMM)',
      icon: '/assets/Social Media Marketing (SMM).svg',
      description:
        "Boost your brand's presence with targeted social media marketing. We design compelling campaigns that capture attention and connect with audiences across Facebook, Instagram, TikTok, LinkedIn, and Twitter in Abu Dhabi.",
      link: '#',
    },
    {
      title: 'Pay Per Click (PPC)',
      icon: '/assets/Pay Per Click (PPC).svg',
      description:
        'We deliver performance-focused PPC campaign management tailored for businesses in Abu Dhabi. As a certified Google Partner and Meta Partner agency, we optimize pay-per-click campaigns to ensure maximum reach, high-quality leads, and the best return on investment.',
      link: '#',
    },
  ]

  return (
    <section id="services" className="py-20 md:py-28 bg-[#04040A] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Results-Driven Digital Marketing Services in Abu Dhabi, UAE
          </h2>
        </div>

        {/* 3 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="glass-card p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div>
                {/* Purple Icon Container */}
                <div className="w-16 h-16 rounded-full bg-purple-900/30 border border-purple-500/30 flex items-center justify-center mb-6 shadow-glow-sm group-hover:scale-110 transition-transform duration-300">
                  <Image
                    src={service.icon}
                    alt={service.title}
                    width={32}
                    height={32}
                    className="w-8 h-8 object-contain"
                  />
                </div>

                {/* Card Title */}
                <h3 className="text-xl font-bold text-white mb-4 leading-snug group-hover:text-purple-300 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-300 leading-relaxed mb-6 font-normal">
                  {service.description}
                </p>
              </div>

              {/* Know More Link */}
              <div className="pt-4 border-t border-white/5">
                <a
                  href={service.link}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-gray-300 group-hover:text-purple-300 transition-colors"
                >
                  <span>Know more</span>
                  <ArrowRight className="w-4 h-4 text-purple-400 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
