import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, Lock } from 'lucide-react'

function ScreenshotGallery({ project, expanded }) {
  const [index, setIndex] = useState(0)
  const images = project.images || []
  const safeIndex = index < images.length ? index : 0
  const current = images[safeIndex] || images[0]
  const hasMultiple = images.length > 1
  const host = project.previewHost || `${project.id}.app`

  const prev = (e) => {
    e.stopPropagation()
    setIndex((i) => (i - 1 + images.length) % images.length)
  }

  const next = (e) => {
    e.stopPropagation()
    setIndex((i) => (i + 1) % images.length)
  }

  return (
    <div className={`preview-shell ${expanded ? 'is-expanded' : ''}`}>
      <div className="preview-chrome">
        <div className="window-dots" aria-hidden="true">
          <span className="dot red" />
          <span className="dot amber" />
          <span className="dot green" />
        </div>

        <div className="preview-address">
          <Lock size={11} aria-hidden="true" />
          <span>{host} / {current?.label?.toLowerCase().replace(/\s+/g, '-')}</span>
        </div>

        {hasMultiple ? (
          <div className="preview-nav-arrows">
            <button type="button" onClick={prev} aria-label="Previous screenshot">
              <ChevronLeft size={14} />
            </button>
            <span>
              {safeIndex + 1}/{images.length}
            </span>
            <button type="button" onClick={next} aria-label="Next screenshot">
              <ChevronRight size={14} />
            </button>
          </div>
        ) : project.demoUrl ? (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            className="preview-env-tag preview-demo-link"
            onClick={(e) => e.stopPropagation()}
          >
            <span>Live Demo</span>
            <ArrowUpRight size={11} aria-hidden="true" />
          </a>
        ) : (
          <span className="preview-env-tag">Live UI</span>
        )}
      </div>

      {hasMultiple && (
        <div className="preview-subtabs" role="tablist" aria-label={`${project.title} screens`}>
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={safeIndex === i}
              className={`preview-subtab ${safeIndex === i ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                setIndex(i)
              }}
            >
              {safeIndex === i && (
                <motion.span
                  layoutId={`preview-tab-${project.id}-${expanded ? 'modal' : 'card'}`}
                  className="preview-subtab-bg"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              <span>{img.label}</span>
            </button>
          ))}
        </div>
      )}

      <div
        className={`screenshot-stage ${!hasMultiple && !current?.portrait ? 'is-single' : ''} ${
          current?.portrait ? 'is-portrait' : ''
        }`.trim()}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current?.src}
            className="screenshot-frame"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={current?.src}
              alt={`${project.title}: ${current?.label}`}
              loading="eager"
              decoding="async"
              className={current?.portrait ? 'portrait-shot' : 'desktop-shot'}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="preview-caption">{current?.caption}</p>
    </div>
  )
}

export default function ProjectPreview({ project, expanded = false }) {
  if (project.images && project.images.length > 0) {
    return <ScreenshotGallery project={project} expanded={expanded} />
  }

  return null
}
