import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import TrustBar from '@/components/TrustBar'
import Services from '@/components/Services'
import WhyUs from '@/components/WhyUs'
import Projects from '@/components/Projects'
import About from '@/components/About'
import Testimonials from '@/components/Testimonials'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <Projects />
      <About />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
