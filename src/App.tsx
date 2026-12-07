import { useCallback, useState } from 'react'
import IntroLoader from '@/components/hero/IntroLoader'
import Navbar from '@/components/navigation/Navbar'
import Hero from '@/components/hero/Hero'
import About from '@/components/about/About'
import Skills from '@/components/skills/Skills'
import Projects from '@/components/projects/Projects'
import Experience from '@/components/experience/Experience'
import Contact from '@/components/contact/Contact'
import Footer from '@/components/common/Footer'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'
import { useLenis } from '@/hooks/useLenis'

export default function App() {
  const reducedMotion = usePrefersReducedMotion()
  const [introComplete, setIntroComplete] = useState(false)
  const handleIntroComplete = useCallback(() => setIntroComplete(true), [])
  useLenis(reducedMotion)

  return (
    <div className="relative min-h-screen overflow-x-clip bg-obsidian font-sans text-ivory selection:bg-crimson selection:text-ivory">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <IntroLoader reducedMotion={reducedMotion} onComplete={handleIntroComplete} />
      <Navbar />
      <main id="main">
        <Hero introComplete={introComplete} reducedMotion={reducedMotion} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
