import Magnetic from './Magnetic.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-brand">
          <span className="brand-dot" /> bagues<em>putra</em>
        </p>
        <p className="footer-meta">
          Designed & built with React · <span className="gradient-text">Bagues Putra Tawaqqal</span> © {year}
        </p>
      </div>
    </footer>
  )
}
