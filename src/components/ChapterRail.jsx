import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp, ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../data/portfolio.js'

const chapters = [
  { id: 'home', label: 'Overview' },
  { id: 'about', label: 'Identity' },
  { id: 'experience', label: 'Career' },
  { id: 'projects', label: 'Systems' },
  { id: 'skills', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
]

export default function ChapterRail({
  activeSection,
  theme,
  onToggleTheme,
  onScrollTo,
  showTop,
  onScrollTop,
  scrollProgress,
  onMenuOpenChange,
}) {
  const [railHovered, setRailHovered] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const prefersReduced = useReducedMotion()

  const activeIndex = Math.max(
    chapters.findIndex((c) => c.id === activeSection),
    0,
  )
  const activeChapter = chapters[activeIndex] || chapters[0]

  useEffect(() => {
    onMenuOpenChange?.(menuOpen)
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    if (!menuOpen) return undefined

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen, onMenuOpenChange])

  const go = (id) => {
    setMenuOpen(false)
    onScrollTo?.(id)
  }

  return (
    <>
      {/* Desktop Right-Edge Precision Chapter Rail */}
      <aside
        className={`chapter-rail ${railHovered ? 'is-expanded' : ''}`}
        aria-label="Chapter navigation"
        onMouseEnter={() => setRailHovered(true)}
        onMouseLeave={() => setRailHovered(false)}
      >
        <div className="rail-track-wrap">
          <div className="rail-progress-track" aria-hidden="true">
            <motion.div
              className="rail-progress-fill"
              style={prefersReduced ? { scaleY: 1 } : { scaleY: scrollProgress }}
            />
          </div>

          <nav className="rail-chapters" aria-label="Page sections">
            {chapters.map((ch) => {
              const isActive = activeSection === ch.id
              return (
                <button
                  key={ch.id}
                  type="button"
                  className={`rail-chapter-btn ${isActive ? 'active' : ''}`}
                  onClick={() => go(ch.id)}
                  aria-label={`Jump to ${ch.label}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span className="rail-chapter-label">
                    <span>{ch.label}</span>
                  </span>
                  <span className="rail-node-slot">
                    {isActive && (
                      <motion.span
                        layoutId="rail-active-dot"
                        className="rail-node-active"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <span className="rail-node-dot" />
                  </span>
                </button>
              )
            })}
          </nav>
        </div>

        <div className="rail-utils">
          <button
            type="button"
            className="rail-util-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} theme`}
          >
            {theme === 'dark' ? <Sun size={14} strokeWidth={1.9} /> : <Moon size={14} strokeWidth={1.9} />}
          </button>

          <AnimatePresence>
            {showTop && (
              <motion.button
                type="button"
                className="rail-util-btn rail-top-btn"
                onClick={onScrollTop}
                aria-label="Back to top"
                title="Back to top"
                initial={{ opacity: 0, scale: 0.75, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.75, y: 6 }}
                transition={{ duration: 0.2 }}
              >
                <ArrowUp size={14} strokeWidth={2} aria-hidden="true" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </aside>

      {/* Mobile / Tablet Compact Corner Chapter Bar (< 1080px) */}
      <div className="mobile-chapter-bar">
        <AnimatePresence>
          {showTop && (
            <motion.button
              type="button"
              className="mobile-top-pill"
              onClick={onScrollTop}
              aria-label="Back to top"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.18 }}
            >
              <ArrowUp size={15} strokeWidth={2} aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>

        <button
          type="button"
          className="mobile-chapter-trigger"
          onClick={() => setMenuOpen(true)}
          aria-label="Open chapter navigation menu"
          aria-expanded={menuOpen}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={activeChapter.id}
              className="mobile-chapter-readout"
              initial={prefersReduced ? undefined : { y: 6, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={prefersReduced ? undefined : { y: -6, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <span className="eyebrow-dot" aria-hidden="true" />
              <span className="mobile-chapter-name">{activeChapter.label}</span>
            </motion.span>
          </AnimatePresence>
          <Menu size={15} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>

      {/* Fullscreen Editorial Curtain Menu (< 1080px) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="curtain-menu"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: '-6%' }}
            animate={{ opacity: 1, y: '0%' }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: '-4%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="curtain-menu-header">
              <span className="curtain-menu-brand">Navigation</span>
              <button
                type="button"
                className="curtain-close-btn"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <nav className="curtain-menu-links" aria-label="Section list">
              {chapters.map((ch, idx) => {
                const isActive = activeSection === ch.id
                return (
                  <motion.button
                    key={ch.id}
                    type="button"
                    className={`curtain-link ${isActive ? 'active' : ''}`}
                    onClick={() => go(ch.id)}
                    initial={prefersReduced ? undefined : { opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.25 }}
                  >
                    <span className="curtain-link-dot" aria-hidden="true" />
                    <span className="curtain-link-label">{ch.label}</span>
                    <ArrowUpRight size={18} className="curtain-link-arrow" aria-hidden="true" />
                  </motion.button>
                )
              })}
            </nav>

            <div className="curtain-menu-footer">
              <button type="button" className="btn btn-ghost" onClick={onToggleTheme}>
                {theme === 'dark' ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
                <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </button>

              <a
                className="btn btn-primary"
                href={profile.resumeUrl}
                download="Resume-Bagues-Putra-Tawaqqal.pdf"
              >
                <span>Download CV</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
