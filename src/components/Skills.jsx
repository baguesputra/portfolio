import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Code2,
  ServerCog,
  LayoutGrid,
  Database,
  GitBranch,
  ShieldCheck,
} from 'lucide-react'
import { skillCategories } from '../data/portfolio.js'
import { useSpotlight } from '../hooks/useEffects.js'
import SplitWords from './SplitWords.jsx'
import SectionStage from './SectionStage.jsx'

const skillIcons = {
  Code2,
  ServerCog,
  LayoutGrid,
  Database,
  GitBranch,
  ShieldCheck,
}

const spanClasses = {
  languages: 'bento-span-7',
  backend: 'bento-span-5',
  frontend: 'bento-span-5',
  data: 'bento-span-7',
  devops: 'bento-span-6',
  network: 'bento-span-6',
}

function SkillBentoTile({ category, index, isFocused, isDimmed, onHover }) {
  const spotlightRef = useSpotlight()
  const Icon = skillIcons[category.icon] || Code2
  const spanClass = spanClasses[category.id] || 'bento-span-6'

  return (
    <motion.article
      ref={spotlightRef}
      className={`skill-bento-tile spotlight-surface ${spanClass} ${isFocused ? 'is-focused' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.14 }}
      transition={{ type: 'spring', stiffness: 240, damping: 24, delay: index * 0.04 }}
      onMouseEnter={() => onHover(category.id)}
    >
      <div className="bento-tile-dots" aria-hidden="true" />

      <div className="bento-tile-head">
        <span className="bento-tile-tag">{category.tag}</span>
        <span className="stack-layer-icon">
          <Icon size={16} strokeWidth={1.85} aria-hidden="true" />
        </span>
      </div>

      <h3 className="bento-tile-title">{category.title}</h3>

      <div className="bento-tile-chips">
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
  const [hoveredId, setHoveredId] = useState(null)

  return (
    <SectionStage id="skills" className="section skills-section" variant="open">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>Technical Stack</span>
          </span>
          <SplitWords as="h2" className="section-title">
            Tools &amp; Technologies
          </SplitWords>
        </div>

        <div
          className="skills-bento-matrix"
          onMouseLeave={() => setHoveredId(null)}
        >
          {skillCategories.map((category, idx) => (
            <SkillBentoTile
              key={category.id}
              category={category}
              index={idx}
              isFocused={hoveredId === category.id}
              isDimmed={hoveredId !== null && hoveredId !== category.id}
              onHover={setHoveredId}
            />
          ))}
        </div>
      </div>
    </SectionStage>
  )
}
