import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

export default function IntroCurtain() {
  const prefersReduced = useReducedMotion()
  const [visible, setVisible] = useState(() => !prefersReduced)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false)
      return
    }

    const start = performance.now()
    const duration = 620
    let raf

    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 2)
      setProgress(Math.round(eased * 100))
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setVisible(false), 140)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [prefersReduced])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="intro-curtain"
          initial={{ y: '0%' }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="intro-curtain-inner">
            <motion.div
              className="intro-brand"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <span className="brand-monogram">BP</span>
              <span className="intro-title">BAGUES PUTRA TAWAQQAL</span>
            </motion.div>

            <div className="intro-counter">
              <span>SPATIAL 3D PORTFOLIO</span>
              <strong>{String(progress).padStart(2, '0')}%</strong>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
