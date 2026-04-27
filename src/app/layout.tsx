import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Fontaine Electric | Commercial Electrician & Security Systems Winnipeg',
  description:
    'Over 100 years of trusted electrical contracting and integrated life safety systems. Fire alarms, CCTV, access control, automation for commercial and institutional clients across Manitoba.',
  keywords:
    'commercial electrician Winnipeg, fire alarm systems Manitoba, security system installation Winnipeg, electrical contractor Manitoba, CCTV installation Winnipeg',
  openGraph: {
    title: 'Fontaine Electric | 100+ Years of Trusted Electrical & Security Systems',
    description:
      'Serving Manitoba\'s commercial, industrial, and institutional sectors. 4th generation family business.',
    type: 'website',
    locale: 'en_CA',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
