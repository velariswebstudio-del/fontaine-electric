'use client'

import { useEffect, useRef } from 'react'
import { CheckCircle2, Layers, Settings2, Users, ShieldCheck, Clock } from 'lucide-react'
import Image from 'next/image'

const reasons = [
  {
    icon: Layers,
    title: 'Turnkey System Integration',
    desc: 'Single-source accountability from design through commissioning — no coordination gaps.',
  },
  {
    icon: Settings2,
    title: 'Custom-Designed Solutions',
    desc: 'Every system is engineered to your facility\'s exact requirements, not a template.',
  },
  {
    icon: Users,
    title: 'Long-Term Client Relationships',
    desc: 'Decades-long partnerships with Manitoba\'s hospitals, schools, and government buildings.',
  },
  {
    icon: ShieldCheck,
    title: 'High-Reliability Safety Systems',
    desc: 'Life safety is our core — systems designed to perform when it matters most.',
  },
  {
    icon: CheckCircle2,
    title: 'Code Compliant & Certified',
    desc: 'Full compliance with Manitoba building codes, ULC standards, and ESA requirements.',
  },
  {
    icon: Clock,
    title: 'Responsive Maintenance Support',
    desc: 'Service contracts and rapid response teams keep your systems operational year-round.',
  },
]

export default function WhyUs() {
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
    <section id="why-us" ref={ref} className="bg-[#091525] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <div className="reveal relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80"
                alt="Technician working on electrical panel"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-[#091525]/60 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 bg-[#0ea5e9] rounded-2xl p-5 shadow-2xl shadow-[#0ea5e9]/30">
              <div className="text-white font-extrabold text-3xl leading-none">100+</div>
              <div className="text-blue-100 text-xs font-semibold mt-1">Years of Excellence</div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div className="reveal mb-12">
              <p className="text-[#0ea5e9] text-sm font-bold tracking-widest uppercase mb-3">Why Fontaine Electric</p>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
                The Standard for<br />Commercial Safety Systems
              </h2>
              <p className="text-gray-400 text-base leading-relaxed">
                When Manitoba's hospitals, schools, and government facilities need electrical and
                security systems they can depend on — they call Fontaine Electric. Our century of
                experience means we've solved problems your next contractor hasn't encountered yet.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {reasons.map((reason, i) => {
                const Icon = reason.icon
                return (
                  <div
                    key={reason.title}
                    className="reveal flex gap-3"
                    style={{ transitionDelay: `${i * 80}ms` }}
                  >
                    <div className="flex-shrink-0 w-9 h-9 bg-[#0ea5e9]/15 border border-[#0ea5e9]/30 rounded-lg flex items-center justify-center mt-0.5">
                      <Icon className="w-4.5 h-4.5 text-[#0ea5e9]" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm mb-1">{reason.title}</h4>
                      <p className="text-gray-400 text-xs leading-relaxed">{reason.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
