import { useEffect } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import StatsBand from './components/StatsBand'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CustomCursor from './components/CustomCursor'
import ScrollProgress from './components/ScrollProgress'
import './App.css'

function App() {
  useEffect(() => {
    // Enable custom cursor (only on non-touch devices)
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches
    if (hasFinePointer) {
      document.body.classList.add('cursor-active')
    }
  }, [])

  return (
    <main>
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <HeroSection />
      <StatsBand />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </main>
  )
}

export default App

