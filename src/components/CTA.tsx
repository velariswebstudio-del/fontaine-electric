'use client'

import { useEffect, useRef, useState } from 'react'
import { Send, Phone, Mail, MapPin, CheckCircle2 } from 'lucide-react'

export default function CTA() {
  const ref = useRef<HTMLDivElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', message: '' })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.05 }
    )
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" ref={ref} className="bg-[#091525] py-20 lg:py-28 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#0ea5e9]/5 blur-3xl rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center mb-16">
          <p className="text-[#0ea5e9] text-sm font-bold tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Let's Secure Your Next Project
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Tell us about your facility and we'll provide a no-obligation consultation and quote.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="reveal lg:col-span-2 flex flex-col gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
              <h3 className="text-white font-bold text-lg mb-6">Contact Information</h3>
              {[
                { icon: Phone, label: 'Phone', value: '(204) 475-0000', href: 'tel:+12044750000' },
                { icon: Mail, label: 'Email', value: 'info@fontaineelectric.ca', href: 'mailto:info@fontaineelectric.ca' },
                { icon: MapPin, label: 'Location', value: 'Winnipeg, Manitoba, Canada', href: '#' },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  className="flex items-start gap-4 mb-5 last:mb-0 group"
                >
                  <div className="w-10 h-10 bg-[#0ea5e9]/15 border border-[#0ea5e9]/30 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#0ea5e9]/25 transition-colors">
                    <Icon className="w-5 h-5 text-[#0ea5e9]" />
                  </div>
                  <div>
                    <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-0.5">{label}</div>
                    <div className="text-white font-medium text-sm group-hover:text-[#38bdf8] transition-colors">{value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="bg-[#0ea5e9] rounded-2xl p-6">
              <h4 className="text-white font-bold text-base mb-2">Emergency Service?</h4>
              <p className="text-blue-100 text-sm mb-4">For urgent system failures or life safety concerns, call our 24/7 emergency line.</p>
              <a
                href="tel:+12044750000"
                className="inline-flex items-center gap-2 bg-white text-[#0ea5e9] font-bold text-sm px-5 py-2.5 rounded-xl hover:bg-blue-50 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Emergency Line
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="reveal lg:col-span-3">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 lg:p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                  <CheckCircle2 className="w-16 h-16 text-[#0ea5e9] mb-4" />
                  <h3 className="text-white font-bold text-2xl mb-2">Message Received!</h3>
                  <p className="text-gray-400 text-base max-w-xs">
                    Thank you for reaching out. Our team will respond within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: 'name', label: 'Full Name', type: 'text', placeholder: 'John Smith', required: true },
                      { id: 'company', label: 'Company / Organization', type: 'text', placeholder: 'Acme Corp', required: false },
                    ].map((field) => (
                      <div key={field.id}>
                        <label htmlFor={field.id} className="block text-gray-300 text-sm font-medium mb-1.5">
                          {field.label} {field.required && <span className="text-[#0ea5e9]">*</span>}
                        </label>
                        <input
                          id={field.id}
                          type={field.type}
                          required={field.required}
                          placeholder={field.placeholder}
                          value={form[field.id as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#0ea5e9] focus:bg-white/8 transition-all"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: 'email', label: 'Email Address', type: 'email', placeholder: 'john@company.com', required: true },
                      { id: 'phone', label: 'Phone Number', type: 'tel', placeholder: '(204) 000-0000', required: false },
                    ].map((field) => (
                      <div key={field.id}>
                        <label htmlFor={field.id} className="block text-gray-300 text-sm font-medium mb-1.5">
                          {field.label} {field.required && <span className="text-[#0ea5e9]">*</span>}
                        </label>
                        <input
                          id={field.id}
                          type={field.type}
                          required={field.required}
                          placeholder={field.placeholder}
                          value={form[field.id as keyof typeof form]}
                          onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#0ea5e9] focus:bg-white/8 transition-all"
                        />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-gray-300 text-sm font-medium mb-1.5">
                      Project Details <span className="text-[#0ea5e9]">*</span>
                    </label>
                    <textarea
                      id="message"
                      required
                      rows={4}
                      placeholder="Describe your project — type of facility, systems needed, timeline..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 text-white placeholder-gray-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#0ea5e9] focus:bg-white/8 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-[#0ea5e9] hover:bg-[#38bdf8] text-white font-bold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-[#0ea5e9]/25 hover:shadow-[#0ea5e9]/40 hover:-translate-y-0.5"
                  >
                    Get a Free Consultation
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
