'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ChevronDown, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: 'Digital marketing', href: '#services' },
    { label: 'Design', href: '#why-us' },
    { label: 'Content', href: '#experts' },
    { label: 'Production', href: '#case-studies' },
    { label: 'Technology', href: '#partner' },
    { label: 'Resources', href: '#faqs' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#05040B]/80 border-b border-white/10 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-1 group">
          <span className="text-2xl font-extrabold tracking-wider text-white group-hover:text-purple-300 transition-colors">
            BRANDSTORY
          </span>
          <span className="text-xs text-purple-400 font-semibold align-top border border-purple-400/40 rounded-full px-1 py-0.5 ml-0.5">
            ®
          </span>
        </Link>

        {/* Desktop Navigation Menu */}
        <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {navItems.map((item) => (
            <div key={item.label} className="relative group">
              <button className="flex items-center gap-1.5 text-sm font-medium text-gray-200 hover:text-white transition-colors py-2">
                {item.label}
                <ChevronDown className="w-3.5 h-3.5 text-gray-400 group-hover:text-purple-400 transition-transform group-hover:rotate-180 duration-200" />
              </button>
              
              {/* Dropdown Menu Mockup */}
              <div className="absolute top-full left-0 w-48 py-2 bg-[#0D0C1D] border border-white/10 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-2 group-hover:translate-y-0">
                <a href={item.href} className="block px-4 py-2 text-xs text-gray-300 hover:bg-purple-900/30 hover:text-white">
                  Overview
                </a>
                <a href={item.href} className="block px-4 py-2 text-xs text-gray-300 hover:bg-purple-900/30 hover:text-white">
                  Abu Dhabi Services
                </a>
              </div>
            </div>
          ))}
        </nav>

        {/* Right Action CTA Button */}
        <div className="hidden lg:flex items-center">
          <a
            href="#contact"
            className="px-6 py-2.5 rounded-full border border-purple-400/40 text-xs xl:text-sm font-semibold text-white bg-white/5 hover:bg-purple-600/30 hover:border-purple-400 transition-all duration-300 shadow-glow-sm hover:shadow-glow-lg transform hover:-translate-y-0.5"
          >
            GET QUOTE
          </a>
        </div>

        {/* Mobile Hamburger Icon */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0D0C1D] border-b border-white/10 px-4 pt-4 pb-6 space-y-3 animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-200 hover:text-white hover:bg-purple-900/30"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center px-6 py-3 rounded-full border border-purple-400/50 text-sm font-semibold text-white bg-purple-600/30"
            >
              GET QUOTE
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
