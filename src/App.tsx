import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { EcosystemSection } from './components/EcosystemSection'
import { JourneySection } from './components/JourneySection'
import { WhyChooseSection } from './components/WhyChooseSection'
import { ImpactSection } from './components/ImpactSection'
import { FutureSection } from './components/FutureSection'
import { InsightsSection } from './components/InsightsSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { BackToTop } from './components/BackToTop'

export function App() {
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined)

  return (
    <div className="min-h-screen bg-white text-[#20243A]">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <EcosystemSection onSelectService={(service) => setSelectedService(service)} />
        <JourneySection />
        <WhyChooseSection />
        <ImpactSection />
        <FutureSection />
        <InsightsSection />
        <ContactSection preselectedService={selectedService} />
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}

export default App