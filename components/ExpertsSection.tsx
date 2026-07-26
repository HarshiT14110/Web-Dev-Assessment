'use client'

import React from 'react'
import Image from 'next/image'

export default function ExpertsSection() {
  return (
    <section id="experts" className="py-20 md:py-28 bg-[#04040A] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Graphic Illustration Container */}
          <div className="lg:col-span-6 flex justify-center w-full">
            <div className="relative w-full max-w-xl aspect-[6/5] rounded-3xl overflow-hidden glass-card border border-purple-500/30 p-1 shadow-glow-sm bg-[#0E0C1E]/40">
              <Image
                src="/assets/men.png"
                alt="Digital Marketing Experts illustration"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 700px"
                className="object-cover object-center rounded-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Right Column: Text & Content */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              We are Digital Marketing Experts in Abu Dhabi
            </h2>

            <div className="space-y-4 text-base text-gray-300 leading-relaxed font-normal">
              <p className="relative pl-4 border-l-2 border-purple-500">
                BrandStory has been delivering digital marketing and growth engineering services to clients across Dubai and the UAE since 2014. With an expert team of digital marketers, we power up global brands through search engine optimization, Google Ads and Bing Ads, Social Media, influencer marketing, website design and development services.
              </p>

              <p className="relative pl-4 border-l-2 border-purple-500/40">
                Our expertise spans SEO, PPC, social media marketing, online reputation management, content strategy, email marketing, branding, and website development. Our goal is improving your business visibility, increasing qualified traffic, and converting engagement into real business value. At BrandStory, we skip shortcuts and deeply study Abu Dhabi&apos;s industry landscape, audience behavior, and competition to create digital campaigns that resonate locally.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
