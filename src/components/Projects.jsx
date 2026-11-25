import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Maximize2, ChevronDown, ChevronUp, FolderGit2 } from 'lucide-react'
import { flagshipProjects, archiveProjects } from '../data/portfolio.js'
import { useSpotlight } from '../hooks/useEffects.js'
import SplitWords from './SplitWords.jsx'
import ProjectPreview from './ProjectPreview.jsx'
import SocialIcon from './SocialIcon.jsx'

const flagshipCategories = ['All', 'Fullstack', 'Backend']
const archiveCategories = ['All', 'Fullstack', 'Backend', 'Frontend']

function FlagshipCard({ project, index, featured, onOpenModal }) {
  const spotlightRef = useSpotlight()

  return (
    <motion.article
      ref={spotlightRef}
      layout
      className={`flagship-card spotlight-surface accent-${project.accent} ${featured ? 'is-featured' : ''}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
    >
      <div className="flagship-preview-col">
        <ProjectPreview project={project} />
      </div>

      <div className="flagship-info-col">
        <div className="flagship-top-row">
          <span className="flagship-badge">{project.badge}</span>
          <span className="flagship-cat">{project.category}</span>
        </div>

        <h3 className="flagship-title">{project.title}</h3>
        <p className="flagship-subtitle">{project.subtitle}</p>
        <p className="flagship-summary">{project.summary}</p>

        <ul className="flagship-highlights">
          {project.highlights.slice(0, 3).map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>

        <div className="flagship-tech">
          {project.tech.slice(0, 6).map((t) => (
            <span key={t} className="tech-pill">
              {t}
            </span>
          ))}
          {project.tech.length > 6 && (
            <span className="tech-pill">+{project.tech.length - 6}</span>
          )}
        </div>

        <div className="flagship-actions">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onOpenModal(project)}
          >
            <Maximize2 size={14} />
            <span>Case Study &amp; Architecture</span>
          </button>

          <a
            className="btn btn-ghost btn-sm"
            href={project.repo}
            target="_blank"
            rel="noreferrer"
          >
            <SocialIcon name="github" size={14} />
            <span>GitHub Repo</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

function ArchiveCard({ project, index }) {
  const spotlightRef = useSpotlight()

  return (
    <motion.article
      ref={spotlightRef}
      className="archive-card spotlight-surface"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.03 }}
      whileHover={{ y: -3 }}
    >
      <div className="archive-card-head">
        <span className="archive-cat">{project.category}</span>
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="archive-repo-link"
          aria-label={`Open ${project.title} on GitHub`}
        >
          <SocialIcon name="github" size={16} />
          <ArrowUpRight size={14} />
        </a>
      </div>
      <h4>
        <a href={project.repo} target="_blank" rel="noreferrer">
          {project.title}
        </a>
      </h4>
      <p>{project.description}</p>
      <div className="archive-tech">
        {project.tech.map((t) => (
          <span key={t} className="tech-pill">
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  )
}

export default function Projects({ onSelectProject }) {
  const [flagshipFilter, setFlagshipFilter] = useState('All')
  const [showArchive, setShowArchive] = useState(false)
  const [archiveFilter, setArchiveFilter] = useState('All')

  const visibleFlagships =
    flagshipFilter === 'All'
      ? flagshipProjects
      : flagshipProjects.filter((p) => p.category === flagshipFilter)

  const visibleArchive =
    archiveFilter === 'All'
      ? archiveProjects
      : archiveProjects.filter((p) => p.category === archiveFilter)

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="projects-header-row">
          <div className="section-head">
            <span className="section-eyebrow">03 / Flagship Systems</span>
            <SplitWords as="h2" className="section-title">
              Enterprise platforms &amp; backend architectures built for real workflows
            </SplitWords>
            <p className="section-sub">
              Featuring 5 core systems across Cooperative Finance, Mall Tenancy, HR &amp; Payroll,
              Clinic Management, and Async Hotel Operations—complete with interactive previews and GitHub links.
            </p>
          </div>

          <div className="filter-pills" role="tablist" aria-label="Filter flagship projects">
            {flagshipCategories.map((cat) => {
              const active = flagshipFilter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`filter-pill ${active ? 'active' : ''}`}
                  onClick={() => setFlagshipFilter(cat)}
                >
                  {active && (
                    <motion.span
                      layoutId="flagship-filter-pill"
                      className="filter-pill-bg"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span>{cat}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flagship-grid">
          {visibleFlagships.map((project, idx) => (
            <FlagshipCard
              key={project.id}
              project={project}
              index={idx}
              featured={flagshipFilter === 'All' && idx === 0}
              onOpenModal={onSelectProject}
            />
          ))}
        </div>

        <div className="archive-toggle-wrap">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setShowArchive((prev) => !prev)}
            aria-expanded={showArchive}
          >
            <FolderGit2 size={16} />
            <span>
              {showArchive
                ? 'Hide Additional Repositories'
                : `Explore ${archiveProjects.length} More Open-Source Repositories`}
            </span>
            {showArchive ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>

        <AnimatePresence>
          {showArchive && (
            <motion.div
              className="archive-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="archive-drawer-head">
                <div>
                  <h3>Additional GitHub Repositories</h3>
                  <p>Microservices, SaaS concepts, CMS platforms, and utility web applications.</p>
                </div>
                <div className="filter-pills" role="tablist" aria-label="Filter archive projects">
                  {archiveCategories.map((cat) => {
                    const active = archiveFilter === cat
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`filter-pill ${active ? 'active' : ''}`}
                        onClick={() => setArchiveFilter(cat)}
                      >
                        {active && (
                          <motion.span
                            layoutId="archive-filter-pill"
                            className="filter-pill-bg"
                            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                          />
                        )}
                        <span>{cat}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="archive-grid">
                {visibleArchive.map((proj, idx) => (
                  <ArchiveCard key={proj.id} project={proj} index={idx} />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
