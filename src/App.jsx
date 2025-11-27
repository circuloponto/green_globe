import { useEffect, useState, useRef } from 'react'
import Lenis from 'lenis'
import { useScroll, useTransform } from 'framer-motion'
import { HorizontalScroll } from './components/HorizontalScroll'
import { Cursor } from './components/Cursor'
import { Navigation } from './components/Navigation'
import './App.css'

function App() {
  const containerRef = useRef(null)
  const [currentSection, setCurrentSection] = useState(0)
  const totalSections = 8

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: false,
      touchMultiplier: 2,
    })

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  // Track current section
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (value) => {
      const section = Math.floor(value * totalSections)
      setCurrentSection(Math.min(section, totalSections - 1))
    })
    return () => unsubscribe()
  }, [scrollYProgress, totalSections])

  return (
    <>
      <div className="grain" />
      <Cursor />
      <Navigation currentSection={currentSection} totalSections={totalSections} />
      <main ref={containerRef}>
        <HorizontalScroll scrollYProgress={scrollYProgress} />
      </main>
    </>
  )
}

export default App
