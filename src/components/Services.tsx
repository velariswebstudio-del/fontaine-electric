'use client'

import { useEffect, useRef } from 'react'
import { Flame, Camera, Lock, Radio, Cpu, Zap, ArrowRight } from 'lucide-react'

const services = [
  {
    icon: Flame,
    title: 'Fire Alarm Systems',
    description:
      'Design, installation, and servicing of complete fire detection and suppression systems compliant with all Manitoba codes.',
    href: '#contact',
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/20',
  },
  {
    icon: Camera,
    title: 'Security & Surveillance',
    description:
      'High-definition CCTV, IP camera networks, and video analytics for comprehensive facility monitoring.',
    href: '#contact',
    color: 'text-[#0ea5e9]',
    bg: 'bg-[#0ea5e9]/10',
    border: 'border-[#0ea5e9]/20',
  },
  {
    icon: Lock,
    title: 'Access Control',
    description:
      'Card readers, biometrics, and cloud-managed access systems to protect every entry point of your facility.',
    href: '#contact',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
  },
  {
    icon: Radio,
    title: 'Communication Systems',
    description:
      'Intercoms, PA, nurse call, and data infrastructure for seamless building-wide communications.',
    href: '#contact',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    border: 'border-green-500/20',
  },
  {
    icon: Cpu,
    title: 'Automation Systems',
    description:
      'Intelligent building automation including lighting control, HVAC integration, and energy management.',
    href: '#contact',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'border-yellow-500/20',
  },
  {
    icon: Zap,
    title: 'Electrical Contracting',
    description:
      'Full-scope commercial and industrial electrical work — from new builds to retrofits and maintenance programs.',
    href: '#contact',
    color: 'text-[#0ea5e9]',
    bg: 'bg-[#0ea5e9]/10',
    border: 'border-[#0ea5e9]/20',
  },
]

export default function Services() {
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
    <section id="services" ref={ref} className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="reveal text-center mb-16">
          <p className="text-[#0ea5e9] text-sm font-bold tracking-widest uppercase mb-3">What We Do</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#091525] tracking-tight mb-4">
            Integrated Electrical &<br />Security Solutions
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            From a single fire alarm panel to a complete turnkey system integration — we deliver
            custom solutions for Manitoba's most demanding facilities.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <a
                key={service.title}
                href={service.href}
                className={`reveal service-card group flex flex-col p-7 rounded-2xl border bg-white shadow-sm hover:shadow-xl transition-all duration-300 ${service.border}`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className={`w-13 h-13 ${service.bg} rounded-xl p-3 mb-5 self-start`}>
                  <Icon className={`w-7 h-7 ${service.color}`} />
                </div>
                <h3 className="text-[#091525] font-bold text-lg mb-2 leading-tight">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed flex-1">{service.description}</p>
                <div className="mt-5 flex items-center gap-1.5 text-[#0ea5e9] text-sm font-semibold group-hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-4 h-4" />
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
