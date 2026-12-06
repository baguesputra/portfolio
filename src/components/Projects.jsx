import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  Maximize2,
  ChevronDown,
  ChevronUp,
  FolderGit2,
} from 'lucide-react'
import { flagshipProjects, archiveProjects } from '../data/portfolio.js'
import { useSpotlight } from '../hooks/useEffects.js'
import SplitWords from './SplitWords.jsx'
import SectionStage from './SectionStage.jsx'
import ProjectPreview from './ProjectPreview.jsx'
import SocialIcon from './SocialIcon.jsx'

const flagshipCategories = ['All', 'Fullstack', 'Backend']
const archiveCategories = ['All', 'Fullstack', 'Backend', 'Frontend']

const stageVariants = {
  enter: (dir) => ({
    opacity: 0,
    y: dir * 18,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
  exit: (dir) => ({
    opacity: 0,
    y: -dir * 14,
    scale: 0.985,
  }),
}

function ArchiveCard({ project, index }) {
  const spotlightRef = useSpotlight()

  return (
    <motion.article
      ref={spotlightRef}
      className="archive-card spotlight-surface"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.025 }}
    >
      <div className="archive-card-head">
        <span className="archive-cat">{project.category}</span>
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="archive-repo-link"
          aria-label={`Open ${project.title} on GitHub`}
        >
          <SocialIcon name="github" size={16} />
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
      <h4>
        <a href={project.repo} target="_blank" rel="noreferrer">
          {project.title}
        </a>
      </h4>
      <p>{project.description}</p>
      <div className="archive-tech">
        {project.tech.map((t) => (
          <span key={t} className="tech-pill">
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

export default function Projects({ onSelectProject }) {
  const [flagshipFilter, setFlagshipFilter] = useState('All')
  const [activeId, setActiveId] = useState(flagshipProjects[0]?.id || '')
  const [showArchive, setShowArchive] = useState(false)
  const [archiveFilter, setArchiveFilter] = useState('All')
  const directionRef = useRef(1)
  const stageCardRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const stageTiltX = useMotionValue(0)
  const stageTiltY = useMotionValue(0)
  const smoothTiltX = useSpring(stageTiltX, { stiffness: 240, damping: 24 })
  const smoothTiltY = useSpring(stageTiltY, { stiffness: 240, damping: 24 })

  const visibleFlagships =
    flagshipFilter === 'All'
      ? flagshipProjects
      : flagshipProjects.filter((p) => p.category === flagshipFilter)

  useEffect(() => {
    if (!visibleFlagships.some((p) => p.id === activeId) && visibleFlagships[0]) {
      setActiveId(visibleFlagships[0].id)
    }
  }, [activeId, visibleFlagships])

  const selectProjectById = (nextId) => {
    if (nextId === activeId) return
    const prevIdx = visibleFlagships.findIndex((p) => p.id === activeId)
    const nextIdx = visibleFlagships.findIndex((p) => p.id === nextId)
    directionRef.current = nextIdx >= prevIdx ? 1 : -1
    setActiveId(nextId)
  }

  const activeIndex = Math.max(
    visibleFlagships.findIndex((p) => p.id === activeId),
    0,
  )
  const activeProject = visibleFlagships[activeIndex] || visibleFlagships[0] || flagshipProjects[0]

  const stepProject = (delta) => {
    if (visibleFlagships.length <= 1) return
    directionRef.current = delta >= 0 ? 1 : -1
    const nextIdx = (activeIndex + delta + visibleFlagships.length) % visibleFlagships.length
    setActiveId(visibleFlagships[nextIdx].id)
  }

  const visibleArchive =
    archiveFilter === 'All'
      ? archiveProjects
      : archiveProjects.filter((p) => p.category === archiveFilter)

  const countFor = (cat) =>
    cat === 'All'
      ? flagshipProjects.length
      : flagshipProjects.filter((p) => p.category === cat).length

  const handleRowHover = (id) => {
    if (typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      selectProjectById(id)
    }
  }

  const handleStageMove = (e) => {
    if (prefersReduced || !stageCardRef.current) return
    if (window.matchMedia('(hover: none)').matches) return
    const rect = stageCardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    stageTiltX.set(-py * 3)
    stageTiltY.set(px * 3)
  }

  const handleStageLeave = () => {
    stageTiltX.set(0)
    stageTiltY.set(0)
  }

  return (
    <SectionStage id="projects" className="section projects-section" variant="horizon">
      <div className="container">
        <div className="projects-header-row">
          <div className="section-head">
            <span className="section-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>Flagship Systems</span>
            </span>
            <SplitWords as="h2" className="section-title">
              Selected platforms &amp; backend engines
            </SplitWords>
            <p className="section-sub">
              Select any system to preview its interface and architecture.
            </p>
          </div>

          <div className="projects-controls-bar">
            <div className="filter-pills" role="tablist" aria-label="Filter flagship projects">
              {flagshipCategories.map((cat) => {
                const active = flagshipFilter === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`filter-pill ${active ? 'active' : ''}`}
                    onClick={() => setFlagshipFilter(cat)}
                  >
                    {active && (
                      <motion.span
                        layoutId="flagship-filter-pill"
                        className="filter-pill-bg"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="filter-pill-label">
                      {cat} <em>{countFor(cat)}</em>
                    </span>
                  </button>
                )
              })}
            </div>

            {visibleFlagships.length > 1 && (
              <div className="stage-stepper-controls">
                <button
                  type="button"
                  className="stage-step-btn"
                  onClick={() => stepProject(-1)}
                  aria-label="Previous flagship system"
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                </button>
                <div className="stage-dots" role="tablist" aria-label="Choose flagship slide">
                  {visibleFlagships.map((proj) => {
                    const isDotActive = proj.id === activeProject?.id
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        role="tab"
                        aria-selected={isDotActive}
                        className={`stage-dot ${isDotActive ? 'active' : ''}`}
                        onClick={() => selectProjectById(proj.id)}
                        aria-label={`Show ${proj.title}`}
                      />
                    )
                  })}
                </div>
                <button
                  type="button"
                  className="stage-step-btn"
                  onClick={() => stepProject(1)}
                  aria-label="Next flagship system"
                >
                  <ChevronRight size={15} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Quick System Selector */}
        <div className="systems-mobile-tabs" role="tablist" aria-label="Select flagship system">
          {visibleFlagships.map((proj) => {
            const isActive = proj.id === activeProject?.id
            return (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`mobile-system-pill ${isActive ? 'active' : ''}`}
                onClick={() => selectProjectById(proj.id)}
              >
                <span className="mobile-system-dot" aria-hidden="true" />
                <strong>{proj.title}</strong>
              </button>
            )
          })}
        </div>

        {/* 2-Column Split-Stage Showcase */}
        <div className="split-stage-grid">
          <div className="systems-index" role="tablist" aria-label="Flagship systems list">
            {visibleFlagships.map((proj, idx) => {
              const isActive = proj.id === activeProject?.id
              return (
                <motion.button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`system-index-row ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => handleRowHover(proj.id)}
                  onFocus={() => selectProjectById(proj.id)}
                  onClick={() => selectProjectById(proj.id)}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false, amount: 0.16 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 24, delay: idx * 0.04 }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-system-bar"
                      className="system-active-bar"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}

                  <span className="system-row-dot" aria-hidden="true" />

                  <div className="system-row-body">
                    <div className="system-row-title-line">
                      <h3>{proj.title}</h3>
                      <span className="system-row-cat">{proj.category}</span>
                    </div>
                    <p className="system-row-sub">{proj.subtitle}</p>
                    <div className="system-row-tags">
                      {proj.tech.slice(0, 3).map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>

                  <ArrowRight size={16} className="system-row-arrow" aria-hidden="true" />
                </motion.button>
              )
            })}
          </div>

          <div className="systems-stage-col">
            <div className="stage-cobalt-aura" aria-hidden="true" />
            <AnimatePresence mode="wait" custom={directionRef.current}>
              {activeProject && (
                <motion.article
                  ref={stageCardRef}
                  key={activeProject.id}
                  custom={directionRef.current}
                  variants={prefersReduced ? undefined : stageVariants}
                  initial={prefersReduced ? { opacity: 1 } : 'enter'}
                  animate={prefersReduced ? { opacity: 1 } : 'center'}
                  exit={prefersReduced ? { opacity: 0 } : 'exit'}
                  transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                  style={
                    prefersReduced
                      ? undefined
                      : {
                          rotateX: smoothTiltX,
                          rotateY: smoothTiltY,
                          transformPerspective: 1100,
                        }
                  }
                  onMouseMove={handleStageMove}
                  onMouseLeave={handleStageLeave}
                  className="systems-stage-card"
                >
                  <div
                    className="stage-preview-wrap"
                    onClick={() => onSelectProject(activeProject)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        onSelectProject(activeProject)
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${activeProject.title} case study`}
                  >
                    <ProjectPreview project={activeProject} />
                  </div>

                  <div className="stage-readout">
                    <div className="stage-readout-meta">
                      <span className="flagship-badge">{activeProject.badge}</span>
                    </div>

                    <p className="stage-summary">{activeProject.summary}</p>

                    <ul className="flagship-highlights">
                      {activeProject.highlights.slice(0, 2).map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>

                    <div className="flagship-tech">
                      {activeProject.tech.slice(0, 6).map((t) => (
                        <span key={t} className="tech-pill">
                          {t}
                        </span>
                      ))}
                      {activeProject.tech.length > 6 && (
                        <span className="tech-pill">+{activeProject.tech.length - 6}</span>
                      )}
                    </div>

                    <div className="flagship-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onSelectProject(activeProject)}
                      >
                        <Maximize2 size={14} aria-hidden="true" />
                        <span>Inspect Case Study</span>
                      </button>

                      {activeProject.demoUrl && (
                        <a
                          className="btn btn-ghost btn-sm btn-demo-link"
                          href={activeProject.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Globe size={14} aria-hidden="true" />
                          <span>Live Demo</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}

                      <a
                        className="btn btn-ghost btn-sm"
                        href={activeProject.repo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <SocialIcon name="github" size={14} />
                        <span>GitHub Repo</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="archive-toggle-wrap">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setShowArchive((prev) => !prev)}
            aria-expanded={showArchive}
          >
            <FolderGit2 size={16} aria-hidden="true" />
            <span>
              {showArchive
                ? 'Hide Additional Repositories'
                : `Explore ${archiveProjects.length} More Open-Source Repositories`}
            </span>
            {showArchive ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
          </button>
        </div>

        <AnimatePresence>
          {showArchive && (
            <motion.div
              className="archive-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="archive-drawer-head">
                <div>
                  <h3>Additional GitHub Repositories</h3>
                  <p>Microservices, SaaS concepts, CMS platforms, and utility web applications.</p>
                </div>
                <div className="filter-pills" role="tablist" aria-label="Filter archive projects">
                  {archiveCategories.map((cat) => {
                    const active = archiveFilter === cat
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`filter-pill ${active ? 'active' : ''}`}
                        onClick={() => setArchiveFilter(cat)}
                      >
                        {active && (
                          <motion.span
                            layoutId="archive-filter-pill"
                            className="filter-pill-bg"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          />
                        )}
                        <span className="filter-pill-label">{cat}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="archive-grid">
                {visibleArchive.map((proj, idx) => (
                  <ArchiveCard key={proj.id} project={proj} index={idx} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionStage>
  )
}
