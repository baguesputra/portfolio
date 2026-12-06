import { useEffect, useRef, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import { flagshipProjects } from './data/portfolio.js'
import AmbientBackdrop from './components/AmbientBackdrop.jsx'
import TopStatusBar from './components/TopStatusBar.jsx'
import ChapterRail from './components/ChapterRail.jsx'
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
  const [menuOpen, setMenuOpen] = useState(false)
  const lenisRef = useRef(null)

  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#050811' : '#ffffff')
    }
  }, [theme])

  // Smooth inertia scrolling via Lenis (auto-disabled if reduced-motion)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.05,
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

  // Pause Lenis scroll while modal or mobile curtain menu is open
  useEffect(() => {
    if (!lenisRef.current) return
    if (selectedProject || menuOpen) {
      lenisRef.current.stop()
    } else {
      lenisRef.current.start()
    }
  }, [selectedProject, menuOpen])

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setShowTop(y > 460)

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

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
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
        <AmbientBackdrop theme={theme} activeSection={activeSection} />

        <motion.div className="top-scroll-bar" style={{ scaleX: smoothProgress }} aria-hidden="true" />

        <TopStatusBar
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        />

        <main className="main-content">
          <Hero onScrollTo={scrollToSection} />
          <About />
          <Experience onOpenProject={openProjectById} />
          <Projects onSelectProject={setSelectedProject} />
          <Skills />
          <Contact />
        </main>

        <Footer />

        <ChapterRail
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          onScrollTo={scrollToSection}
          showTop={showTop}
          onScrollTop={scrollToTop}
          scrollProgress={smoothProgress}
          onMenuOpenChange={setMenuOpen}
        />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  )
}
