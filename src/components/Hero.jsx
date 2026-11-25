import { useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Copy,
  FileDown,
  MapPin,
  Terminal,
  Layers,
  Activity,
} from 'lucide-react'
import { profile, socials } from '../data/portfolio.js'
import Magnetic from './Magnetic.jsx'
import SplitWords from './SplitWords.jsx'
import SocialIcon from './SocialIcon.jsx'

const telemetryTabs = [
  { id: 'overview', label: 'overview.ts', icon: Terminal },
  { id: 'architecture', label: 'architecture.yml', icon: Layers },
  { id: 'impact', label: 'impact.metrics', icon: Activity },
]

export default function Hero() {
  const [activeTab, setActiveTab] = useState('overview')
  const [copied, setCopied] = useState(false)
  const heroRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const gridY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const glowScale = useTransform(scrollYProgress, [0, 1], [1, 1.18])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <section className="section hero" id="home" ref={heroRef}>
      <div className="hero-backdrop" aria-hidden="true">
        <motion.div
          className="hero-grid-bg"
          style={prefersReduced ? undefined : { y: gridY }}
        />
        <motion.div
          className="hero-ambient-orb orb-primary"
          style={prefersReduced ? undefined : { scale: glowScale }}
        />
        <div className="hero-ambient-orb orb-secondary" />
      </div>

      <motion.div
        className="container hero-grid-layout"
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
      >
        <div className="hero-left">
          <motion.div
            className="hero-badges"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="status-pill">
              <span className="pulse-dot" />
              {profile.status}
            </span>
            <span className="meta-pill">
              <MapPin size={13} strokeWidth={2} aria-hidden="true" />
              {profile.location} · {profile.timezone}
            </span>
          </motion.div>

          <SplitWords as="h1" className="hero-title">
            {profile.name}
          </SplitWords>

          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="gradient-text">{profile.role}</span>
          </motion.p>

          <motion.p
            className="hero-bio"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
          >
            {profile.heroBio}
          </motion.p>

          <motion.div
            className="hero-cta-group"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          >
            <Magnetic className="btn btn-primary" href="#projects">
              <span>Explore Flagship Systems</span>
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </Magnetic>

            <Magnetic
              className="btn btn-ghost"
              href={profile.resumeUrl}
              download="Resume-Bagues-Putra-Tawaqqal.pdf"
            >
              <FileDown size={16} strokeWidth={1.85} aria-hidden="true" />
              <span>Download Resume</span>
            </Magnetic>

            <Magnetic
              as="button"
              type="button"
              className="btn btn-subtle"
              onClick={copyEmail}
              aria-label="Copy recruiter email address"
            >
              {copied ? (
                <>
                  <Check size={15} strokeWidth={2.2} className="text-emerald" />
                  <span>Email Copied</span>
                </>
              ) : (
                <>
                  <Copy size={15} strokeWidth={1.85} />
                  <span>Copy Email</span>
                </>
              )}
            </Magnetic>
          </motion.div>

          <motion.div
            className="hero-social-row"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.44 }}
          >
            {socials.slice(0, 2).map((s) => (
              <a
                key={s.label}
                className="hero-social-pill"
                href={s.url}
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon name={s.icon} size={15} />
                <span>{s.label}</span>
              </a>
            ))}
            <span className="hero-social-note">{profile.workMode}</span>
          </motion.div>
        </div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="telemetry-window">
            <div className="telemetry-header">
              <div className="window-dots" aria-hidden="true">
                <span className="dot red" />
                <span className="dot amber" />
                <span className="dot green" />
              </div>

              <div className="telemetry-tabs" role="tablist" aria-label="Developer profile views">
                {telemetryTabs.map((tab) => {
                  const Icon = tab.icon
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`telemetry-tab ${isActive ? 'active' : ''}`}
                      onClick={() => setActiveTab(tab.id)}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-tab-bg"
                          className="telemetry-tab-bg"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <Icon size={13} strokeWidth={1.85} aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="telemetry-profile-strip">
              <div className="portrait-frame">
                <img src={profile.avatar} alt={profile.name} className="portrait-img" />
              </div>
              <div className="telemetry-identity">
                <strong>{profile.name}</strong>
                <span>IT Programmer @ {profile.currentCompany}</span>
              </div>
              <span className="telemetry-live-badge">4+ YRS EXP</span>
            </div>

            <div className="telemetry-body">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="code-block"
                  >
                    <p><span className="c-kw">const</span> <span className="c-fn">engineer</span> = {'{'}</p>
                    <p className="c-ind"><span className="c-prop">focus</span>: [<span className="c-str">&apos;Backend&apos;</span>, <span className="c-str">&apos;Full-Stack&apos;</span>, <span className="c-str">&apos;Infra&apos;</span>],</p>
                    <p className="c-ind"><span className="c-prop">languages</span>: [<span className="c-str">&apos;PHP&apos;</span>, <span className="c-str">&apos;TypeScript&apos;</span>, <span className="c-str">&apos;Python&apos;</span>, <span className="c-str">&apos;Go&apos;</span>],</p>
                    <p className="c-ind"><span className="c-prop">frameworks</span>: [<span className="c-str">&apos;Laravel 13&apos;</span>, <span className="c-str">&apos;React&apos;</span>, <span className="c-str">&apos;Next.js&apos;</span>, <span className="c-str">&apos;Django&apos;</span>],</p>
                    <p className="c-ind"><span className="c-prop">databases</span>: [<span className="c-str">&apos;PostgreSQL&apos;</span>, <span className="c-str">&apos;MySQL&apos;</span>, <span className="c-str">&apos;Redis&apos;</span>],</p>
                    <p className="c-ind"><span className="c-prop">infra</span>: [<span className="c-str">&apos;Linux&apos;</span>, <span className="c-str">&apos;Docker&apos;</span>, <span className="c-str">&apos;GitLab&apos;</span>, <span className="c-str">&apos;MikroTik&apos;</span>],</p>
                    <p className="c-ind"><span className="c-prop">openToHire</span>: <span className="c-bool">true</span></p>
                    <p>{'};'}</p>
                  </motion.div>
                )}

                {activeTab === 'architecture' && (
                  <motion.div
                    key="architecture"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="arch-stack-list"
                  >
                    <div className="arch-row">
                      <span className="arch-layer">API &amp; Domain</span>
                      <span className="arch-val">Laravel 13 · Node/Express · Django · FastAPI</span>
                    </div>
                    <div className="arch-row">
                      <span className="arch-layer">Modern Frontend</span>
                      <span className="arch-val">React 19 · Next.js · Inertia.js · Tailwind</span>
                    </div>
                    <div className="arch-row">
                      <span className="arch-layer">Data &amp; Async</span>
                      <span className="arch-val">PostgreSQL · MySQL · Redis · Celery 5</span>
                    </div>
                    <div className="arch-row">
                      <span className="arch-layer">Auth &amp; Security</span>
                      <span className="arch-val">JWT · OAuth2 · SAML SSO · Spatie RBAC</span>
                    </div>
                    <div className="arch-row">
                      <span className="arch-layer">Ops &amp; Network</span>
                      <span className="arch-val">Docker · GitLab CI · Linux · Cisco/MikroTik</span>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'impact' && (
                  <motion.div
                    key="impact"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="impact-grid"
                  >
                    <div className="impact-tile">
                      <strong>4+ Years</strong>
                      <span>Production software &amp; systems ownership</span>
                    </div>
                    <div className="impact-tile">
                      <strong>5 Flagships</strong>
                      <span>Koperasi, Tenancy, HR Payroll, Klinik, Hotel</span>
                    </div>
                    <div className="impact-tile">
                      <strong>Hospital SIMRS</strong>
                      <span>Django + SQL + IP-device integration</span>
                    </div>
                    <div className="impact-tile">
                      <strong>Dev + Infra</strong>
                      <span>GitLab CI, Linux servers &amp; VLAN/VPN networks</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
