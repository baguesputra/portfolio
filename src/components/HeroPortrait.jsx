import { useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { Code2, Server } from 'lucide-react'
import { profile } from '../data/portfolio.js'

export default function HeroPortrait() {
  const stageRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const prefersReduced = useReducedMotion()
  const cutout = profile.studioCutout

  const tiltX = useMotionValue(0)
  const tiltY = useMotionValue(0)
  const shiftX = useMotionValue(0)
  const shiftY = useMotionValue(0)

  const smoothTiltX = useSpring(tiltX, { stiffness: 220, damping: 22 })
  const smoothTiltY = useSpring(tiltY, { stiffness: 220, damping: 22 })
  const smoothShiftX = useSpring(shiftX, { stiffness: 220, damping: 22 })
  const smoothShiftY = useSpring(shiftY, { stiffness: 220, damping: 22 })

  const handleMouseMove = (e) => {
    if (prefersReduced || !stageRef.current) return
    if (window.matchMedia('(hover: none)').matches) return
    const rect = stageRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    tiltX.set(-py * 12)
    tiltY.set(px * 14)
    shiftX.set(px * 10)
    shiftY.set(py * 8)
    stageRef.current.style.setProperty('--px', `${(px + 0.5) * 100}%`)
    stageRef.current.style.setProperty('--py', `${(py + 0.5) * 100}%`)
  }

  const handleMouseLeave = () => {
    setHovered(false)
    tiltX.set(0)
    tiltY.set(0)
    shiftX.set(0)
    shiftY.set(0)
  }

  return (
    <div className="popout-wrapper">
      <div
        ref={stageRef}
        className="popout-portal-stage"
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="popout-ambient-aura" aria-hidden="true" />

        {/* Concentric Orbital Rings */}
        <div className="popout-orbit-outer" aria-hidden="true" />
        <div className="popout-orbit-inner" aria-hidden="true" />

        {/* Interactive 3D Portal Rig */}
        <motion.div
          className="popout-portal-rig"
          style={
            prefersReduced
              ? undefined
              : {
                  rotateX: smoothTiltX,
                  rotateY: smoothTiltY,
                  transformPerspective: 950,
                  transformStyle: 'preserve-3d',
                }
          }
        >
          {/* Circular Gradient Disc Backdrop */}
          <div className="popout-disc" aria-hidden="true">
            <div className="popout-disc-gradient" />
            <div className="popout-disc-sheen" />
            <div className="popout-disc-ring" />
          </div>

          {/* Pop-Out Subject: Lower torso locked to circle bottom curve, head & shoulders pop out */}
          <motion.div
            className="popout-subject-mask"
            style={
              prefersReduced
                ? undefined
                : {
                    x: smoothShiftX,
                    y: smoothShiftY,
                  }
            }
            animate={
              prefersReduced
                ? undefined
                : {
                    y: hovered ? -7 : 0,
                    scale: hovered ? 1.03 : 1,
                  }
            }
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <img
              src={cutout.src}
              alt={cutout.alt}
              className="popout-subject-img"
            />
          </motion.div>

          {/* Front Bottom Half-Arc Rim to lock torso inside the circle cleanly */}
          <div className="popout-front-rim" aria-hidden="true" />
        </motion.div>

        {/* Clean Orbiting Role Micro-Tags */}
        <motion.div
          className="popout-float-chip chip-left"
          animate={prefersReduced ? undefined : { y: [-4, 4, -4] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Code2 size={13} aria-hidden="true" />
          <span>Software Dev</span>
        </motion.div>

        <motion.div
          className="popout-float-chip chip-right"
          animate={prefersReduced ? undefined : { y: [4, -4, 4] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Server size={13} aria-hidden="true" />
          <span>IT Infrastructure</span>
        </motion.div>
      </div>

      <p className="popout-caption">
        <span className="pulse-dot" aria-hidden="true" />
        <span>IT Programmer · {profile.currentCompany}</span>
      </p>
    </div>
  )
}
