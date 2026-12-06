import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

export default function SectionStage({
  id,
  className = '',
  variant = 'open',
  children,
}) {
  const stageRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress: entryProgress } = useScroll({
    target: stageRef,
    offset: ['start 96%', 'start 42%'],
  })

  const smoothEntry = useSpring(entryProgress, {
    stiffness: 170,
    damping: 26,
    restDelta: 0.001,
  })

  // Opacity-only scrub on ancestor preserves position: sticky inside child layouts
  const stageOpacity = useTransform(smoothEntry, [0, 1], [0.42, 1])

  return (
    <section ref={stageRef} className={`section-variant-${variant} ${className}`.trim()} id={id}>
      <div className="section-stage-shell">
        {variant !== 'open' && (
          <div className="surface-decor" aria-hidden="true">
            {(variant === 'sheet' || variant === 'finale') && (
              <>
                <span className="sheet-top-rim" />
                <span className="sheet-top-wash" />
              </>
            )}
            {variant === 'horizon' && (
              <>
                <span className="horizon-arc" />
                <span className="horizon-glow" />
              </>
            )}
          </div>
        )}

        <motion.div
          className="section-stage-inner"
          style={prefersReduced ? undefined : { opacity: stageOpacity }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  )
}
