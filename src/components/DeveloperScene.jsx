import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import './DeveloperScene.css'

export default function DeveloperScene() {
  const mountRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    // Disable 3D scene on mobile/touch devices for performance
    if (window.matchMedia('(pointer: coarse)').matches) {
      return undefined
    }

    const mount = mountRef.current
    if (!mount) return undefined

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100)
    camera.position.set(0, 1.2, 7.2)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    mount.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    const ambient = new THREE.AmbientLight(0xffffff, 1.9)
    scene.add(ambient)

    const key = new THREE.DirectionalLight(0x7dd3fc, 2.3)
    key.position.set(3, 4, 5)
    scene.add(key)

    const rim = new THREE.PointLight(0xf97316, 42, 16)
    rim.position.set(-4, 2, 4)
    scene.add(rim)

    // Particle system
    const particleCount = 120
    const particleGeometry = new THREE.BufferGeometry()
    const positions = new Float32Array(particleCount * 3)
    const sizes = new Float32Array(particleCount)
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 2
      sizes[i] = Math.random() * 3 + 1
    }
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1))

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.04,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
    const particles = new THREE.Points(particleGeometry, particleMaterial)
    scene.add(particles)

    const screenMaterial = new THREE.MeshStandardMaterial({
      color: 0x101827,
      metalness: 0.28,
      roughness: 0.35,
      emissive: 0x0f766e,
      emissiveIntensity: 0.26,
    })
    const accentMaterial = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      metalness: 0.12,
      roughness: 0.25,
      emissive: 0x0891b2,
      emissiveIntensity: 0.38,
    })
    const warmMaterial = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.12,
      roughness: 0.32,
      emissive: 0xb45309,
      emissiveIntensity: 0.22,
    })
    const pinkMaterial = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      metalness: 0.08,
      roughness: 0.34,
      emissive: 0xbe123c,
      emissiveIntensity: 0.2,
    })
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.18,
      roughness: 0.08,
      metalness: 0.1,
      transmission: 0.35,
    })

    const monitor = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.95, 0.18), screenMaterial)
    monitor.position.set(0, 0.6, 0)
    group.add(monitor)

    const panel = new THREE.Mesh(new THREE.BoxGeometry(2.72, 1.46, 0.05), glassMaterial)
    panel.position.set(0, 0.62, 0.13)
    group.add(panel)

    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.95, 0.18), screenMaterial)
    stand.position.set(0, -0.82, -0.02)
    group.add(stand)

    const base = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.16, 0.76), screenMaterial)
    base.position.set(0, -1.34, 0.03)
    group.add(base)

    const keyboard = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.12, 0.86), accentMaterial)
    keyboard.position.set(0.1, -1.6, 1)
    keyboard.rotation.x = -0.18
    group.add(keyboard)

    const phone = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.16, 0.12), warmMaterial)
    phone.position.set(2.1, -0.82, 0.55)
    phone.rotation.set(-0.18, -0.22, -0.08)
    group.add(phone)

    const shopifyTile = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.64, 0.12), pinkMaterial)
    shopifyTile.position.set(-2.08, 0.2, 0.58)
    shopifyTile.rotation.set(0.14, 0.3, -0.08)
    group.add(shopifyTile)

    // Animated code lines (will pulse opacity over time)
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.8 })
    const codeLineMeshes = []
    const codeLines = [
      [-0.92, 1.03, 0.18, 1.04],
      [-0.92, 0.74, 0.86, 0.75],
      [-0.92, 0.45, 0.36, 0.47],
      [-0.92, 0.16, 0.74, 0.16],
    ]

    codeLines.forEach(([x1, y1, x2, y2], index) => {
      const geometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x1, y1, 0.17),
        new THREE.Vector3(x2, y2, 0.17),
      ])
      const line = new THREE.Line(geometry, lineMaterial.clone())
      line.material.opacity = 0.95 - index * 0.13
      group.add(line)
      codeLineMeshes.push(line)
    })

    const orbit = new THREE.Group()
    group.add(orbit)
    const orbitMaterials = [accentMaterial, warmMaterial, pinkMaterial]
    const orbitPositions = [
      [-1.95, 1.35, 0.2],
      [1.82, 1.15, -0.16],
      [0.62, -1.94, 0.78],
    ]

    orbitPositions.forEach((position, index) => {
      const orb = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.18 + index * 0.03, 1),
        orbitMaterials[index],
      )
      orb.position.set(...position)
      orbit.add(orb)
    })

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.75, 0.012, 10, 96),
      new THREE.MeshStandardMaterial({
        color: 0xa7f3d0,
        emissive: 0x14b8a6,
        emissiveIntensity: 0.3,
      }),
    )
    ring.rotation.set(1.22, 0.2, 0.32)
    group.add(ring)

    // Mouse handler for 3D scene
    const handleMouseMove = (e) => {
      const rect = mount.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      mouseRef.current = { x, y }
    }

    mount.addEventListener('mousemove', handleMouseMove)

    const resize = () => {
      const rect = mount.getBoundingClientRect()
      const width = Math.max(320, rect.width)
      const height = Math.max(360, rect.height)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }

    let frameId
    const clock = new THREE.Clock()
    const animate = () => {
      const elapsed = clock.getElapsedTime()
      const mx = mouseRef.current.x
      const my = mouseRef.current.y

      // Base auto-rotation with mouse influence
      const targetRotY = Math.sin(elapsed * 0.35) * 0.18 + mx * 0.12
      const targetRotX = Math.sin(elapsed * 0.22) * 0.04 + my * 0.06

      // Smooth interpolation toward target
      group.rotation.y += (targetRotY - group.rotation.y) * 0.04
      group.rotation.x += (targetRotX - group.rotation.x) * 0.04

      orbit.rotation.z = elapsed * 0.34
      orbit.rotation.y = elapsed * 0.18
      monitor.position.y = 0.6 + Math.sin(elapsed * 1.2) * 0.035

      // Code line pulsing
      codeLineMeshes.forEach((line, i) => {
        line.material.opacity = 0.6 + Math.sin(elapsed * 1.5 + i * 1.2) * 0.35
      })

      ring.rotation.z = 0.32 + elapsed * 0.08

      // Particle drift
      const pos = particles.geometry.attributes.position.array
      for (let i = 0; i < particleCount; i++) {
        pos[i * 3 + 1] += Math.sin(elapsed * 0.3 + i) * 0.0008
      }
      particles.geometry.attributes.position.needsUpdate = true
      particles.rotation.y = elapsed * 0.02

      renderer.render(scene, camera)
      frameId = window.requestAnimationFrame(animate)
    }

    resize()
    animate()
    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
      mount.removeEventListener('mousemove', handleMouseMove)
      window.cancelAnimationFrame(frameId)
      renderer.dispose()
      mount.removeChild(renderer.domElement)
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose()
        if (object.material) {
          if (Array.isArray(object.material)) {
            object.material.forEach((material) => material.dispose())
          } else {
            object.material.dispose()
          }
        }
      })
    }
  }, [])

  return <div className="scene" ref={mountRef} aria-label="Animated 3D developer workspace" />
}

