import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  Copy,
  Check,
  ArrowUpRight,
  FileDown,
  Send,
  AlertCircle,
} from 'lucide-react'
import { profile, socials } from '../data/portfolio.js'
import { useSpotlight } from '../hooks/useEffects.js'
import Magnetic from './Magnetic.jsx'
import SplitWords from './SplitWords.jsx'
import SectionStage from './SectionStage.jsx'
import SocialIcon from './SocialIcon.jsx'

const quickSubjects = [
  'Software Developer Role',
  'IT Infrastructure Role',
  'Project Inquiry',
]

const fieldTargets = {
  name: { id: 'contact-name', label: 'Your Name' },
  email: { id: 'contact-email', label: 'Work Email' },
  message: { id: 'contact-message', label: 'Message' },
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)
  const [subject, setSubject] = useState(quickSubjects[0])
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submittedAttempt, setSubmittedAttempt] = useState(false)
  const formPanelRef = useSpotlight()
  const errorSummaryRef = useRef(null)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const validateField = (name, value) => {
    if (name === 'name') return value.trim().length < 2 ? 'Please enter your name (min 2 characters).' : ''
    if (name === 'email') return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? 'Please enter a valid email address.' : ''
    if (name === 'message') return value.trim().length < 15 ? 'Message should be at least 15 characters.' : ''
    return ''
  }

  const handleBlur = (e) => {
    const { name, value } = e.target
    setTouched((prev) => ({ ...prev, [name]: true }))
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.target)
    const vals = {
      name: String(data.get('name') || ''),
      email: String(data.get('email') || ''),
      message: String(data.get('message') || ''),
    }

    const nextErrors = {}
    Object.entries(vals).forEach(([k, v]) => {
      const err = validateField(k, v)
      if (err) nextErrors[k] = err
    })

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      setTouched({ name: true, email: true, message: true })
      setSubmittedAttempt(true)
      setTimeout(() => errorSummaryRef.current?.focus(), 20)
      return
    }

    setSubmittedAttempt(false)
    const mailSubject = `[Portfolio] ${subject} (${vals.name})`
    const mailBody = `${vals.message}\n\nSender: ${vals.name} (${vals.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  const activeErrorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg))

  return (
    <SectionStage id="contact" className="section contact-section" variant="finale">
      <div className="container">
        <div className="contact-monumental-head">
          <div className="contact-monumental-copy">
            <span className="section-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              <span>Direct Contact</span>
            </span>
            <SplitWords as="h2" className="contact-hero-title">
              Let&apos;s work together
            </SplitWords>
            <p className="contact-lead">
              Open to Software Developer and IT Infrastructure roles. Reach out directly below.
            </p>
          </div>

          <Magnetic
            as="button"
            type="button"
            className="contact-giant-email"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
          >
            <span className="giant-email-icon">
              {copied ? <Check size={17} className="text-emerald" aria-hidden="true" /> : <Mail size={17} aria-hidden="true" />}
            </span>
            <span className="giant-email-address">{profile.email}</span>
            <span className="giant-email-badge">
              {copied ? 'Copied' : (
                <>
                  <Copy size={12} aria-hidden="true" />
                  <span>Copy</span>
                </>
              )}
            </span>
          </Magnetic>
        </div>

        <div className="contact-closer-grid">
          <motion.div
            className="contact-channels-col"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.14 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          >
            <div className="contact-channels">
              <a
                className="channel-card interactive"
                href={profile.whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <div className="channel-icon">
                  <Phone size={18} strokeWidth={1.85} aria-hidden="true" />
                </div>
                <div className="channel-text">
                  <small>Phone / WhatsApp</small>
                  <strong>{profile.phone}</strong>
                </div>
                <ArrowUpRight size={16} className="channel-arrow" aria-hidden="true" />
              </a>

              <a
                className="channel-card interactive"
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <div className="channel-icon">
                  <SocialIcon name="linkedin" size={17} />
                </div>
                <div className="channel-text">
                  <small>LinkedIn</small>
                  <strong>linkedin.com/in/baguesputra</strong>
                </div>
                <ArrowUpRight size={16} className="channel-arrow" aria-hidden="true" />
              </a>

              <a
                className="channel-card interactive"
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <div className="channel-icon">
                  <SocialIcon name="github" size={17} />
                </div>
                <div className="channel-text">
                  <small>GitHub</small>
                  <strong>github.com/baguesputra</strong>
                </div>
                <ArrowUpRight size={16} className="channel-arrow" aria-hidden="true" />
              </a>

              <a
                className="channel-card interactive"
                href={profile.resumeUrl}
                download="Resume-Bagues-Putra-Tawaqqal.pdf"
              >
                <div className="channel-icon">
                  <FileDown size={18} strokeWidth={1.85} aria-hidden="true" />
                </div>
                <div className="channel-text">
                  <small>Curriculum Vitae</small>
                  <strong>Download Resume (PDF)</strong>
                </div>
                <ArrowUpRight size={16} className="channel-arrow" aria-hidden="true" />
              </a>
            </div>

            <div className="contact-social-pills">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hero-social-pill"
                >
                  <SocialIcon name={s.icon} size={14} />
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            ref={formPanelRef}
            className="contact-form-panel spotlight-surface"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.14 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.06 }}
          >
            <form className="recruiter-form" onSubmit={handleSubmit} noValidate>
              {submittedAttempt && activeErrorEntries.length > 0 && (
                <div
                  ref={errorSummaryRef}
                  tabIndex={-1}
                  role="alert"
                  className="form-error-summary"
                >
                  <div className="error-summary-head">
                    <AlertCircle size={15} aria-hidden="true" />
                    <strong>Please review the following fields:</strong>
                  </div>
                  <ul>
                    {activeErrorEntries.map(([key, msg]) => {
                      const target = fieldTargets[key]
                      return (
                        <li key={key}>
                          <a href={`#${target?.id}`}>
                            {target?.label}: {msg}
                          </a>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}

              <div className="quick-subject-wrap">
                <span className="quick-subject-label">Topic</span>
                <div className="quick-subject-chips">
                  {quickSubjects.map((item) => (
                    <button
                      key={item}
                      type="button"
                      className={`topic-chip ${subject === item ? 'active' : ''}`}
                      onClick={() => setSubject(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-two-col">
                <div className="field-group">
                  <label htmlFor="contact-name">Your Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Recruiter / Hiring Manager"
                    required
                    onBlur={handleBlur}
                    aria-invalid={touched.name && !!errors.name}
                  />
                  {touched.name && errors.name && (
                    <span className="field-error" role="alert">{errors.name}</span>
                  )}
                </div>

                <div className="field-group">
                  <label htmlFor="contact-email">Work Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="name@company.com"
                    required
                    onBlur={handleBlur}
                    aria-invalid={touched.email && !!errors.email}
                  />
                  {touched.email && errors.email && (
                    <span className="field-error" role="alert">{errors.email}</span>
                  )}
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  value={message}
                  placeholder="Share role details, interview availability, or project scope..."
                  required
                  onBlur={handleBlur}
                  onChange={(e) => {
                    setMessage(e.target.value)
                    if (touched.message) {
                      setErrors((prev) => ({
                        ...prev,
                        message: validateField('message', e.target.value),
                      }))
                    }
                  }}
                  aria-invalid={touched.message && !!errors.message}
                />
                <div className="field-meta-row">
                  {touched.message && errors.message ? (
                    <span className="field-error" role="alert">{errors.message}</span>
                  ) : (
                    <span className="field-hint">{message.trim().length} / 15 min chars</span>
                  )}
                </div>
              </div>

              <button type="submit" className="btn btn-primary submit-full" disabled={sent}>
                {sent ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    <span>Opening Email Client...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} aria-hidden="true" />
                    <span>Send Message via Email</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </SectionStage>
  )
}
