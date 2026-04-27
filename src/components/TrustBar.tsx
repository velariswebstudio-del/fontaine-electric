'use client'

import { useEffect, useRef } from 'react'
import { Building2, GraduationCap, Stethoscope, Landmark, Factory, Shield } from 'lucide-react'

const stats = [
  { value: '100+', label: 'Years Experience' },
  { value: '4th', label: 'Generation Family' },
  { value: '500+', label: 'Projects Delivered' },
  { value: '24/7', label: 'Emergency Support' },
]

const industries = [
  { icon: Stethoscope, label: 'Hospitals' },
  { icon: GraduationCap, label: 'Schools' },
  { icon: Landmark, label: 'Government' },
  { icon: Building2, label: 'Commercial' },
  { icon: Factory, label: 'Industrial' },
  { icon: Shield, label: 'Life Safety' },
]

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="trust" ref={ref} className="bg-[#0f2035] border-y border-white/5">
      {/* Stats bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10 mb-14">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="reveal text-center"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-4xl lg:text-5xl font-extrabold gradient-text mb-1">{stat.value}</div>
              <div className="text-gray-400 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mb-12" />

        {/* Industries */}
        <div className="reveal text-center mb-8">
          <p className="text-gray-400 text-sm font-semibold tracking-widest uppercase">
            Trusted by Manitoba's Most Critical Sectors
          </p>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
          {industries.map(({ icon: Icon, label }, i) => (
            <div
              key={label}
              className="reveal flex flex-col items-center gap-3 p-4 rounded-xl bg-white/3 border border-white/5 hover:border-[#0ea5e9]/30 hover:bg-[#0ea5e9]/5 transition-all duration-300"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <Icon className="w-7 h-7 text-[#0ea5e9]" />
              <span className="text-white text-xs font-semibold text-center">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
