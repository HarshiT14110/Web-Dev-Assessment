'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Phone, Mail, Linkedin, Youtube, Facebook, Instagram, Twitter } from 'lucide-react'

export default function Footer() {
  const ourLinks = [
    'Digital Marketing Agency Abu Dhabi',
    'Digital Marketing Agency Sharjah',
    'Digital Marketing Agency in Dubai',
    'SEO Agency in Dubai',
    'Digital Marketing Agency Ajman',
    'PR Agency in Dubai',
    'B2B Company in Dubai',
    'Content Writing Company in Dubai',
  ]

  const servicesLinks = [
    'Digital Marketing Company Dubai',
    'UI UX Design Services Dubai',
    'Web Design Company in Dubai',
    'SEO Company in Dubai',
    'Social Media Marketing in Dubai',
    'Mobile App Marketing Services',
    'Email Marketing Services in Dubai',
    'PPC Agency in Dubai',
  ]

  const socialLinks = [
    { name: 'LinkedIn', icon: Linkedin, href: '#' },
    { name: 'Youtube', icon: Youtube, href: '#' },
    { name: 'Facebook', icon: Facebook, href: '#' },
    { name: 'Instagram', icon: Instagram, href: '#' },
    { name: 'Twitter', icon: Twitter, href: '#' },
  ]

  const locationServices = [
    'Digital Marketing Agency in Dubai',
    'Digital Marketing Agency in Al Ain',
    'Digital Marketing Agency in Qatar',
    'Digital Marketing Agency in Sharjah',
    'Digital Marketing Agency in Fujairah',
    'Digital Marketing Agency in Kuwait',
    'Digital Marketing Agency in Abu Dhabi',
    'Digital Marketing Agency in Ras Al Khaimah',
    'PR Agency in Dubai',
    'Digital Marketing Agency in Ajman',
    'Digital Marketing Agency in Bahrain',
    'Social Media Marketing Agency in Dubai',
    'PPC Agency in Dubai',
    'SEO Dubai',
    'Content Writers in Dubai',
  ]

  const partnerBadges = [
    { name: 'Google Partner', src: '/assets/Group 1171275603.png' },
    { name: 'Bing Partner', src: '/assets/Group 1171275604.png' },
    { name: 'Facebook Partner', src: '/assets/Group 1000002026.png' },
    { name: 'Hubspot Certified', src: '/assets/Group 1000002027.png' },
  ]

  return (
    <footer id="contact" className="bg-[#05040B] text-gray-400 border-t border-white/10 pt-16">
      
      {/* Top Small Tagline */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-xs text-gray-500">
        <span>Digital Marketing Agency Ajman</span>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10">
        
        {/* Column 1: Brand Info (4 Cols) */}
        <div className="lg:col-span-4 space-y-6">
          <Link href="/" className="flex items-center gap-1">
            <span className="text-2xl font-black tracking-wider text-white">
              BRANDSTORY
            </span>
            <span className="text-xs text-purple-400 font-semibold align-top border border-purple-400/40 rounded-full px-1 py-0.5 ml-0.5">
              ®
            </span>
          </Link>

          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-sm">
            The Brandstory team has industry expertise and cutting-edge digital capabilities to help clients connect with their audiences in complex environments. We can&apos;t wait for you join us on this journey!
          </p>

          <div>
            <button className="px-5 py-2 rounded-full border border-white/20 text-xs font-semibold text-white bg-white/5 hover:bg-purple-600/30 hover:border-purple-400 transition-all duration-300">
              Contact Sales
            </button>
          </div>

          <div className="text-xs text-gray-400 space-y-1">
            <span className="font-semibold text-gray-200 block">Head Office:</span>
            <p className="leading-relaxed">
              Villa No 1, Westar Les Maisonettes, District 10, Street 5 Jumeirah Village Circle, Dubai, United United Arab Emirates.
            </p>
          </div>
        </div>

        {/* Column 2: Our Links (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">
            Our Links
          </h4>
          <ul className="space-y-2 text-xs">
            {ourLinks.map((link, idx) => (
              <li key={idx}>
                <a href="#" className="hover:text-purple-300 transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Services (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">
            Services
          </h4>
          <ul className="space-y-2 text-xs">
            {servicesLinks.map((service, idx) => (
              <li key={idx}>
                <a href="#" className="hover:text-purple-300 transition-colors">
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">
            Contact
          </h4>
          <div className="space-y-3 text-xs">
            <p className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
              <span>Phone: +971 50 283 1855</span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" />
              <span>Email: info@brandstory.ae</span>
            </p>
            <div className="flex items-start gap-2 pt-1">
              <MapPin className="w-3.5 h-3.5 text-purple-400 flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                Address: G15, Al Moheri Plaza, opp DBC Building, Al Khabaisi Area, Deira Dubai - 81577, United Arab Emirates
              </span>
            </div>
          </div>
        </div>

        {/* Column 5: Follow Us (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h4 className="text-sm font-bold text-white uppercase tracking-wider">
            Follow us
          </h4>
          <ul className="space-y-2 text-xs">
            {socialLinks.map((social, idx) => {
              const IconComp = social.icon
              return (
                <li key={idx}>
                  <a href={social.href} className="inline-flex items-center gap-2 hover:text-purple-300 transition-colors">
                    <IconComp className="w-3.5 h-3.5 text-purple-400" />
                    <span>{social.name}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>

      </div>

      {/* Copyright Sub-Footer Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-xs text-gray-500 border-b border-white/10">
        Copyright © Brandstory. All Rights Reserved 2025 | Terms &amp; Conditions | Privacy Policy
      </div>

      {/* Partner Certification Badges Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-wrap justify-center items-center gap-6 sm:gap-10 border-b border-white/10">
        {partnerBadges.map((badge, idx) => (
          <div key={idx} className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10 hover:border-purple-400/40 transition-colors">
            <Image
              src={badge.src}
              alt={badge.name}
              width={24}
              height={24}
              className="w-6 h-6 object-contain"
            />
            <span className="text-xs font-semibold text-gray-300">{badge.name}</span>
          </div>
        ))}
      </div>

      {/* Final Map Section: Other Digital Marketing Services Location with Enhanced Map Brightness */}
      <div className="relative py-20 overflow-hidden bg-[#04040A]">
        {/* Map Background Image with Increased Visibility */}
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
          <Image
            src="/assets/Other Location.png"
            alt="UAE Map Location Background"
            fill
            className="object-cover object-center opacity-55 brightness-125 contrast-125 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#04040A]/80 via-transparent to-[#04040A]/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-center text-white mb-12 tracking-tight drop-shadow-sm">
            Other Digital Marketing Services Location
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {locationServices.map((loc, idx) => (
              <a
                key={idx}
                href="#"
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#0B091B]/85 backdrop-blur-md border border-white/15 hover:border-purple-500/60 hover:bg-purple-950/40 text-xs sm:text-sm font-semibold text-gray-200 hover:text-white transition-all duration-300 shadow-md hover:shadow-glow-sm group"
              >
                <span className="p-2 rounded-xl bg-purple-900/50 border border-purple-500/40 text-purple-300 group-hover:bg-purple-600 group-hover:text-white transition-colors flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <span className="truncate">{loc}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

    </footer>
  )
}
