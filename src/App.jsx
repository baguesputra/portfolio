import { useEffect, useRef, useState } from 'react'
import { MotionConfig, motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import { ArrowUp } from 'lucide-react'
import { flagshipProjects } from './data/portfolio.js'
import IntroCurtain from './components/IntroCurtain.jsx'
import ThreeScene from './components/ThreeScene.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import ProjectModal from './components/ProjectModal.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

const sectionIds = ['home', 'about', 'experience', 'projects', 'skills', 'contact']

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') || 'dark'
    }
    return 'dark'
  })
  const [activeSection, setActiveSection] = useState('home')
  const [showTop, setShowTop] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const lenisRef = useRef(null)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#07080c' : '#f8f5ef')
    }
  }, [theme])

  // Smooth inertia scrolling via Lenis (auto-disabled if reduced-motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    })
    lenisRef.current = lenis

    let raf
    const loop = (time) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Pause Lenis scroll while modal is open
  useEffect(() => {
    if (!lenisRef.current) return
    if (selectedProject) {
      lenisRef.current.stop()
    } else {
      lenisRef.current.start()
    }
  }, [selectedProject])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setShowTop(y > 520)

      const offset = window.innerHeight * 0.35
      let current = 'home'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) {
          current = id
        }
      }
      setActiveSection(current)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToSection = (id) => {
    const target = document.getElementById(id)
    if (!target) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const openProjectById = (projectId) => {
    const found = flagshipProjects.find((p) => p.id === projectId)
    if (found) {
      setSelectedProject(found)
    } else {
      scrollToSection('projects')
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <IntroCurtain />
        <ThreeScene theme={theme} />
        <CustomCursor />

        <motion.div className="top-scroll-bar" style={{ scaleX }} aria-hidden="true" />

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          onScrollTo={scrollToSection}
        />

        <main className="spatial-main">
          <Hero onScrollTo={scrollToSection} />
          <About />
          <Experience onOpenProject={openProjectById} />
          <Projects onSelectProject={setSelectedProject} />
          <Skills />
          <Contact />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />

        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              className="floating-top-btn"
              onClick={() => {
                if (lenisRef.current) {
                  lenisRef.current.scrollTo(0)
                } else {
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }
              }}
              aria-label="Back to top"
              initial={{ opacity: 0, y: 16, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.9 }}
              transition={{ duration: 0.22 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.94 }}
            >
              <ArrowUp size={18} strokeWidth={2} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
