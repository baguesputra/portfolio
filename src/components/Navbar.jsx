import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileDown, Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import Magnetic from './Magnetic.jsx'

const navLinks = [
  { id: 'home', num: '01', label: 'Overview' },
  { id: 'about', num: '02', label: 'Identity' },
  { id: 'experience', num: '03', label: 'Experience' },
  { id: 'projects', num: '04', label: 'Systems' },
  { id: 'skills', num: '05', label: 'Arsenal' },
  { id: 'contact', num: '06', label: 'Contact' },
]

export default function Navbar({ activeSection, theme, onToggleTheme, onScrollTo }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id) => {
    setOpen(false)
    if (onScrollTo) {
      onScrollTo(id)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header className={`navbar-wrap ${scrolled ? 'is-scrolled' : ''}`}>
        <motion.div
          className="navbar-pill spatial-dock"
          initial={{ y: -26, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <button
            type="button"
            className="brand"
            onClick={() => go('home')}
            aria-label="Scroll to top"
          >
            <span className="brand-monogram">BP</span>
            <span className="brand-text">
              bagues<em>putra</em>
            </span>
          </button>

          <nav className="nav-links" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <button
                  key={link.id}
                  type="button"
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => go(link.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="nav-link-num">{link.num}</span>
                  <span className="nav-link-label">{link.label}</span>
                </button>
              )
            })}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} atmosphere`}
              title={`Switch to ${theme === 'dark' ? 'Warm Ivory' : 'Warm Obsidian'} mode`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="icon-center"
                  >
                    <Sun size={16} strokeWidth={1.75} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                    transition={{ duration: 0.2 }}
                    className="icon-center"
                  >
                    <Moon size={16} strokeWidth={1.75} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <Magnetic
              className="nav-resume-btn"
              href={profile.resumeUrl}
              download="Resume-Bagues-Putra-Tawaqqal.pdf"
            >
              <FileDown size={15} strokeWidth={1.85} aria-hidden="true" />
              <span>Resume</span>
            </Magnetic>

            <button
              type="button"
              className="mobile-menu-trigger"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </motion.div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mobile-drawer-inner">
              {navLinks.map((link, idx) => (
                <motion.button
                  key={link.id}
                  type="button"
                  className={`mobile-drawer-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={() => go(link.id)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.3 }}
                >
                  <span className="mobile-link-index">{link.num}</span>
                  <span>{link.label}</span>
                </motion.button>
              ))}

              <div className="mobile-drawer-footer">
                <a
                  className="btn btn-primary"
                  href={profile.resumeUrl}
                  download="Resume-Bagues-Putra-Tawaqqal.pdf"
                >
                  <FileDown size={16} />
                  Download Resume PDF
                </a>
                <a
                  className="btn btn-ghost"
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub Profile
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
