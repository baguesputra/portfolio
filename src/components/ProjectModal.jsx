import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUpRight, Layers, CheckCircle2 } from 'lucide-react'
import ProjectPreview from './ProjectPreview.jsx'
import SocialIcon from './SocialIcon.jsx'

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            className="modal-dialog"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="flagship-badge">{project.badge}</span>
                <h3 id="modal-project-title">{project.title}</h3>
                <p className="modal-subtitle">{project.subtitle}</p>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={onClose}
                aria-label="Close case study"
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <ProjectPreview project={project} expanded />

              <div className="modal-details-grid">
                <div className="modal-detail-block">
                  <h4>
                    <Layers size={15} aria-hidden="true" />
                    Overview &amp; System Architecture
                  </h4>
                  <p>{project.summary}</p>
                  <p className="modal-arch-note">{project.architecture}</p>
                </div>

                <div className="modal-detail-block">
                  <h4>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    Key Engineering Highlights
                  </h4>
                  <ul className="modal-highlights">
                    {project.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="modal-tech-wrap">
                {project.tech.map((t) => (
                  <span key={t} className="tech-pill">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="modal-footer">
              <a
                className="btn btn-primary"
                href={project.repo}
                target="_blank"
                rel="noreferrer"
              >
                <SocialIcon name="github" size={16} />
                <span>Inspect Repository on GitHub</span>
                <ArrowUpRight size={15} />
              </a>
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                Close Preview
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
