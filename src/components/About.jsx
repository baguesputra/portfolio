import { motion } from 'framer-motion'
import {
  Workflow,
  Layers,
  Database,
  Server,
  FileDown,
  Building2,
  Mail,
  Phone,
  ArrowUpRight,
} from 'lucide-react'
import { profile, engineeringPillars } from '../data/portfolio.js'
import { useCounter, useInView, useTilt3D } from '../hooks/useEffects.js'
import SplitWords from './SplitWords.jsx'
import Magnetic from './Magnetic.jsx'
import PortraitFan3D from './PortraitFan3D.jsx'

const iconMap = {
  Workflow,
  Layers,
  Database,
  Server,
}

function MetricCard({ metric, index, start }) {
  const count = useCounter(metric.value, 1300, start)
  return (
    <motion.div
      className="metric-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className="metric-num">
        {count}
        {metric.suffix}
      </span>
      <span className="metric-label">{metric.label}</span>
      <span className="metric-detail">{metric.detail}</span>
    </motion.div>
  )
}

function PillarCard({ pillar, index }) {
  const tiltRef = useTilt3D(7)
  const Icon = iconMap[pillar.icon] || Layers

  return (
    <motion.article
      ref={tiltRef}
      className="bento-card tilt3d-card spotlight-surface"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="bento-icon-wrap">
        <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
      </div>
      <h3>{pillar.title}</h3>
      <p>{pillar.description}</p>
    </motion.article>
  )
}

export default function About() {
  const [metricsRef, metricsInView] = useInView(0.25)

  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-head">
          <span className="section-eyebrow">02 / Identity &amp; Engineering Depth</span>
          <SplitWords as="h2" className="section-title">
            The engineer behind the systems—bridging business logic &amp; infrastructure
          </SplitWords>
        </div>

        <div className="about-spatial-layout">
          <motion.div
            className="about-portrait-col"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <PortraitFan3D />

            <aside className="recruiter-quick-strip">
              <div className="quick-fact">
                <Building2 size={14} aria-hidden="true" />
                <div>
                  <small>Current Role</small>
                  <span>IT Programmer · {profile.currentCompany}</span>
                </div>
              </div>
              <div className="quick-fact">
                <Mail size={14} aria-hidden="true" />
                <div>
                  <small>Direct Email</small>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
              </div>
              <div className="quick-fact">
                <Phone size={14} aria-hidden="true" />
                <div>
                  <small>Phone / WhatsApp</small>
                  <a href={profile.whatsappUrl} target="_blank" rel="noreferrer">
                    {profile.phone}
                  </a>
                </div>
              </div>
            </aside>
          </motion.div>

          <motion.div
            className="about-story-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="about-narrative">
              {profile.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="about-actions">
              <Magnetic
                className="btn btn-primary"
                href={profile.resumeUrl}
                download="Resume-Bagues-Putra-Tawaqqal.pdf"
              >
                <FileDown size={16} />
                <span>Download English Resume</span>
              </Magnetic>
              <Magnetic
                className="btn btn-ghost"
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <span>GitHub Repositories</span>
                <ArrowUpRight size={16} />
              </Magnetic>
            </div>

            <div className="metrics-strip" ref={metricsRef}>
              {profile.metrics.map((metric, idx) => (
                <MetricCard
                  key={metric.label}
                  metric={metric}
                  index={idx}
                  start={metricsInView}
                />
              ))}
            </div>
          </motion.div>
        </div>

        <div className="pillars-grid">
          {engineeringPillars.map((pillar, idx) => (
            <PillarCard key={pillar.title} pillar={pillar} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
