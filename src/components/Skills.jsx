import { motion } from 'framer-motion'
import {
  Code2,
  ServerCog,
  LayoutGrid,
  Database,
  GitBranch,
  ShieldCheck,
  Move,
} from 'lucide-react'
import { skillCategories, marqueeRowOne, marqueeRowTwo } from '../data/portfolio.js'
import { useTilt3D } from '../hooks/useEffects.js'
import SplitWords from './SplitWords.jsx'
import TechSphere3D from './TechSphere3D.jsx'

const skillIcons = {
  Code2,
  ServerCog,
  LayoutGrid,
  Database,
  GitBranch,
  ShieldCheck,
}

function SkillBentoCard({ category, index }) {
  const tiltRef = useTilt3D(6)
  const Icon = skillIcons[category.icon] || Code2

  return (
    <motion.article
      ref={tiltRef}
      className="skill-bento-card tilt3d-card spotlight-surface"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="skill-card-head">
        <span className="bento-icon-wrap">
          <Icon size={18} strokeWidth={1.85} aria-hidden="true" />
        </span>
        <h3>{category.title}</h3>
      </div>

      <div className="skill-pills-wrap">
        {category.items.map((item) => (
          <span key={item} className="skill-chip">
            {item}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

export default function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">05 / 3D Tech Constellation</span>
          <SplitWords as="h2" className="section-title">
            Full-stack toolkit backed by infrastructure mastery
          </SplitWords>
          <p className="section-sub">
            Interactive 3D skill sphere and structured competency matrix synced from my resume—covering
            languages, frameworks, databases, CI/CD, and network infrastructure.
          </p>
        </div>

        <div className="skills-spatial-split">
          <motion.div
            className="skills-sphere-panel"
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <TechSphere3D />
            <div className="sphere-hint">
              <Move size={13} aria-hidden="true" />
              <span>Move pointer across the globe to steer 3D rotation</span>
            </div>
          </motion.div>

          <div className="skills-bento-grid">
            {skillCategories.map((cat, idx) => (
              <SkillBentoCard key={cat.title} category={cat} index={idx} />
            ))}
          </div>
        </div>
      </div>

      <div className="dual-marquee-wrap" aria-hidden="true">
        <div className="marquee-track track-left">
          {[...marqueeRowOne, ...marqueeRowOne].map((item, idx) => (
            <span className="marquee-token" key={`r1-${idx}`}>
              <span className="marquee-sep" />
              {item}
            </span>
          ))}
        </div>

        <div className="marquee-track track-right">
          {[...marqueeRowTwo, ...marqueeRowTwo].map((item, idx) => (
            <span className="marquee-token" key={`r2-${idx}`}>
              <span className="marquee-sep" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
