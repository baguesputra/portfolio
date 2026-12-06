import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { profile } from '../data/portfolio.js'
import SocialIcon from './SocialIcon.jsx'

function formatWibTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return ''
  }
}

export default function TopStatusBar({ theme, onToggleTheme }) {
  const [wibTime, setWibTime] = useState(formatWibTime)

  useEffect(() => {
    const id = setInterval(() => {
      setWibTime(formatWibTime())
    }, 15000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="top-status-bar">
      <div className="container top-status-inner">
        <div className="top-status-left">
          <span className="top-status-dot-pill">
            <span className="pulse-dot" />
            <span>Open to Roles</span>
          </span>
          <span className="top-clock-sep" aria-hidden="true">·</span>
          <span className="top-live-clock">
            Banjarmasin{wibTime ? ` · ${wibTime} WIB` : ''}
          </span>
        </div>

        <div className="top-meta-actions">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="top-icon-btn"
            aria-label="GitHub"
            title="GitHub"
          >
            <SocialIcon name="github" size={14} />
          </a>

          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="top-icon-btn"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <SocialIcon name="linkedin" size={14} />
          </a>

          <span className="top-meta-divider" aria-hidden="true" />

          <button
            type="button"
            className="top-icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} theme`}
          >
            {theme === 'dark' ? (
              <Sun size={14} strokeWidth={2} aria-hidden="true" />
            ) : (
              <Moon size={14} strokeWidth={2} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
