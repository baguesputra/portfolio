import { useRef } from 'react'
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import { Briefcase, MapPin, ArrowUpRight } from 'lucide-react'
import { experiences } from '../data/portfolio.js'
import { useSpotlight } from '../hooks/useEffects.js'
import SplitWords from './SplitWords.jsx'

function ExperienceItem({ exp, index, onOpenProject }) {
  const spotlightRef = useSpotlight()

  return (
    <motion.div
      className="timeline-entry"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className={`timeline-node ${exp.current ? 'is-current' : ''}`} aria-hidden="true">
        <span className="timeline-node-core" />
      </div>

      <article ref={spotlightRef} className={`exp-card spotlight-surface accent-${exp.accent}`}>
        <header className="exp-card-header">
          <div>
            <div className="exp-meta-top">
              <span className="exp-period">{exp.period}</span>
              {exp.current && <span className="exp-current-badge">Active</span>}
            </div>
            <h3 className="exp-role-title">{exp.role}</h3>
            <p className="exp-company-line">
              <Briefcase size={14} aria-hidden="true" />
              <strong>{exp.company}</strong>
              <span className="exp-dot">·</span>
              <MapPin size={13} aria-hidden="true" />
              <span>{exp.location}</span>
            </p>
          </div>

          {exp.linkedProjects?.length > 0 && (
            <div className="exp-linked-projects">
              {exp.linkedProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  className="exp-project-chip"
                  onClick={() => onOpenProject?.(proj.id)}
                >
                  <span>{proj.label}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </button>
              ))}
            </div>
          )}
        </header>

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
      </article>
    </motion.div>
  )
}

export default function Experience({ onOpenProject }) {
  const timelineRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 65%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  })

  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">02 / Career Journey</span>
          <SplitWords as="h2" className="section-title">
            4+ years shipping production systems &amp; leading IT operations
          </SplitWords>
          <p className="section-sub">
            Synchronized directly from my resume—spanning property tech, hospital SIMRS,
            enterprise modernization, freelance builds, and international internship.
          </p>
        </div>

        <div className="timeline-shell" ref={timelineRef}>
          <div className="timeline-rail" aria-hidden="true">
            <motion.div
              className="timeline-rail-fill"
              style={prefersReduced ? { scaleY: 1 } : { scaleY: smoothProgress }}
            />
          </div>

          <div className="timeline-list">
            {experiences.map((exp, idx) => (
              <ExperienceItem
                key={exp.id}
                exp={exp}
                index={idx}
                onOpenProject={onOpenProject}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
