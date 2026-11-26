import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ThreeScene({ theme }) {
  const canvasRef = useRef(null)
  const themeRef = useRef(theme)

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(window.innerWidth, window.innerHeight, false)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.08

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100)
    camera.position.set(0, 0, 10.5)

    // Lighting matching Warm Golden Sunlight + Electric Cyan rim
    const ambient = new THREE.AmbientLight(0xffffff, 0.55)
    const goldLight = new THREE.PointLight(0xf59e0b, 38, 28)
    goldLight.position.set(6, 5, 6)
    const cyanLight = new THREE.PointLight(0x38bdf8, 28, 28)
    cyanLight.position.set(-6, -4, 5)
    scene.add(ambient, goldLight, cyanLight)

    const rig = new THREE.Group()
    rig.position.set(2.4, 0.2, -1.2)
    scene.add(rig)

    // Core dark brushed metallic polyhedron
    const coreGeo = new THREE.IcosahedronGeometry(1.55, 1)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x14161f,
      metalness: 0.88,
      roughness: 0.24,
      flatShading: true,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    rig.add(coreMesh)

    // Outer golden wireframe geodesic cage
    const cageGeo = new THREE.IcosahedronGeometry(2.15, 1)
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    })
    const cageMesh = new THREE.Mesh(cageGeo, cageMat)
    rig.add(cageMesh)

    // Gyroscopic rings
    const ring1Geo = new THREE.TorusGeometry(2.85, 0.018, 16, 120)
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.36,
    })
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat)
    ring1.rotation.set(Math.PI * 0.34, Math.PI * 0.12, 0)
    rig.add(ring1)

    const ring2Geo = new THREE.TorusGeometry(3.45, 0.014, 16, 120)
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.28,
    })
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat)
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.4, 0)
    rig.add(ring2)

    // Floating architectural shards across scroll depth
    const shardGeo = new THREE.OctahedronGeometry(0.18, 0)
    const shardGoldMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.75,
      roughness: 0.25,
    })
    const shardCyanMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      metalness: 0.75,
      roughness: 0.25,
    })

    const shards = []
    for (let i = 0; i < 14; i += 1) {
      const mesh = new THREE.Mesh(shardGeo, i % 2 === 0 ? shardGoldMat : shardCyanMat)
      const basePos = new THREE.Vector3(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 7 - 2,
      )
      mesh.position.copy(basePos)
      const s = 0.65 + Math.random() * 1.15
      mesh.scale.set(s, s, s)
      scene.add(mesh)
      shards.push({
        mesh,
        baseY: basePos.y,
        speed: 0.4 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      })
    }

    // 320 Atmospheric light particles
    const particleCount = 320
    const positions = new Float32Array(particleCount * 3)
    const colors = new Float32Array(particleCount * 3)
    const goldColor = new THREE.Color(0xfbbf24)
    const cyanColor = new THREE.Color(0x38bdf8)

    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 22
      positions[i * 3 + 1] = (Math.random() - 0.5) * 26
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2
      const c = i % 3 === 0 ? cyanColor : goldColor
      colors[i * 3] = c.r
      colors[i * 3 + 1] = c.g
      colors[i * 3 + 2] = c.b
    }

    const particlesGeo = new THREE.BufferGeometry()
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    const particlesMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
    })
    const particles = new THREE.Points(particlesGeo, particlesMat)
    scene.add(particles)

    const pointer = { tx: 0, ty: 0, cx: 0, cy: 0 }
    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h, false)
      rig.position.x = w < 900 ? 0 : 2.35
    }
    onResize()

    window.addEventListener('mousemove', onPointerMove, { passive: true })
    window.addEventListener('resize', onResize)

    const clock = new THREE.Clock()
    let raf = null

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime()
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
      const scrollProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1)
      const isLight = themeRef.current === 'light'

      cageMat.opacity = isLight ? 0.14 : 0.24
      ring1Mat.opacity = isLight ? 0.2 : 0.36
      ring2Mat.opacity = isLight ? 0.16 : 0.28
      particlesMat.opacity = isLight ? 0.38 : 0.68

      pointer.cx += (pointer.tx - pointer.cx) * 0.05
      pointer.cy += (pointer.ty - pointer.cy) * 0.05

      // Camera travels gently downward and forward in 3D space on scroll
      camera.position.x += (pointer.cx * 0.7 - camera.position.x) * 0.05
      camera.position.y += (-scrollProgress * 6.5 - pointer.cy * 0.45 - camera.position.y) * 0.05
      camera.position.z = 10.5 - Math.sin(scrollProgress * Math.PI) * 1.6

      // Sculptural core stays smoothly framed across scroll
      rig.position.y = 0.2 - scrollProgress * 6.2
      rig.rotation.y = elapsed * 0.18 + scrollProgress * Math.PI * 1.4 + pointer.cx * 0.35
      rig.rotation.x = Math.sin(elapsed * 0.25) * 0.18 + pointer.cy * 0.25

      coreMesh.rotation.y = elapsed * 0.25
      cageMesh.rotation.y = -elapsed * 0.16
      ring1.rotation.z = elapsed * 0.22
      ring2.rotation.x = -Math.PI * 0.28 + elapsed * 0.14

      shards.forEach((s) => {
        s.mesh.rotation.x = elapsed * 0.35 * s.speed
        s.mesh.rotation.y = elapsed * 0.45 * s.speed
        s.mesh.position.y = s.baseY + Math.sin(elapsed * s.speed + s.phase) * 0.35
      })

      particles.rotation.y = elapsed * 0.025 + pointer.cx * 0.08
      renderer.render(scene, camera)
    }

    if (prefersReduced) {
      renderFrame()
    } else {
      const loop = () => {
        if (!document.hidden) renderFrame()
        raf = requestAnimationFrame(loop)
      }
      raf = requestAnimationFrame(loop)
    }

    return () => {
      if (raf) cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onPointerMove)
      window.removeEventListener('resize', onResize)
      coreGeo.dispose()
      coreMat.dispose()
      cageGeo.dispose()
      cageMat.dispose()
      ring1Geo.dispose()
      ring1Mat.dispose()
      ring2Geo.dispose()
      ring2Mat.dispose()
      shardGeo.dispose()
      shardGoldMat.dispose()
      shardCyanMat.dispose()
      particlesGeo.dispose()
      particlesMat.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="webgl-canvas"
      role="img"
      aria-label="Interactive 3D geometric architecture and warm golden light field"
    />
  )
}
