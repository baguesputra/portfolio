import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { Workflow, Layers, Database, Server, ShieldCheck } from 'lucide-react'
import { profile, engineeringPillars } from '../data/portfolio.js'
import { useSpotlight } from '../hooks/useEffects.js'
import SectionStage from './SectionStage.jsx'

const iconMap = {
  Workflow,
  Layers,
  Database,
  Server,
  ShieldCheck,
}

const spectrumTabs = [
  { id: 'all', label: 'All' },
  { id: 'dev', label: 'Software' },
  { id: 'infra', label: 'Infrastructure' },
]

function ScrubWord({ word, progress, range }) {
  const opacity = useTransform(progress, range, [0.22, 1])
  return (
    <motion.span className="scrub-word" style={{ opacity }}>
      {word}{' '}
    </motion.span>
  )
}

function ScrollScrubThesis({ text }) {
  const thesisRef = useRef(null)
  const prefersReduced = useReducedMotion()
  const words = text.split(' ').filter(Boolean)

  const { scrollYProgress } = useScroll({
    target: thesisRef,
    offset: ['start 86%', 'end 44%'],
  })

  if (prefersReduced) {
    return <h2 className="identity-thesis">{text}</h2>
  }

  return (
    <h2 ref={thesisRef} className="identity-thesis scrub-thesis">
      {words.map((word, idx) => {
        const start = idx / words.length
        const end = Math.min(start + 1.35 / words.length, 1)
        return (
          <ScrubWord
            key={`${word}-${idx}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
          />
        )
      })}
    </h2>
  )
}

function IdentityModuleCard({ pillar, index }) {
  const spotlightRef = useSpotlight()
  const Icon = iconMap[pillar.icon] || Layers

  return (
    <motion.article
      ref={spotlightRef}
      layout
      className="identity-bento-card spotlight-surface"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.16 }}
      transition={{ type: 'spring', stiffness: 240, damping: 24, delay: index * 0.05 }}
    >
      <div className="pillar-cell-top">
        <span className="pillar-index">
          {pillar.domain === 'dev' ? 'Software' : 'Infrastructure'}
        </span>
        <span className="identity-card-icon">
          <Icon size={16} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>
      <h3>{pillar.title}</h3>
      <p>{pillar.description}</p>
    </motion.article>
  )
}

export default function About() {
  const [spectrum, setSpectrum] = useState('all')
  const [isDesktop, setIsDesktop] = useState(true)
  const masonryRef = useRef(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 960px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const { scrollYProgress } = useScroll({
    target: masonryRef,
    offset: ['start end', 'end start'],
  })

  const colAY = useTransform(scrollYProgress, [0, 1], [14, -18])
  const colBY = useTransform(scrollYProgress, [0, 1], [34, -34])
  const enableMasonryParallax = isDesktop && !prefersReduced && spectrum === 'all'

  const visiblePillars =
    spectrum === 'all'
      ? engineeringPillars
      : engineeringPillars.filter((item) => item.domain === spectrum)

  const colA = visiblePillars.filter((_, idx) => idx % 2 === 0)
  const colB = visiblePillars.filter((_, idx) => idx % 2 === 1)

  return (
    <SectionStage id="about" className="section about-section" variant="sheet">
      <div className="container">
        <div className="identity-split-grid">
          <div className="identity-sticky-col">
            <span className="section-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>Identity</span>
            </span>

            <ScrollScrubThesis text={profile.identityThesis} />

            <div className="filter-pills" role="tablist" aria-label="Filter discipline scope">
              {spectrumTabs.map((tab) => {
                const active = spectrum === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`filter-pill ${active ? 'active' : ''}`}
                    onClick={() => setSpectrum(tab.id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="spectrum-tab-pill"
                        className="filter-pill-bg"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="filter-pill-label">{tab.label}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div ref={masonryRef} className="identity-masonry-col">
            <div className="identity-masonry-grid">
              <motion.div
                className="identity-masonry-lane"
                style={enableMasonryParallax ? { y: colAY } : undefined}
              >
                {colA.map((pillar, idx) => (
                  <IdentityModuleCard key={pillar.title} pillar={pillar} index={idx * 2} />
                ))}
              </motion.div>

              <motion.div
                className={`identity-masonry-lane ${spectrum === 'all' ? 'identity-masonry-col-b' : ''}`}
                style={enableMasonryParallax ? { y: colBY } : undefined}
              >
                {colB.map((pillar, idx) => (
                  <IdentityModuleCard key={pillar.title} pillar={pillar} index={idx * 2 + 1} />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </SectionStage>
  )
}
