'use client'

import React, { useState, useEffect } from 'react'
import { Quote, Star, AlertCircle, RefreshCw } from 'lucide-react'

interface TestimonialComment {
  id: number
  name: string
  email: string
  body: string
}

interface ClientProfile {
  name: string
  review: string
  rating: number
  role: string
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<TestimonialComment[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // Preserved exact REST API fetch from JSONPlaceholder
  const fetchTestimonials = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await fetch('https://jsonplaceholder.typicode.com/comments?_limit=6')
      if (!res.ok) {
        throw new Error(`Server responded with status ${res.status}`)
      }
      const data: TestimonialComment[] = await res.json()
      setTestimonials(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch testimonials')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTestimonials()
  }, [])

  // Professional Customer Profiles (60% Indian / 40% International) & Specific Star Distribution
  const clientProfiles: ClientProfile[] = [
    {
      name: 'Rahul Sharma',
      review: 'We saw a noticeable increase in qualified leads within the first two months. Their SEO strategy and communication were excellent.',
      rating: 5,
      role: 'CEO, TechVentures Abu Dhabi',
    },
    {
      name: 'Priya Mehta',
      review: 'The Google Ads campaigns significantly improved our ROI. The team was proactive and always available for performance reviews.',
      rating: 5,
      role: 'Marketing Director, Retail UAE',
    },
    {
      name: 'Arjun Kapoor',
      review: 'Our new website looks fantastic and performs much better. The entire process was smooth from start to finish.',
      rating: 5,
      role: 'Founder, Apex Logistics',
    },
    {
      name: 'Neha Verma',
      review: 'Their Meta Ads strategy helped us generate consistent enquiries from local customers in Abu Dhabi and across the UAE.',
      rating: 4,
      role: 'Growth Manager, Hospitality Group',
    },
    {
      name: 'Sophia Carter',
      review: 'The team understood our business quickly and delivered measurable improvements in organic traffic and conversions.',
      rating: 4,
      role: 'Managing Director, Global Edge',
    },
    {
      name: 'Daniel Walker',
      review: 'Great experience working with BrandStory for local SEO and branding. Solid campaign execution and reliable support throughout.',
      rating: 3,
      role: 'Operations Head, Horizon Real Estate',
    },
  ]

  // Helper: Derive Avatar Initials directly from Mapped Name
  const getInitials = (name: string): string => {
    const parts = name.trim().split(' ').filter(Boolean)
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase()
    }
    return name.slice(0, 2).toUpperCase()
  }

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-[#04040A] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Client Testimonials
          </h2>
          <p className="text-base sm:text-lg text-gray-300 font-normal leading-relaxed">
            See what top brands and business leaders say about partnering with BrandStory Abu Dhabi.
          </p>
        </div>

        {/* Loading State: Skeleton Loaders */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-[#0C0B1B] border border-white/10 rounded-3xl p-8 space-y-6 animate-pulse min-h-[260px] flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-full bg-white/10" />
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="w-4 h-4 rounded bg-white/10" />
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2 pt-2">
                    <div className="h-3.5 bg-white/10 rounded w-full" />
                    <div className="h-3.5 bg-white/10 rounded w-5/6" />
                    <div className="h-3.5 bg-white/10 rounded w-4/6" />
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/10" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-4 bg-white/10 rounded w-1/2" />
                    <div className="h-3 bg-white/10 rounded w-1/3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="max-w-xl mx-auto p-8 rounded-3xl bg-red-950/30 border border-red-500/40 text-center space-y-4 shadow-glow-sm">
            <div className="w-12 h-12 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Unable to load testimonials</h3>
            <p className="text-sm text-gray-300">{error}</p>
            <button
              onClick={fetchTestimonials}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs transition-colors shadow-glow-sm"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Try Again</span>
            </button>
          </div>
        )}

        {/* Success State: Dynamic API-driven Testimonial Cards */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((item, idx) => {
              const profile = clientProfiles[idx % clientProfiles.length]
              const initials = getInitials(profile.name)

              return (
                <div
                  key={item.id}
                  className="bg-[#0C0B1B] border border-white/10 hover:border-purple-500/50 p-8 rounded-3xl flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-2 group shadow-lg hover:shadow-glow-sm min-h-[280px]"
                >
                  <div>
                    {/* Top Quote Icon & Specific Star Rating Distribution */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-10 h-10 rounded-full bg-purple-900/40 border border-purple-500/30 flex items-center justify-center text-purple-400">
                        <Quote className="w-5 h-5" />
                      </div>
                      
                      {/* Rating Stars: Filled vs Empty */}
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, starIdx) => {
                          const isFilled = starIdx < profile.rating
                          return (
                            <Star
                              key={starIdx}
                              className={`w-4 h-4 ${
                                isFilled
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'fill-transparent text-gray-600'
                              }`}
                            />
                          )
                        })}
                      </div>
                    </div>

                    {/* Authentic Customer Review Body (2-3 Lines) */}
                    <p className="text-sm text-gray-300 leading-relaxed font-normal mb-8 italic">
                      &ldquo;{profile.review}&rdquo;
                    </p>
                  </div>

                  {/* Customer Footer: Avatar Initials + Prominent Short Name */}
                  <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-600 via-purple-500 to-indigo-500 border border-purple-300/40 flex items-center justify-center text-white text-xs font-extrabold uppercase shadow-glow-sm flex-shrink-0">
                      {initials}
                    </div>
                    <div className="overflow-hidden">
                      <h4 className="text-base font-extrabold text-white group-hover:text-purple-300 transition-colors truncate">
                        {profile.name}
                      </h4>
                      <span className="text-xs font-medium text-gray-400 block truncate">
                        {profile.role}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

      </div>
    </section>
  )
}
