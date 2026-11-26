import { useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'
import { RotateCw, ShieldCheck, FileDown, Cpu, Layers } from 'lucide-react'
import { profile } from '../data/portfolio.js'

export default function LanyardCard3D() {
  const [isFlipped, setIsFlipped] = useState(false)
  const containerRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const dragX = useMotionValue(0)
  const dragY = useMotionValue(0)
  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)

  const smoothTiltX = useSpring(tiltX, { stiffness: 260, damping: 24 })
  const smoothTiltY = useSpring(tiltY, { stiffness: 260, damping: 24 })

  const strapRotate = useTransform(dragX, [-60, 60], [10, -10])
  const strapScaleY = useTransform(dragY, [-30, 60], [0.92, 1.15])

  const handleMouseMove = (e) => {
    if (prefersReduced || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    tiltX.set(-py * 16)
    tiltY.set(px * 18)
    containerRef.current.style.setProperty('--gx', `${(px + 0.5) * 100}%`)
    containerRef.current.style.setProperty('--gy', `${(py + 0.5) * 100}%`)
  }

  const handleMouseLeave = () => {
    tiltX.set(0)
    tiltY.set(0)
  }

  return (
    <div className="lanyard-stage" ref={containerRef} data-cursor="DRAG / FLIP">
      {/* Woven Lanyard Strap & Metallic Clasp */}
      <motion.div
        className="lanyard-strap-rig"
        style={prefersReduced ? undefined : { rotate: strapRotate, scaleY: strapScaleY }}
        aria-hidden="true"
      >
        <div className="lanyard-strap">
          <span>BAGUES PUTRA · ENGINEER PASS</span>
        </div>
        <div className="lanyard-clasp">
          <span className="clasp-ring" />
          <span className="clasp-hook" />
        </div>
      </motion.div>

      {/* Orbiting 3D Floating Chips */}
      <motion.div
        className="lanyard-orbit-chip chip-top-left"
        animate={prefersReduced ? undefined : { y: [-5, 5, -5] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Cpu size={13} />
        <span>4+ Yrs Production</span>
      </motion.div>

      <motion.div
        className="lanyard-orbit-chip chip-bottom-right"
        animate={prefersReduced ? undefined : { y: [5, -5, 5] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Layers size={13} />
        <span>Dev + Network Infra</span>
      </motion.div>

      {/* Draggable & 3D Tiltable Card */}
      <motion.div
        className="lanyard-card-drag"
        drag={!prefersReduced}
        dragConstraints={{ top: -14, bottom: 42, left: -44, right: 44 }}
        dragElastic={0.28}
        dragSnapToOrigin
        style={{
          x: dragX,
          y: dragY,
          rotateX: smoothTiltX,
          rotateY: smoothTiltY,
          transformStyle: 'preserve-3d',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          className="lanyard-card-flipper"
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* FRONT FACE — Crystal Clear Portrait */}
          <div className="lanyard-face lanyard-front">
            <div className="holo-foil" aria-hidden="true" />
            <div className="card-punch-slot" aria-hidden="true" />

            <div className="pass-header">
              <span className="pass-verified">
                <span className="pulse-dot" />
                VERIFIED ENGINEER
              </span>
              <span className="pass-serial">BPT · 2026</span>
            </div>

            <div className="pass-portrait-box">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="pass-portrait-img"
              />
              <div className="pass-portrait-vignette" aria-hidden="true" />
              <span className="pass-portrait-chip">Banjarmasin · Remote</span>
            </div>

            <div className="pass-identity">
              <h3>{profile.name}</h3>
              <p>{profile.role}</p>
              <span className="pass-company">@ {profile.currentCompany}</span>
            </div>

            <div className="pass-footer">
              <span className="pass-stack-mini">Laravel · React · Python · Docker</span>
              <button
                type="button"
                className="pass-flip-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  setIsFlipped(true)
                }}
              >
                <RotateCw size={13} />
                <span>Flip 3D</span>
              </button>
            </div>
          </div>

          {/* BACK FACE — Technical Clearance & Quick Resume */}
          <div className="lanyard-face lanyard-back">
            <div className="holo-foil" aria-hidden="true" />
            <div className="card-punch-slot" aria-hidden="true" />

            <div className="pass-header">
              <span className="pass-verified">
                <ShieldCheck size={13} />
                SYSTEM CLEARANCE
              </span>
              <span className="pass-serial">ID #04-FS</span>
            </div>

            <div className="pass-back-specs">
              <div>
                <small>CORE LANGUAGES</small>
                <strong>PHP 8.4 · JS/TS · Python · Go · SQL</strong>
              </div>
              <div>
                <small>FRAMEWORKS &amp; RUNTIME</small>
                <strong>Laravel 13 · React 19 · Next.js · Node · Django · FastAPI</strong>
              </div>
              <div>
                <small>DATA &amp; ASYNC</small>
                <strong>PostgreSQL · MySQL · Redis · Celery 5 · Prisma</strong>
              </div>
              <div>
                <small>INFRASTRUCTURE</small>
                <strong>Linux · Windows Server · Docker · GitLab · Cisco · MikroTik</strong>
              </div>
            </div>

            <div className="pass-barcode" aria-hidden="true">
              {Array.from({ length: 24 }).map((_, idx) => (
                <span
                  key={idx}
                  style={{ width: idx % 3 === 0 ? '3px' : idx % 2 === 0 ? '2px' : '1px' }}
                />
              ))}
            </div>

            <div className="pass-footer">
              <a
                href={profile.resumeUrl}
                download="Resume-Bagues-Putra-Tawaqqal.pdf"
                className="pass-cv-link"
                onClick={(e) => e.stopPropagation()}
              >
                <FileDown size={13} />
                <span>Download CV</span>
              </a>
              <button
                type="button"
                className="pass-flip-btn"
                onClick={(e) => {
                  e.stopPropagation()
                  setIsFlipped(false)
                }}
              >
                <RotateCw size={13} />
                <span>Photo Side</span>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}
