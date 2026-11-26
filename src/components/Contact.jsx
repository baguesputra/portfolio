import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  Copy,
  Check,
  ArrowUpRight,
  FileDown,
  Send,
} from 'lucide-react'
import { profile, socials } from '../data/portfolio.js'
import { useTilt3D } from '../hooks/useEffects.js'
import SplitWords from './SplitWords.jsx'
import SocialIcon from './SocialIcon.jsx'

const quickSubjects = [
  'Full-Time Engineering Role',
  'Backend / Full-Stack Interview',
  'Technical Architecture Discussion',
]

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [sent, setSent] = useState(false)
  const [subject, setSubject] = useState(quickSubjects[0])
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const cardRef = useTilt3D(3)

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
    if (name === 'name') return value.trim().length < 2 ? 'Please enter your name (min 2 chars).' : ''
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
      return
    }

    const mailSubject = `[Portfolio] ${subject} — ${vals.name}`
    const mailBody = `${vals.message}\n\nSender: ${vals.name} (${vals.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <motion.div
          ref={cardRef}
          className="contact-shell tilt3d-card spotlight-surface"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="contact-info-col">
            <span className="section-eyebrow">06 / Command Deck Contact</span>
            <SplitWords as="h2" className="section-title">
              Let&apos;s build resilient software together
            </SplitWords>
            <p className="contact-lead">
              Open to Backend, Full-Stack, and IT Systems Engineering roles. Reach out directly
              via email, WhatsApp, or LinkedIn—or download my English resume below.
            </p>

            <div className="contact-channels">
              <div className="channel-card">
                <div className="channel-icon">
                  <Mail size={18} strokeWidth={1.85} />
                </div>
                <div className="channel-text">
                  <small>Direct Email</small>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
                <button
                  type="button"
                  className="copy-pill-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                className="channel-card interactive"
                href={profile.whatsappUrl}
                target="_blank"
                rel="noreferrer"
              >
                <div className="channel-icon">
                  <Phone size={18} strokeWidth={1.85} />
                </div>
                <div className="channel-text">
                  <small>Phone / WhatsApp</small>
                  <strong>{profile.phone}</strong>
                </div>
                <ArrowUpRight size={16} className="channel-arrow" />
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
                <ArrowUpRight size={16} className="channel-arrow" />
              </a>

              <a
                className="channel-card interactive"
                href={profile.resumeUrl}
                download="Resume-Bagues-Putra-Tawaqqal.pdf"
              >
                <div className="channel-icon">
                  <FileDown size={18} strokeWidth={1.85} />
                </div>
                <div className="channel-text">
                  <small>Curriculum Vitae</small>
                  <strong>Download English Resume (PDF)</strong>
                </div>
                <ArrowUpRight size={16} className="channel-arrow" />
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
          </div>

          <div className="contact-form-col">
            <form className="recruiter-form" onSubmit={handleSubmit} noValidate>
              <div className="quick-subject-wrap">
                <span className="quick-subject-label">Quick Topic</span>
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
                  placeholder="Share role details, interview availability, or technical scope..."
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
                    <Check size={16} />
                    <span>Opening Email Client...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message via Email</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
