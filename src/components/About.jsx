import { motion } from 'framer-motion'
import {
  Workflow,
  Layers,
  Database,
  Server,
  FileDown,
  MapPin,
  Building2,
  Mail,
  Phone,
  ArrowUpRight,
} from 'lucide-react'
import { profile, engineeringPillars } from '../data/portfolio.js'
import { useCounter, useInView, useSpotlight } from '../hooks/useEffects.js'
import SplitWords from './SplitWords.jsx'
import Magnetic from './Magnetic.jsx'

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
  const spotlightRef = useSpotlight()
  const Icon = iconMap[pillar.icon] || Layers

  return (
    <motion.article
      ref={spotlightRef}
      className="bento-card spotlight-surface"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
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
          <span className="section-eyebrow">01 / Profile &amp; Engineering Value</span>
          <SplitWords as="h2" className="section-title">
            Engineering reliable software from business logic to production infra
          </SplitWords>
        </div>

        <div className="about-layout">
          <motion.div
            className="about-narrative"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {profile.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}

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
          </motion.div>

          <motion.aside
            className="recruiter-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="recruiter-card-head">
              <div className="portrait-frame large">
                <img src={profile.avatar} alt={profile.name} className="portrait-img" />
              </div>
              <div>
                <h3>{profile.name}</h3>
                <p className="recruiter-role">Backend &amp; Full-Stack Developer</p>
                <span className="recruiter-loc">
                  <MapPin size={13} aria-hidden="true" />
                  {profile.location}
                </span>
              </div>
            </div>

            <dl className="recruiter-facts">
              <div>
                <dt>
                  <Building2 size={14} aria-hidden="true" /> Current Role
                </dt>
                <dd>IT Programmer · {profile.currentCompany}</dd>
              </div>
              <div>
                <dt>
                  <Mail size={14} aria-hidden="true" /> Email
                </dt>
                <dd>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </dd>
              </div>
              <div>
                <dt>
                  <Phone size={14} aria-hidden="true" /> Phone / WhatsApp
                </dt>
                <dd>
                  <a href={profile.whatsappUrl} target="_blank" rel="noreferrer">
                    {profile.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </motion.aside>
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

        <div className="pillars-grid">
          {engineeringPillars.map((pillar, idx) => (
            <PillarCard key={pillar.title} pillar={pillar} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
