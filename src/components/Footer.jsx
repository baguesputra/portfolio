import { profile, socials } from '../data/portfolio.js'
import SocialIcon from './SocialIcon.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="brand-monogram small">BP</span>
          <span className="footer-name">{profile.name}</span>
          <span className="footer-role">· Backend &amp; Full-Stack Developer</span>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer-right">
          <div className="footer-socials">
            {socials.slice(0, 2).map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer" aria-label={s.label}>
                <SocialIcon name={s.icon} size={15} />
              </a>
            ))}
          </div>
          <span className="footer-copy">© {year}</span>
        </div>
      </div>
    </footer>
  )
}
