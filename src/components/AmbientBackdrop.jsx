import { useEffect, useRef, useState } from 'react'
import { VERTEX_SHADER_SRC, SILK_FRAGMENT_SHADER } from '../shaders/backdropShaders.js'

function compileShader(gl, type, source) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

export default function AmbientBackdrop({ theme = 'dark', activeSection = 'home' }) {
  const canvasRef = useRef(null)
  const themeTargetRef = useRef(theme === 'light' ? 1 : 0)
  const renderOnceRef = useRef(null)
  const [webglReady, setWebglReady] = useState(true)

  useEffect(() => {
    themeTargetRef.current = theme === 'light' ? 1 : 0
    if (renderOnceRef.current) {
      renderOnceRef.current()
    }
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const gl =
      canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance',
      }) ||
      canvas.getContext('experimental-webgl')

    if (!gl) {
      setWebglReady(false)
      return undefined
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC)
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, SILK_FRAGMENT_SHADER)
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert)
      if (frag) gl.deleteShader(frag)
      setWebglReady(false)
      return undefined
    }

    const program = gl.createProgram()
    gl.attachShader(program, vert)
    gl.attachShader(program, frag)
    gl.linkProgram(program)

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program)
      gl.deleteShader(vert)
      gl.deleteShader(frag)
      setWebglReady(false)
      return undefined
    }

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    )

    const aPos = gl.getAttribLocation(program, 'aPos')
    const uResolution = gl.getUniformLocation(program, 'uResolution')
    const uTime = gl.getUniformLocation(program, 'uTime')
    const uScroll = gl.getUniformLocation(program, 'uScroll')
    const uVelocity = gl.getUniformLocation(program, 'uVelocity')
    const uPointer = gl.getUniformLocation(program, 'uPointer')
    const uPointerActive = gl.getUniformLocation(program, 'uPointerActive')
    const uTheme = gl.getUniformLocation(program, 'uTheme')

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    const state = {
      scroll: 0,
      scrollTarget: 0,
      lastScrollY: window.scrollY || 0,
      velocity: 0,
      velocityTarget: 0,
      ptrX: 0.68,
      ptrY: 0.24,
      ptrTargetX: 0.68,
      ptrTargetY: 0.24,
      ptrActive: 0,
      ptrActiveTarget: 0,
      themeVal: themeTargetRef.current,
    }

    const updateScrollTarget = () => {
      const y = window.scrollY || 0
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      )
      state.scrollTarget = Math.min(Math.max(y / maxScroll, 0), 1)
      const delta = Math.abs(y - state.lastScrollY)
      state.lastScrollY = y
      state.velocityTarget = Math.min(state.velocityTarget + delta * 0.008, 1.0)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      const w = Math.max(Math.floor(window.innerWidth * dpr), 1)
      const h = Math.max(Math.floor(window.innerHeight * dpr), 1)
      canvas.width = w
      canvas.height = h
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      gl.viewport(0, 0, w, h)
      updateScrollTarget()
      if (prefersReduced) drawFrame(0)
    }

    let startTime = performance.now()

    const drawFrame = (now) => {
      if (document.hidden) return
      const elapsed = prefersReduced ? 0 : (now - startTime) * 0.001

      if (prefersReduced) {
        state.scroll = state.scrollTarget
        state.velocity = 0
        state.themeVal = themeTargetRef.current
        state.ptrActive = 0
      } else {
        state.scroll += (state.scrollTarget - state.scroll) * 0.085
        state.velocityTarget *= 0.88
        state.velocity += (state.velocityTarget - state.velocity) * 0.14
        state.ptrX += (state.ptrTargetX - state.ptrX) * 0.055
        state.ptrY += (state.ptrTargetY - state.ptrY) * 0.055
        state.ptrActive += (state.ptrActiveTarget - state.ptrActive) * 0.06
        state.themeVal += (themeTargetRef.current - state.themeVal) * 0.08
      }

      gl.useProgram(program)
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.enableVertexAttribArray(aPos)
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

      gl.uniform2f(uResolution, canvas.width, canvas.height)
      gl.uniform1f(uTime, elapsed)
      gl.uniform1f(uScroll, state.scroll)
      gl.uniform1f(uVelocity, state.velocity)
      gl.uniform2f(uPointer, state.ptrX, state.ptrY)
      gl.uniform1f(uPointerActive, state.ptrActive)
      gl.uniform1f(uTheme, state.themeVal)

      gl.drawArrays(gl.TRIANGLES, 0, 6)
    }

    renderOnceRef.current = () => {
      if (prefersReduced) drawFrame(performance.now())
    }

    let rafId = null
    let scrollRafId = null

    const onScroll = () => {
      updateScrollTarget()
      if (prefersReduced && !scrollRafId) {
        scrollRafId = requestAnimationFrame(() => {
          scrollRafId = null
          drawFrame(performance.now())
        })
      }
    }

    const onPointerMove = (e) => {
      if (!finePointer || prefersReduced) return
      state.ptrTargetX = Math.min(Math.max(e.clientX / Math.max(window.innerWidth, 1), 0), 1)
      state.ptrTargetY = Math.min(Math.max(e.clientY / Math.max(window.innerHeight, 1), 0), 1)
      state.ptrActiveTarget = 1
    }

    const onPointerLeave = () => {
      state.ptrActiveTarget = 0
    }

    const onVisibility = () => {
      if (!document.hidden && prefersReduced) {
        drawFrame(performance.now())
      }
    }

    const onContextLost = (e) => {
      e.preventDefault()
      if (rafId) cancelAnimationFrame(rafId)
      setWebglReady(false)
    }

    resize()
    updateScrollTarget()

    window.addEventListener('resize', resize)
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    canvas.addEventListener('webglcontextlost', onContextLost)

    if (finePointer && !prefersReduced) {
      window.addEventListener('mousemove', onPointerMove, { passive: true })
      document.addEventListener('mouseleave', onPointerLeave)
    }

    if (prefersReduced) {
      drawFrame(0)
    } else {
      const loop = (now) => {
        drawFrame(now)
        rafId = requestAnimationFrame(loop)
      }
      rafId = requestAnimationFrame(loop)
    }

    return () => {
      renderOnceRef.current = null
      if (rafId) cancelAnimationFrame(rafId)
      if (scrollRafId) cancelAnimationFrame(scrollRafId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisibility)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      if (finePointer && !prefersReduced) {
        window.removeEventListener('mousemove', onPointerMove)
        document.removeEventListener('mouseleave', onPointerLeave)
      }
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vert)
      gl.deleteShader(frag)
    }
  }, [])

  return (
    <div className="ambient-backdrop" data-section={activeSection} aria-hidden="true">
      <div className="backdrop-fallback-wash" />
      {webglReady && <canvas ref={canvasRef} className="silk-shader-canvas" />}
      <div className="backdrop-vignette" />
    </div>
  )
}
