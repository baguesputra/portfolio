import { Children } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

function buildTokens(children) {
  const tokens = []
  Children.forEach(children, (child) => {
    if (typeof child === 'string' || typeof child === 'number') {
      String(child)
        .split(' ')
        .filter(Boolean)
        .forEach((word) => tokens.push({ type: 'text', value: word }))
    } else if (child) {
      tokens.push({ type: 'node', value: child })
    }
  })
  return tokens
}

export default function SplitWords({ as: Tag = 'h2', className = '', children, delayOffset = 0 }) {
  const prefersReduced = useReducedMotion()
  const tokens = buildTokens(children)
  const MotionTag = motion[Tag] || motion.h2

  if (prefersReduced) {
    return <Tag className={className}>{children}</Tag>
  }

  return (
    <MotionTag
      className={`word-reveal ${className}`.trim()}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
    >
      {tokens.map((token, idx) => (
        <span className="word-mask" key={idx}>
          <motion.span
            className="word-inner"
            variants={{
              hidden: { y: '125%', opacity: 0 },
              visible: {
                y: '0%',
                opacity: 1,
                transition: {
                  duration: 0.65,
                  delay: delayOffset + idx * 0.045,
                  ease: [0.16, 1, 0.3, 1],
                },
              },
            }}
          >
            {token.value}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  )
}
