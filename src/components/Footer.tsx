import { Zap, Phone, Mail, MapPin, Linkedin, Facebook } from 'lucide-react'

const services = [
  'Fire Alarm Systems',
  'Security & Surveillance',
  'Access Control',
  'Communication Systems',
  'Automation Systems',
  'Electrical Contracting',
]

const quickLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Our Projects', href: '#projects' },
  { label: 'Request a Quote', href: '#contact' },
]

export default function Footer() {
  return (
    <footer className="bg-[#050d18] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-5">
              <div className="w-9 h-9 bg-[#0ea5e9] rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-bold text-base tracking-tight">FONTAINE</span>
                <span className="text-[#0ea5e9] text-xs font-semibold tracking-widest uppercase">Electric</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Over 100 years of trusted electrical and integrated life safety systems in Winnipeg, Manitoba.
            </p>
            <div className="flex gap-3">
              {[Linkedin, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#0ea5e9]/20 hover:border-[#0ea5e9]/30 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 tracking-wide">Services</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-gray-400 text-sm hover:text-[#38bdf8] transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 tracking-wide">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-gray-400 text-sm hover:text-[#38bdf8] transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-sm mb-5 tracking-wide">Contact</h4>
            <ul className="space-y-3.5">
              {[
                { icon: Phone, text: '(204) 475-0000', href: 'tel:+12044750000' },
                { icon: Mail, text: 'info@fontaineelectric.ca', href: 'mailto:info@fontaineelectric.ca' },
                { icon: MapPin, text: 'Winnipeg, Manitoba, Canada', href: '#' },
              ].map(({ icon: Icon, text, href }) => (
                <li key={text}>
                  <a href={href} className="flex items-start gap-2.5 text-gray-400 hover:text-[#38bdf8] transition-colors group">
                    <Icon className="w-4 h-4 text-[#0ea5e9] mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{text}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Fontaine Electric Ltd. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Winnipeg, Manitoba · Est. 1920s · 4th Generation Family Business
          </p>
        </div>
      </div>
    </footer>
  )
}
