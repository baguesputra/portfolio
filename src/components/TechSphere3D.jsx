import { useEffect, useMemo, useRef, useState } from 'react'
import { techSphereItems } from '../data/portfolio.js'

export default function TechSphere3D() {
  const stageRef = useRef(null)
  const rotRef = useRef({ vx: 0.0025, vy: 0.0045, angleX: 0.25, angleY: 0.4 })
  const [points, setPoints] = useState([])

  // Fibonacci lattice distribution on unit sphere
  const baseNodes = useMemo(() => {
    const n = techSphereItems.length
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))
    return techSphereItems.map((label, i) => {
      const y = 1 - (i / (n - 1)) * 2
      const radiusAtY = Math.sqrt(1 - y * y)
      const theta = goldenAngle * i
      return {
        label,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      }
    })
  }, [])

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const radius = 148

    const project = () => {
      const { angleX, angleY } = rotRef.current
      const cosX = Math.cos(angleX)
      const sinX = Math.sin(angleX)
      const cosY = Math.cos(angleY)
      const sinY = Math.sin(angleY)

      const next = baseNodes.map((node) => {
        // Rotate around Y
        const x1 = node.x * cosY - node.z * sinY
        const z1 = node.z * cosY + node.x * sinY
        // Rotate around X
        const y2 = node.y * cosX - z1 * sinX
        const z2 = z1 * cosX + node.y * sinX

        const depth = (z2 + 1.35) / 2.35 // normalized ~0.15 to 1
        return {
          label: node.label,
          px: x1 * radius,
          py: y2 * radius,
          z: z2,
          scale: 0.68 + depth * 0.48,
          opacity: 0.28 + depth * 0.72,
          front: z2 > 0.28,
        }
      })
      setPoints(next)
    }

    if (prefersReduced) {
      project()
      return
    }

    let raf
    const tick = () => {
      rotRef.current.angleX += rotRef.current.vx
      rotRef.current.angleY += rotRef.current.vy
      project()
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [baseNodes])

  const handleMouseMove = (e) => {
    if (!stageRef.current) return
    const r = stageRef.current.getBoundingClientRect()
    const nx = (e.clientX - r.left) / r.width - 0.5
    const ny = (e.clientY - r.top) / r.height - 0.5
    rotRef.current.vy = nx * 0.028
    rotRef.current.vx = -ny * 0.022
  }

  const handleMouseLeave = () => {
    rotRef.current.vx = 0.0025
    rotRef.current.vy = 0.0045
  }

  return (
    <div
      ref={stageRef}
      className="tech-sphere-stage"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor="SPIN 3D"
      aria-label="Interactive 3D rotating technology constellation"
    >
      <div className="sphere-core-glow" aria-hidden="true" />
      <div className="sphere-orbit-ring ring-a" aria-hidden="true" />
      <div className="sphere-orbit-ring ring-b" aria-hidden="true" />

      <div className="sphere-nodes-layer">
        {points.map((pt) => (
          <span
            key={pt.label}
            className={`sphere-node ${pt.front ? 'is-front' : ''}`}
            style={{
              transform: `translate3d(${pt.px.toFixed(1)}px, ${pt.py.toFixed(1)}px, 0) scale(${pt.scale.toFixed(2)})`,
              opacity: pt.opacity,
              zIndex: Math.round((pt.z + 1) * 20),
            }}
          >
            {pt.label}
          </span>
        ))}
      </div>
    </div>
  )
}
