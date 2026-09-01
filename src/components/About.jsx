import { useReveal, useInView, useCounter, useSpotlight } from '../hooks/useEffects.js'
import SplitWords from './SplitWords.jsx'

const stats = [
  { target: 4, suffix: '+', label: 'Years Experience' },
  { target: 15, suffix: '+', label: 'Projects Delivered' },
  { target: 10, suffix: '+', label: 'Technologies' },
  { target: 5, suffix: '+', label: 'Industries Served' },
]

const experiences = [
  {
    period: 'Aug 2026 — Present',
    company: 'PT Tata Optima Property',
    short: 'Tata Optima',
    role: 'IT Programmer',
    accent: 'indigo',
    tech: ['Laravel', 'React', 'Node.js', 'PostgreSQL', 'Docker', 'GitLab CI/CD'],
    points: [
      'Designed and developed internal business applications — employee cooperative management system and internal tenant management system',
      'Analyzed business requirements and operational workflows to design application features, database structures, and system flows',
      'Developed web-based applications and REST APIs with focus on maintainability, performance, security, and scalability',
      'Initiated and configured internal GitLab environment for centralized repositories, collaboration, and version control standards',
    ],
  },
  {
    period: 'Jan 2025 — Aug 2026',
    company: 'Amanah Medical Centre',
    short: 'Amanah Medical',
    role: 'IT Coordinator',
    accent: 'green',
    tech: ['Python', 'Django', 'JavaScript', 'SQL', 'Linux', 'Docker'],
    points: [
      'Developed, maintained, and enhanced web-based SIMRS (Hospital Management Information System) using Django, JavaScript, and SQL',
      'Analyzed business processes and designed application workflows and system architecture supporting hospital operations and IP-device integration',
      'Managed application servers and databases — installation, configuration, performance tuning, monitoring, and backup/recovery procedures',
      'Collaborated with management, internal teams, and external vendors on system integration, digitalization, and technical evaluations',
    ],
  },
  {
    period: 'Feb 2022 — Jan 2025',
    company: 'PT Mitra Megah Profitamas',
    short: 'Mitra Megah',
    role: 'IT Coordinator',
    accent: 'amber',
    tech: ['Laravel', 'CodeIgniter', 'Yii', 'MySQL', 'MikroTik', 'CCTV'],
    points: [
      'Developed and maintained internal web applications using Laravel, CodeIgniter, and Yii — debugging, feature development, and system improvements',
      'Led modernization and standardization of internal applications by migrating to Laravel as primary framework',
      'Managed and optimized MySQL databases — design, query development, and optimization for application performance',
      'Managed MikroTik network infrastructure and Hikvision CCTV systems across head office and branch locations',
    ],
  },
  {
    period: 'May 2022 — Present',
    company: 'Freelance Web Developer',
    short: 'Freelance',
    role: 'Full Stack Developer',
    accent: 'violet',
    tech: ['Laravel', 'React', 'Node.js', 'REST API', 'Consulting', 'Mentoring'],
    points: [
      'Developed custom web applications and landing pages per client requirements and project specifications',
      'Built web-based systems with authentication, data management, and API integration',
      'Provided technical consulting, project guidance, and mentoring for academic and student web development projects',
      'Performed website optimization, troubleshooting, and maintenance to ensure application reliability',
    ],
  },
  {
    period: 'Aug 2019 — Sep 2019',
    company: 'Lyceum of the Philippines University',
    short: 'LPU Batangas',
    role: 'Frontend Developer',
    tag: 'Internship · 2 months',
    accent: 'blue',
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'Deployment'],
    points: [
      'Designed and developed website for Faculty of Law — full lifecycle from planning to deployment',
      'Engaged in coursework while providing IT support across campus activities',
    ],
  },
]

function Stat({ stat, start }) {
  const value = useCounter(stat.target, 1800, start)
  return (
    <div className="stat-card">
      <span className="stat-card-num">{value}{stat.suffix}</span>
      <span className="stat-card-label">{stat.label}</span>
    </div>
  )
}

