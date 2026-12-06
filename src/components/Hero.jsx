import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, FileDown } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import { useCounter, useInView } from '../hooks/useEffects.js'
import Magnetic from './Magnetic.jsx'
import SplitWords from './SplitWords.jsx'
import HeroPortrait from './HeroPortrait.jsx'

function HeroStat({ metric, start }) {
  const count = useCounter(metric.value, 1000, start)
  return (
    <div className="hero-stat-item">
      <span className="hero-stat-value">
        {count}
        {metric.suffix}
      </span>
      <span className="hero-stat-label">{metric.label}</span>
    </div>
  )
}

export default function Hero({ onScrollTo }) {
  const [isDesktop, setIsDesktop] = useState(true)
  const [statsRef, statsInView] = useInView(0.2)
  const heroRef = useRef(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 921px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    restDelta: 0.001,
  })

  const editorialY = useTransform(smoothProgress, [0, 1], [0, -24])
  const portraitY = useTransform(smoothProgress, [0, 1], [0, -52])
  const portraitScale = useTransform(smoothProgress, [0, 1], [1, 0.93])
  const cueOpacity = useTransform(smoothProgress, [0, 0.35], [1, 0])

  const enableParallax = isDesktop && !prefersReduced

  return (
    <section ref={heroRef} className="hero-section" id="home">
      <div className="container hero-grid">
        <motion.div
          className="hero-editorial-col"
          style={enableParallax ? { y: editorialY } : undefined}
        >
          <motion.div
            className="section-eyebrow hero-eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Software Developer · IT Infrastructure</span>
          </motion.div>

          <SplitWords as="h1" className="hero-display-title" delayOffset={0.08}>
            Bagues Putra Tawaqqal
          </SplitWords>

          <motion.p
            className="hero-bio"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {profile.heroLead}
          </motion.p>

          <motion.div
            className="hero-cta-group"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <Magnetic
              as="button"
              type="button"
              className="btn btn-primary"
              onClick={() => onScrollTo?.('projects')}
            >
              <span>Explore Work</span>
              <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
            </Magnetic>

            <Magnetic
              className="btn btn-ghost"
              href={profile.resumeUrl}
              download="Resume-Bagues-Putra-Tawaqqal.pdf"
            >
              <FileDown size={15} strokeWidth={1.85} aria-hidden="true" />
              <span>Download CV</span>
            </Magnetic>
          </motion.div>

          <motion.p
            className="hero-availability-note"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.42, delay: 0.34 }}
          >
            {profile.workMode}
          </motion.p>

          <motion.div
            ref={statsRef}
            className="hero-proof-strip"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            {profile.metrics.map((metric) => (
              <HeroStat key={metric.label} metric={metric} start={statsInView} />
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-portrait-col"
          style={enableParallax ? { y: portraitY, scale: portraitScale } : undefined}
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.12 }}
        >
          <HeroPortrait />
        </motion.div>
      </div>

      <motion.div
        className="container hero-scroll-cue-wrap"
        style={prefersReduced ? undefined : { opacity: cueOpacity }}
      >
        <button
          type="button"
          className="hero-scroll-cue"
          onClick={() => onScrollTo?.('about')}
          aria-label="Scroll down to Identity section"
        >
          <span className="scroll-cue-line" aria-hidden="true">
            <span className="scroll-cue-drop" />
          </span>
          <span>Scroll to explore</span>
          <ArrowDown size={13} aria-hidden="true" />
        </button>
      </motion.div>
    </section>
  )
}
