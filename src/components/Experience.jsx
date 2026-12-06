import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, ChevronDown, ChevronsUpDown } from 'lucide-react'
import { experiences } from '../data/portfolio.js'
import SplitWords from './SplitWords.jsx'
import SectionStage from './SectionStage.jsx'

function CareerLedgerRow({
  exp,
  index,
  isExpanded,
  isHovered,
  onHover,
  onToggle,
  onOpenProject,
}) {
  const prefersReduced = useReducedMotion()
  const panelId = `career-panel-${exp.id}`

  return (
    <motion.div
      className={`ledger-row ${isExpanded ? 'is-expanded' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ type: 'spring', stiffness: 240, damping: 24, delay: index * 0.04 }}
      onMouseEnter={() => onHover(exp.id)}
    >
      {isHovered && !prefersReduced && (
        <motion.span
          layoutId="career-hover-bg"
          className="ledger-hover-bg"
          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
          aria-hidden="true"
        />
      )}

      <div className="ledger-trigger-wrap">
        <button
          type="button"
          className="ledger-trigger"
          onClick={() => onToggle(exp.id)}
          aria-expanded={isExpanded}
          aria-controls={panelId}
        >
          <div className="ledger-period-col">
            <span className="ledger-period">{exp.period}</span>
            {exp.current && (
              <span className="ledger-active-badge">
                <span className="pulse-dot" />
                Active
              </span>
            )}
          </div>

          <div className="ledger-main-col">
            <div className="ledger-role-line">
              <h3>{exp.role}</h3>
              <span className="ledger-sep" aria-hidden="true">·</span>
              <span className="ledger-company">{exp.company}</span>
            </div>
            <p className="ledger-summary">{exp.summary}</p>
          </div>

          <div className="ledger-right-col">
            <span className="ledger-chevron" aria-hidden="true">
              <ChevronDown size={17} strokeWidth={1.9} />
            </span>
          </div>
        </button>

        {exp.linkedProjects?.length > 0 && (
          <div className="ledger-linked-projects">
            {exp.linkedProjects.map((proj) => (
              <button
                key={proj.id}
                type="button"
                className="exp-project-chip"
                onClick={(e) => {
                  e.stopPropagation()
                  onOpenProject?.(proj.id)
                }}
              >
                <span>{proj.label}</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </button>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={panelId}
            className="ledger-panel"
            initial={prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              className="ledger-panel-inner"
              initial={prefersReduced ? undefined : { y: -6, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.28, delay: 0.04 }}
            >
              <div className="ledger-location-line">
                <span>{exp.location}</span>
              </div>

              <ul className="exp-bullets">
                {exp.points.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>

              <div className="exp-tech-list">
                {exp.tech.map((item) => (
                  <span key={item} className="tech-pill">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Experience({ onOpenProject }) {
  const [expandedIds, setExpandedIds] = useState([])
  const [hoveredId, setHoveredId] = useState(null)
  const ledgerRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ledgerRef,
    offset: ['start 78%', 'end 68%'],
  })

  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  })

  const allExpanded = expandedIds.length === experiences.length

  const toggleRow = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const toggleAll = () => {
    setExpandedIds(allExpanded ? [] : experiences.map((exp) => exp.id))
  }

  const focusExp =
    experiences.find((e) => e.id === hoveredId) ||
    experiences.find((e) => expandedIds.includes(e.id)) ||
    null

  return (
    <SectionStage id="experience" className="section experience-section" variant="open">
      <div className="container">
        <div className="career-split-grid">
          <div className="career-sticky-anchor">
            <span className="section-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>Career Path</span>
            </span>
            <SplitWords as="h2" className="section-title">
              2019 - Present · Work Experience
            </SplitWords>

            <div className="career-live-readout">
              <AnimatePresence mode="wait">
                <motion.div
                  key={focusExp ? focusExp.id : 'overview'}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="career-readout-inner"
                >
                  <span className="readout-period">
                    {focusExp ? focusExp.period : '2019 - Present · 4+ Years'}
                  </span>
                  <strong>
                    {focusExp ? focusExp.role : '5 Career Chapters'}
                  </strong>
                  <small>
                    {focusExp ? focusExp.company : 'Hover or click any role to inspect scope'}
                  </small>
                </motion.div>
              </AnimatePresence>
            </div>

            <button type="button" className="ledger-expand-all-btn" onClick={toggleAll}>
              <ChevronsUpDown size={14} aria-hidden="true" />
              <span>{allExpanded ? 'Collapse all' : 'Expand all'}</span>
            </button>
          </div>

          <div
            ref={ledgerRef}
            className="career-ledger-wrap"
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="ledger-progress-rail" aria-hidden="true">
              <motion.div
                className="ledger-progress-fill"
                style={prefersReduced ? { scaleY: 1 } : { scaleY: spineScaleY }}
              />
            </div>

            <div className="career-ledger">
              {experiences.map((exp, idx) => (
                <CareerLedgerRow
                  key={exp.id}
                  exp={exp}
                  index={idx}
                  isExpanded={expandedIds.includes(exp.id)}
                  isHovered={hoveredId === exp.id}
                  onHover={setHoveredId}
                  onToggle={toggleRow}
                  onOpenProject={onOpenProject}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionStage>
  )
}
