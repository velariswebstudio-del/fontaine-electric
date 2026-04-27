'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { Milestone } from 'lucide-react'

const timeline = [
  { year: '1920s', event: 'Founded in Winnipeg by the Fontaine family as an electrical services company.' },
  { year: '1960s', event: 'Expanded into life safety systems — one of Manitoba\'s first specialist integrators.' },
  { year: '1990s', event: 'Third generation takes over; adds access control and CCTV to service offering.' },
  { year: '2010s', event: 'Fourth generation leads company into building automation and smart systems.' },
  { year: 'Today', event: 'Over 100 years strong — still family-owned, still Manitoba\'s trusted partner.' },
]

export default function About() {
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
    <section id="about" ref={ref} className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Story */}
          <div>
            <div className="reveal mb-10">
              <p className="text-[#0ea5e9] text-sm font-bold tracking-widest uppercase mb-3">Our Story</p>
              <h2 className="text-4xl lg:text-5xl font-extrabold text-[#091525] tracking-tight mb-6">
                A Century of Family<br />& Craftsmanship
              </h2>
              <p className="text-gray-600 text-base leading-relaxed mb-4">
                Fontaine Electric was founded in the 1920s in Winnipeg, Manitoba — when the city
                was still being wired for the first time. What started as a small electrical shop
                has grown, generation by generation, into one of Manitoba's most trusted integrated
                systems contractors.
              </p>
              <p className="text-gray-600 text-base leading-relaxed">
                As a 4th generation family business, we've never lost the values that built our
                reputation: precision, reliability, and long-term relationships with every client
                we serve. The buildings we protect today were built by the children of families
                we served generations ago.
              </p>
            </div>

            {/* Timeline */}
            <div className="reveal space-y-5">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className="flex gap-4"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-8 h-8 bg-[#0ea5e9]/10 border-2 border-[#0ea5e9] rounded-full flex items-center justify-center flex-shrink-0">
                      <Milestone className="w-3.5 h-3.5 text-[#0ea5e9]" />
                    </div>
                    {i < timeline.length - 1 && <div className="w-px flex-1 bg-gray-200 min-h-4" />}
                  </div>
                  <div className="pb-5">
                    <span className="text-[#0ea5e9] font-bold text-sm">{item.year}</span>
                    <p className="text-gray-600 text-sm leading-relaxed mt-0.5">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Photos */}
          <div className="reveal">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&q=80"
                  alt="Historical electrical work"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#091525] p-3">
                  <span className="text-white text-xs font-semibold">Est. 1920s</span>
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&q=80"
                    alt="Modern commercial installation"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80"
                    alt="Team working on security system"
                    fill
                    className="object-cover"
                    sizes="25vw"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#091525] p-3">
                    <span className="text-white text-xs font-semibold">Today</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
