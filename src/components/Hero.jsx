import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Copy, FileDown, MapPin, Sparkles } from 'lucide-react'
import { profile, socials, marqueeRowOne } from '../data/portfolio.js'
import Magnetic from './Magnetic.jsx'
import SplitWords from './SplitWords.jsx'
import SocialIcon from './SocialIcon.jsx'
import LanyardCard3D from './LanyardCard3D.jsx'

export default function Hero({ onScrollTo }) {
  const [copied, setCopied] = useState(false)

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
    <section className="section hero spatial-hero" id="home">
      <div className="container hero-spatial-grid">
        <div className="hero-editorial-col">
          <motion.div
            className="hero-badges"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="status-pill">
              <span className="pulse-dot" />
              {profile.status}
            </span>
            <span className="meta-pill">
              <MapPin size={13} strokeWidth={2} aria-hidden="true" />
              {profile.location}
            </span>
          </motion.div>

          <motion.div
            className="hero-kicker"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>BACKEND · FULL-STACK · PRODUCTION INFRASTRUCTURE</span>
          </motion.div>

          <SplitWords as="h1" className="hero-display-title" delayOffset={0.18}>
            Bagues Putra
          </SplitWords>

          <motion.div
            className="hero-serif-line"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="serif-italic gold-gradient-text">Tawaqqal</span>
            <span className="hero-role-tag">— Software Developer</span>
          </motion.div>

          <motion.p
            className="hero-bio"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          >
            {profile.heroBio}
          </motion.p>

          <motion.div
            className="hero-cta-group"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
          >
            <Magnetic
              as="button"
              type="button"
              className="btn btn-primary"
              onClick={() => onScrollTo?.('projects')}
            >
              <span>Explore 3D Project Deck</span>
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
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check size={15} strokeWidth={2.2} className="text-emerald" />
                  <span>Copied</span>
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
            transition={{ duration: 0.6, delay: 0.52 }}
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
          className="hero-lanyard-col"
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
        >
          <LanyardCard3D />
        </motion.div>
      </div>

      <div className="hero-kinetic-ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {[...marqueeRowOne, ...marqueeRowOne].map((item, idx) => (
            <span key={`hk-${idx}`} className="ribbon-item">
              <span className="ribbon-dot" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