function ExperienceCard({ exp, index }) {
  const revealRef = useReveal()
  const spotlightRef = useSpotlight()
  return (
    <article
      className={`experience-card accent-${exp.accent} reveal`}
      ref={(el) => {
        revealRef.current = el
        spotlightRef.current = el
      }}
      style={{ ['--d']: `${index * 140}ms` }}
    >
      <div className="experience-card-accent" />
      <div className="experience-card-head">
        <div>
          <span className="experience-period">{exp.period}</span>
          <h4 className="experience-company">{exp.company}</h4>
          <span className="experience-role">{exp.role}</span>
        </div>
        <span className="experience-short">{exp.short}</span>
      </div>
      {exp.tag && <span className="experience-tag">{exp.tag}</span>}
      <div className="experience-tech">
        {exp.tech.map((t) => (
          <span key={t} className="experience-tech-item">{t}</span>
        ))}
      </div>
      {exp.points?.length > 0 && (
        <ul className="experience-points">
          {exp.points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
    </article>
  )
}

export default function About() {
  const headRef = useReveal()
  const bodyRef = useReveal()
  const expRef = useReveal()
  const [statsRef, statsInView] = useInView()

  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="section-head reveal" ref={headRef}>
          <span className="section-tag">// About me</span>
          <SplitWords as="h2" className="section-title">
            Turning ideas into <span className="gradient-text">digital products</span>
          </SplitWords>
        </div>

        <div className="about-grid">
          <div className="about-text reveal reveal-left" ref={bodyRef}>
            <p>
              Software Developer with 4+ years of experience in web application development,
              specializing in Backend and Full-Stack Development using PHP, JavaScript, and Python.
              Experienced with Laravel, Django, Node.js, React, MySQL, PostgreSQL, and Git.
              Skilled in analyzing business processes and building software solutions that improve efficiency.
              Also experienced in IT infrastructure, including Linux, networking, servers, VPN, firewalls,
              Cisco, and MikroTik.
            </p>

            <div className="about-highlights">
              <div className="highlight-item">
                <span className="h-icon">💡</span>
                <div>
                  <h4>Full-Stack Ownership</h4>
                  <p>Frontend to backend to infrastructure — end to end.</p>
                </div>
              </div>
              <div className="highlight-item">
                <span className="h-icon">🔐</span>
                <div>
                  <h4>Security First</h4>
                  <p>JWT, OAuth2, RBAC and hardened auth patterns.</p>
                </div>
              </div>
              <div className="highlight-item">
                <span className="h-icon">⚡</span>
                <div>
                  <h4>Performance Minded</h4>
                  <p>Clean code, caching with Redis, optimized queries.</p>
                </div>
              </div>
            </div>

            <a className="btn btn-primary" href="https://github.com/baguesputra" target="_blank" rel="noreferrer">
              Explore My GitHub
              <span>↗</span>
            </a>
          </div>

          <div className="about-side reveal reveal-right">
            <div className="profile-card">
              <div className="profile-head">
                <img
                  src="https://avatars.githubusercontent.com/u/73976173?v=4"
                  alt="Bagues Putra Tawaqqal avatar"
                  className="profile-avatar"
                  loading="lazy"
                />
                <div>
                  <h3 className="profile-name">Bagues Putra Tawaqqal</h3>
                  <p className="profile-role">Full Stack Developer</p>
                  <span className="profile-loc">📍 Indonesia</span>
                </div>
              </div>
              <div className="profile-row">
                <span className="profile-key">Company</span>
                <span className="profile-val">PT Tata Optima Property</span>
              </div>
              <div className="profile-row">
                <span className="profile-key">Focus</span>
                <span className="profile-val">Web Apps · APIs · Infra</span>
              </div>
              <div className="profile-row">
                <span className="profile-key">GitHub</span>
                <span className="profile-val mono">@baguesputra</span>
              </div>
              <div className="profile-tags">
                <span className="chip">#Laravel</span>
                <span className="chip">#React</span>
                <span className="chip">#NextJS</span>
                <span className="chip">#NodeJS</span>
                <span className="chip">#Go</span>
                <span className="chip">#DevOps</span>
              </div>
            </div>
          </div>
        </div>

        <div className="experience">
          <div className="exp-head reveal" ref={expRef}>
            <h3>Career Journey</h3>
            <span className="exp-sub">Full-time roles &amp; internship</span>
            <span className="exp-chip"><span className="exp-chip-dot" /> 2022 — Present</span>
          </div>
          <div className="experience-grid">
            {experiences.map((e, i) => (
              <ExperienceCard key={`${e.company}-${e.period}`} exp={e} index={i} />
            ))}
          </div>
        </div>

        <div className="stats-row" ref={statsRef}>
          {stats.map((s, i) => (
            <div className="reveal" key={s.label} style={{ ['--d']: `${i * 100}ms` }}>
              <Stat stat={s} start={statsInView} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
