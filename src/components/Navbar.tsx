'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Zap, Phone } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#091525]/95 backdrop-blur-md shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-[#0ea5e9] rounded-lg flex items-center justify-center group-hover:bg-[#38bdf8] transition-colors">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-base tracking-tight">FONTAINE</span>
              <span className="text-[#0ea5e9] text-xs font-semibold tracking-widest uppercase">Electric</span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link text-gray-300 hover:text-white text-sm font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="tel:+12044750000"
              className="hidden sm:flex items-center gap-2 text-gray-300 hover:text-white text-sm transition-colors"
            >
              <Phone className="w-4 h-4 text-[#0ea5e9]" />
              <span>(204) 475-0000</span>
            </a>
            <a
              href="#contact"
              className="hidden lg:inline-flex items-center gap-2 bg-[#0ea5e9] hover:bg-[#38bdf8] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 shadow-lg shadow-[#0ea5e9]/25"
            >
              Request a Quote
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-[#091525]/98 backdrop-blur-md border-t border-white/10">
          <div className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-gray-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg text-sm font-medium transition-all"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 bg-[#0ea5e9] hover:bg-[#38bdf8] text-white text-center font-semibold px-5 py-3 rounded-lg transition-colors"
            >
              Request a Quote
            </a>
            <a
              href="tel:+12044750000"
              className="flex items-center justify-center gap-2 text-gray-300 text-sm py-2"
            >
              <Phone className="w-4 h-4 text-[#0ea5e9]" />
              (204) 475-0000
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
