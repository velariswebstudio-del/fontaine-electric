'use client'

import { useEffect, useRef } from 'react'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'David Kowalski',
    title: 'Director of Facilities',
    org: 'Shared Health Manitoba',
    quote:
      'Fontaine Electric has been our go-to contractor for fire alarm and access control systems across three regional hospitals. Their knowledge of life safety code requirements is unmatched, and they deliver on time, every time.',
    stars: 5,
  },
  {
    name: 'Sandra Thiessen',
    title: 'Principal',
    org: 'Seven Oaks School Division',
    quote:
      "We've worked with Fontaine on multiple school builds over the past 15 years. They understand the unique security and communication needs of educational facilities, and the quality of their work speaks for itself.",
    stars: 5,
  },
  {
    name: 'Robert Hamel',
    title: 'VP Construction',
    org: 'Westgate Developments Inc.',
    quote:
      "When you need a single contractor who can handle everything from panel design to CCTV commissioning, Fontaine Electric is the answer. They've saved us significant coordination costs on three commercial projects.",
    stars: 5,
  },
  {
    name: 'Lisa Champagne',
    title: 'Property Manager',
    org: 'Manitoba Housing Authority',
    quote:
      "Reliable, professional, and knowledgeable. Their maintenance team keeps our buildings' safety systems running without interruption. I wouldn't trust this work to anyone else.",
    stars: 5,
  },
  {
    name: 'Mike Tran',
    title: 'Operations Manager',
    org: 'Palliser Furniture Ltd.',
    quote:
      'Fontaine installed our entire security and automation infrastructure across our Winnipeg manufacturing facilities. The integration between fire alarm and access control is seamless — exactly what we needed.',
    stars: 5,
  },
]

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.05 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="bg-[#0f2035] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-16">
          <p className="text-[#0ea5e9] text-sm font-bold tracking-widest uppercase mb-3">Client Testimonials</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Long-term partnerships built on reliability, precision, and trust.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <div
              key={t.name}
              className="reveal bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/8 hover:border-[#0ea5e9]/30 transition-all duration-300"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <Quote className="w-8 h-8 text-[#0ea5e9]/40 mb-4" />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div className="border-t border-white/10 pt-4">
                <div className="font-semibold text-white text-sm">{t.name}</div>
                <div className="text-gray-400 text-xs mt-0.5">{t.title}</div>
                <div className="text-[#0ea5e9] text-xs font-medium mt-0.5">{t.org}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Second row — 2 centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-2xl lg:max-w-4xl mx-auto">
          {testimonials.slice(3).map((t, i) => (
            <div
              key={t.name}
              className="reveal bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/8 hover:border-[#0ea5e9]/30 transition-all duration-300"
              style={{ transitionDelay: `${(i + 3) * 100}ms` }}
            >
              <Quote className="w-8 h-8 text-[#0ea5e9]/40 mb-4" />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div className="border-t border-white/10 pt-4">
                <div className="font-semibold text-white text-sm">{t.name}</div>
                <div className="text-gray-400 text-xs mt-0.5">{t.title}</div>
                <div className="text-[#0ea5e9] text-xs font-medium mt-0.5">{t.org}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
