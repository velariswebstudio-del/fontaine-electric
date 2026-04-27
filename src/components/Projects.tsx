'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

const projects = [
  {
    title: 'Regional Health Authority',
    category: 'Hospital',
    description: 'Complete fire alarm & access control integration across a 12-storey medical complex.',
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&q=80',
  },
  {
    title: 'K-12 Campus Expansion',
    category: 'School',
    description: 'New-build security, intercom, and electrical systems for a 650-student facility.',
    image: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80',
  },
  {
    title: 'Provincial Office Tower',
    category: 'Government',
    description: 'Turnkey electrical retrofit and integrated CCTV/access control for a 20-floor building.',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
  },
  {
    title: 'Industrial Distribution Hub',
    category: 'Industrial',
    description: '480V power distribution, automation, and intrusion detection for a 200,000 sq ft warehouse.',
    image: 'https://images.unsplash.com/photo-1565793979488-c5e8c0d98a6e?w=800&q=80',
  },
  {
    title: 'Mixed-Use Commercial Centre',
    category: 'Commercial',
    description: 'Multi-tenant fire alarm, communication, and energy management system deployment.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
  },
  {
    title: 'Long-Term Care Facility',
    category: 'Healthcare',
    description: 'Nurse call, nurse station intercom, and life safety systems for 200-bed LTC home.',
    image: 'https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=800&q=80',
  },
]

const categoryColors: Record<string, string> = {
  Hospital: 'bg-red-500/20 text-red-300',
  School: 'bg-green-500/20 text-green-300',
  Government: 'bg-blue-500/20 text-blue-300',
  Industrial: 'bg-yellow-500/20 text-yellow-300',
  Commercial: 'bg-purple-500/20 text-purple-300',
  Healthcare: 'bg-pink-500/20 text-pink-300',
}

export default function Projects() {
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
    <section id="projects" ref={ref} className="bg-gray-50 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-16">
          <p className="text-[#0ea5e9] text-sm font-bold tracking-widest uppercase mb-3">Our Work</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#091525] tracking-tight mb-4">
            Projects We're Proud Of
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Decades of work across Manitoba's most important buildings — hospitals, schools,
            government facilities, and commercial properties.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="reveal group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#091525]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-3 left-3">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${categoryColors[project.category]}`}>
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-[#091525] font-bold text-base mb-1.5">{project.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
