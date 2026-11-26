import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { RotateCw } from 'lucide-react'
import { profile } from '../data/portfolio.js'

export default function PortraitFan3D() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [hovered, setHovered] = useState(false)
  const prefersReduced = useReducedMotion()
  const portraits = profile.portraits || []

  const cycleNext = () => {
    setActiveIndex((prev) => (prev + 1) % portraits.length)
  }

  return (
    <div
      className="fan3d-wrapper"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-cursor="CYCLE 3D"
    >
      <div className="fan3d-stage">
        {portraits.map((item, idx) => {
          const offset = (idx - activeIndex + portraits.length) % portraits.length
          // 0 = front center, 1 = right fan, 2 = left fan
          let x = 0
          let y = 0
          let rotateZ = 0
          let rotateY = 0
          let scale = 1
          let zIndex = 3
          let opacity = 1

          if (offset === 1) {
            x = hovered ? 64 : 42
            y = 14
            rotateZ = hovered ? 10 : 6
            rotateY = -14
            scale = 0.9
            zIndex = 2
            opacity = 0.86
          } else if (offset === 2) {
            x = hovered ? -64 : -42
            y = 18
            rotateZ = hovered ? -10 : -6
            rotateY = 14
            scale = 0.88
            zIndex = 1
            opacity = 0.78
          }

          return (
            <motion.button
              key={item.src}
              type="button"
              className={`fan3d-card ${offset === 0 ? 'is-active' : ''}`}
              onClick={() => (offset === 0 ? cycleNext() : setActiveIndex(idx))}
              animate={
                prefersReduced
                  ? { opacity: offset === 0 ? 1 : 0.4, scale: offset === 0 ? 1 : 0.92 }
                  : { x, y, rotateZ, rotateY, scale, opacity }
              }
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              style={{ zIndex }}
              aria-label={`View portrait: ${item.title}`}
            >
              <div className="fan3d-img-box">
                <img src={item.src} alt={`${profile.name} — ${item.title}`} className="fan3d-img" />
                <div className="fan3d-scrim" aria-hidden="true" />
              </div>
              <div className="fan3d-caption">
                <span className="fan3d-tag">{item.tag}</span>
                <strong>{item.title}</strong>
                <small>{item.subtitle}</small>
              </div>
            </motion.button>
          )
        })}
      </div>

      <div className="fan3d-controls">
        <div className="fan3d-dots">
          {portraits.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              className={`fan3d-dot ${activeIndex === idx ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select portrait ${idx + 1}`}
            />
          ))}
        </div>
        <button type="button" className="fan3d-cycle-btn" onClick={cycleNext}>
          <RotateCw size={13} />
          <span>Switch Portrait ({activeIndex + 1}/{portraits.length})</span>
        </button>
      </div>
    </div>
  )
}
