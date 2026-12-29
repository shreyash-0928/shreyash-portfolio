import { useCallback, useState } from 'react'
import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import BackToTop from './components/BackToTop'
import Hero from './sections/Hero'
import Marquee from './sections/Marquee'
import Services from './sections/Services'
import Projects from './sections/Projects'
import WhyChooseMe from './sections/WhyChooseMe'
import Process from './sections/Process'
import TechStack from './sections/TechStack'
import About from './sections/About'
import Testimonials from './sections/Testimonials'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'
import FinalCTA from './sections/FinalCTA'

export default function App() {
  const [preselectedService, setPreselectedService] = useState('')
  const handleSelectService = useCallback((service) => {
    setPreselectedService(service)
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }, [])
  return (
    <>
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services onSelectService={handleSelectService} />
        <Projects />
        <WhyChooseMe />
        <Process />
        <TechStack />
        <About />
        <Testimonials />
        <FAQ />
        <Contact preselectedService={preselectedService} />
        <FinalCTA />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
