import { motion } from 'framer-motion'
import {
  Code2,
  ServerCog,
  LayoutGrid,
  Database,
  GitBranch,
  ShieldCheck,
} from 'lucide-react'
import { skillCategories, marqueeRowOne, marqueeRowTwo } from '../data/portfolio.js'
import { useSpotlight } from '../hooks/useEffects.js'
import SplitWords from './SplitWords.jsx'

const skillIcons = {
  Code2,
  ServerCog,
  LayoutGrid,
  Database,
  GitBranch,
  ShieldCheck,
}

function SkillBentoCard({ category, index }) {
  const spotlightRef = useSpotlight()
  const Icon = skillIcons[category.icon] || Code2

  return (
    <motion.article
      ref={spotlightRef}
      className="skill-bento-card spotlight-surface"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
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
          <span className="section-eyebrow">04 / Technical Arsenal</span>
          <SplitWords as="h2" className="section-title">
            Full-stack toolkit backed by infrastructure mastery
          </SplitWords>
          <p className="section-sub">
            Core languages, frameworks, databases, and networking systems used daily
            across enterprise production environments.
          </p>
        </div>

        <div className="skills-bento-grid">
          {skillCategories.map((cat, idx) => (
            <SkillBentoCard key={cat.title} category={cat} index={idx} />
          ))}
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
