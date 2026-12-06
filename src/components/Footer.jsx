import { profile, socials } from '../data/portfolio.js'
import SocialIcon from './SocialIcon.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="footer-name">{profile.name}</span>
          <span className="footer-role">· {profile.role}</span>
        </div>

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
