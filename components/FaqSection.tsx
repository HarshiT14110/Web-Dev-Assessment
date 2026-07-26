'use client'

import React, { useState } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0)

  const faqs = [
    {
      question: 'How Does Digital Marketing Support Business Growth In Abu Dhabi?',
      answer:
        'Digital Marketing Helps Businesses In Abu Dhabi Build Visibility, Attract Relevant Audiences, And Convert Interest Into Leads Through A Mix Of Search, Social, Content, And Performance Channels.',
    },
    {
      question: 'Which Digital Marketing Channels Work Best For Abu Dhabi Businesses?',
      answer:
        'Search Engine Optimization (SEO), Pay-Per-Click (PPC) Advertising, Instagram & LinkedIn Social Media Campaigns, and Content Marketing drive the highest engagement and conversion in the Abu Dhabi market.',
    },
    {
      question: 'How Is Local Market Understanding Important In Digital Marketing?',
      answer:
        "Local expertise ensures cultural resonance, compliance with UAE regulatory standards, proper bilingual targeting (Arabic & English), and hyper-local positioning that connects with both Emirati citizens and expat residents.",
    },
    {
      question: 'How Long Does It Take To See Results From Digital Marketing?',
      answer:
        'PPC ad campaigns generate immediate traffic within days, while organic strategies like SEO and Content Marketing typically deliver scalable, long-term ROI within 3 to 6 months.',
    },
    {
      question: 'Can Digital Marketing Help Reach Both Local And Regional Audiences?',
      answer:
        'Yes, targeted digital campaigns can be precisely geofenced to reach Abu Dhabi residents as well as expanded across Dubai, the broader UAE, and GCC region.',
    },
  ]

  return (
    <section id="faqs" className="py-20 md:py-28 bg-[#04040A] relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            FAQ&apos;s
          </h2>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? 'bg-[#15122E] border border-purple-500/50 shadow-glow-sm'
                    : 'bg-[#0E0C1E]/80 border border-white/10 hover:border-white/20'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-semibold text-white text-base sm:text-lg focus:outline-none"
                >
                  <span className="pr-4">{faq.question}</span>
                  <span
                    className={`p-2 rounded-full flex-shrink-0 ${
                      isOpen ? 'bg-purple-600 text-white' : 'bg-white/10 text-gray-400'
                    } transition-colors`}
                  >
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-gray-300 font-normal leading-relaxed border-t border-white/5 animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
