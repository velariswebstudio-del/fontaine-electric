'use client'

import { useEffect, useRef } from 'react'
import { ArrowRight, ChevronDown, Shield, Zap, Award } from 'lucide-react'

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    setTimeout(() => el.classList.add('visible'), 100)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#091525]">
      {/* Background image with overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1621905251189-08b45249ff78?w=1920&q=80)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#091525]/95 via-[#091525]/80 to-[#091525]/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#091525] via-transparent to-transparent" />

      {/* Animated grid lines */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(#0ea5e9 1px, transparent 1px), linear-gradient(90deg, #0ea5e9 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div ref={ref} className="reveal max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[#0ea5e9]/10 border border-[#0ea5e9]/30 text-[#38bdf8] text-xs font-semibold px-4 py-2 rounded-full mb-8 backdrop-blur-sm">
            <Award className="w-3.5 h-3.5" />
            <span>Over 100 Years of Trusted Excellence — Est. 1920s</span>
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-6">
            Trusted Electrical &<br />
            <span className="gradient-text">Security Systems</span><br />
            for Over 100 Years
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed">
            Serving Manitoba's commercial, industrial, and institutional sectors.
            4th generation family business delivering integrated life safety and
            electrical solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-[#0ea5e9] hover:bg-[#38bdf8] text-white font-bold px-8 py-4 rounded-xl text-base transition-all duration-200 shadow-2xl shadow-[#0ea5e9]/30 hover:shadow-[#0ea5e9]/50 hover:-translate-y-0.5"
            >
              Request a Quote
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-xl text-base border border-white/20 hover:border-white/40 transition-all duration-200 backdrop-blur-sm"
            >
              View Our Services
            </a>
          </div>

          {/* Mini stats */}
          <div className="flex flex-wrap gap-6 sm:gap-10">
            {[
              { icon: Award, label: '100+ Years', sub: 'in Business' },
              { icon: Shield, label: '4th Generation', sub: 'Family Owned' },
              { icon: Zap, label: 'Full Turnkey', sub: 'Integration' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#0ea5e9]/15 border border-[#0ea5e9]/30 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#0ea5e9]" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm leading-none">{label}</div>
                  <div className="text-gray-400 text-xs mt-0.5">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#trust"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors group"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </a>
    </section>
  )
}
