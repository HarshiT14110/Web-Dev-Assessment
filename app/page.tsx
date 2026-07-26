import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import ExpertsSection from '@/components/ExpertsSection'
import WhyUsSection from '@/components/WhyUsSection'
import PartnerSection from '@/components/PartnerSection'
import Statistics from '@/components/Statistics'
import Testimonials from '@/components/Testimonials'
import TeamSlider from '@/components/TeamSlider'
import FaqSection from '@/components/FaqSection'
import CaseStudies from '@/components/CaseStudies'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-[#04040A] text-white selection:bg-purple-600 selection:text-white">
      <Navbar />
      <Hero />
      <Services />
      <ExpertsSection />
      <WhyUsSection />
      <PartnerSection />
      <Statistics />
      <Testimonials />
      <TeamSlider />
      <FaqSection />
      <CaseStudies />
      <Footer />
    </main>
  )
}
