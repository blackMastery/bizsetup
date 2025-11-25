'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-white/95 backdrop-blur-sm'
    } border-b border-gray-100`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-2xl font-bold font-playfair gradient-text">
              BizSetup
            </Link>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#services"
              onClick={(e) => scrollToSection(e, '#services')}
              className="text-gray-600 hover:text-teal-700 transition"
            >
              Services
            </a>
            <a
              href="#pricing"
              onClick={(e) => scrollToSection(e, '#pricing')}
              className="text-gray-600 hover:text-teal-700 transition"
            >
              Pricing
            </a>
            <a
              href="#how-it-works"
              onClick={(e) => scrollToSection(e, '#how-it-works')}
              className="text-gray-600 hover:text-teal-700 transition"
            >
              How It Works
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="btn-primary text-white px-6 py-2 rounded-full font-medium"
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
