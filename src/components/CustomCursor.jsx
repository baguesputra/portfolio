import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

export default function CustomCursor() {
  const prefersReduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [label, setLabel] = useState('')

  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)
  const sx = useSpring(mx, { stiffness: 450, damping: 32, mass: 0.35 })
  const sy = useSpring(my, { stiffness: 450, damping: 32, mass: 0.35 })

  useEffect(() => {
    if (prefersReduced) return
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!finePointer) return
    setEnabled(true)

    const onMove = (e) => {
      mx.set(e.clientX)
      my.set(e.clientY)
      setVisible(true)
      const target = e.target?.closest?.('[data-cursor]')
      setLabel(target ? target.getAttribute('data-cursor') || '' : '')
    }

    const onLeave = () => setVisible(false)

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [mx, my, prefersReduced])

  if (!enabled || !visible) return null

  return (
    <motion.div
      className={`spatial-cursor ${label ? 'has-label' : ''}`}
      style={{ x: sx, y: sy }}
      aria-hidden="true"
    >
      <span className="cursor-dot" />
      {label && <span className="cursor-pill">{label}</span>}
    </motion.div>
  )
}
