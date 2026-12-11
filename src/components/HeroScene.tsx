import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

type Props = {
  active: boolean
  reduced: boolean
}

export default function HeroScene({ active, reduced }: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!active) return
    const host = hostRef.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      })
    } catch {
      setFailed(true)
      return
    }

    const mobile = window.matchMedia('(max-width: 760px)').matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.5))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.domElement.setAttribute('aria-hidden', 'true')
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x050506)
    scene.fog = new THREE.Fog(0x050506, 8.5, 26)

    const camera = new THREE.PerspectiveCamera(34, host.clientWidth / host.clientHeight, 0.1, 60)
    camera.position.set(0, 0.3, mobile ? 10.6 : 8.2)
    camera.lookAt(0.9, 0.1, 0)

    const group = new THREE.Group()
    group.position.set(mobile ? 1.35 : 2.05, 0, 0)
    scene.add(group)

    const concrete = new THREE.MeshStandardMaterial({
      color: 0x171619,
      roughness: 0.9,
      metalness: 0.12,
    })
    const monolith = new THREE.Mesh(new THREE.BoxGeometry(1.7, 7.1, 1.1), concrete)
    monolith.position.y = 0.1
    group.add(monolith)

    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(monolith.geometry),
      new THREE.LineBasicMaterial({ color: 0xc9cbd0, transparent: true, opacity: 0.56 }),
    )
    edges.position.copy(monolith.position)
    group.add(edges)

    const seamMaterial = new THREE.MeshBasicMaterial({ color: 0xb51d26 })
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.018, 5.35, 0.02), seamMaterial)
    seam.position.set(-0.44, 0.15, 0.565)
    group.add(seam)

    const crossSeam = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.014, 0.02), seamMaterial)
    crossSeam.position.set(0.05, -1.22, 0.565)
    group.add(crossSeam)

    const ringMaterial = new THREE.MeshStandardMaterial({
      color: 0xd7d9dd,
      roughness: 0.16,
      metalness: 1,
    })
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.32, 0.012, 6, 180), ringMaterial)
    ring.position.set(0, 0.35, -0.1)
    ring.rotation.set(Math.PI * 0.46, 0, -0.14)
    group.add(ring)

    const ringInner = new THREE.Mesh(
      new THREE.TorusGeometry(2.78, 0.007, 5, 160),
      new THREE.MeshStandardMaterial({ color: 0xf0f0f1, roughness: 0.28, metalness: 0.92 }),
    )
    ringInner.position.set(0, 0.35, -0.1)
    ringInner.rotation.set(Math.PI * 0.53, 0.1, 0.22)
    group.add(ringInner)

    const signalRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.52, 0.004, 4, 180),
      new THREE.MeshBasicMaterial({ color: 0x9a171f, transparent: true, opacity: 0.68 }),
    )
    signalRing.position.set(0, 0.35, -0.08)
    signalRing.rotation.set(Math.PI * 0.5, 0.26, 0.16)
    group.add(signalRing)

    const backGlow = new THREE.Mesh(
      new THREE.PlaneGeometry(9.5, 9.5),
      new THREE.MeshBasicMaterial({
        color: 0x6a0b10,
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
      }),
    )
    backGlow.position.set(0.4, 0.3, -3.2)
    group.add(backGlow)

    const fragmentGeometry = new THREE.BoxGeometry(0.05, 0.05, 0.05)
    const fragmentMaterial = new THREE.MeshStandardMaterial({
      color: 0x6f7177,
      roughness: 0.56,
      metalness: 0.58,
    })
    const fragments = new THREE.InstancedMesh(fragmentGeometry, fragmentMaterial, 84)
    const dummy = new THREE.Object3D()
    for (let i = 0; i < 84; i += 1) {
      const radius = 2.9 + Math.random() * 5.4
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      dummy.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) * 0.55,
        radius * Math.sin(phi) * Math.sin(theta) * 0.7 - 0.8,
      )
      dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI)
      const scale = 0.4 + Math.random() * 2.6
      dummy.scale.set(scale, 0.5 + Math.random() * 3.4, scale)
      dummy.updateMatrix()
      fragments.setMatrixAt(i, dummy.matrix)
    }
    fragments.instanceMatrix.needsUpdate = true
    group.add(fragments)

    const dustCount = mobile ? 380 : 850
    const dustGeometry = new THREE.BufferGeometry()
    const dustPositions = new Float32Array(dustCount * 3)
    for (let i = 0; i < dustCount; i += 1) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 18
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 10
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3))
    const dust = new THREE.Points(
      dustGeometry,
      new THREE.PointsMaterial({
        color: 0xd7d9dd,
        size: 0.016,
        transparent: true,
        opacity: 0.44,
        depthWrite: false,
        sizeAttenuation: true,
      }),
    )
    scene.add(dust)

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 40),
      new THREE.MeshStandardMaterial({ color: 0x08080a, roughness: 0.82, metalness: 0.16 }),
    )
    floor.rotation.x = -Math.PI / 2
    floor.position.y = -3.55
    scene.add(floor)

    scene.add(new THREE.HemisphereLight(0xe9e7e4, 0x050506, 0.3))
    scene.add(new THREE.AmbientLight(0xffffff, 0.08))

    const rim = new THREE.DirectionalLight(0xa51b23, 4.2)
    rim.position.set(-5.5, 5.5, 3.5)
    scene.add(rim)

    const fill = new THREE.DirectionalLight(0xd7d9dd, 1.35)
    fill.position.set(4, 1.5, 4)
    scene.add(fill)

    const seamLight = new THREE.PointLight(0xb51d26, 18, 10, 2)
    seamLight.position.set(0.7, 0.5, 2.2)
    scene.add(seamLight)

    const chromeLight = new THREE.PointLight(0xf0f0f1, 7, 8, 2)
    chromeLight.position.set(2.8, 2.8, 2.6)
    scene.add(chromeLight)

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    let scrollProgress = 0
    let visible = true
    let frame = 0

    const onPointerMove = (event: PointerEvent) => {
      pointer.tx = (event.clientX / window.innerWidth) * 2 - 1
      pointer.ty = (event.clientY / window.innerHeight) * 2 - 1
    }

    const onScroll = () => {
      scrollProgress = Math.min(1, Math.max(0, window.scrollY / window.innerHeight))
    }

    const clock = new THREE.Clock()

    const renderFrame = () => {
      frame = 0
      if (!visible || document.hidden) return

      const elapsed = clock.getElapsedTime()
      pointer.x += (pointer.tx - pointer.x) * 0.045
      pointer.y += (pointer.ty - pointer.y) * 0.045

      group.rotation.y = -0.1 + pointer.x * 0.045 + scrollProgress * 0.4
      group.position.y = scrollProgress * -0.9 + Math.sin(elapsed * 0.32) * 0.035

      ring.rotation.z = elapsed * 0.035
      ringInner.rotation.z = -elapsed * 0.024
      signalRing.rotation.z = elapsed * 0.058
      signalRing.rotation.x = Math.PI * 0.5 + Math.sin(elapsed * 0.14) * 0.08
      fragments.rotation.y = elapsed * 0.012
      dust.rotation.y = elapsed * 0.006
      backGlow.scale.setScalar(1 + Math.sin(elapsed * 0.22) * 0.018)

      camera.position.x = pointer.x * 0.18
      camera.position.y = 0.3 - pointer.y * 0.09 - scrollProgress * 1.1
      camera.position.z = (mobile ? 10.6 : 8.2) + scrollProgress * 1.4
      camera.lookAt(0.9, 0.1 - scrollProgress * 0.2, 0)

      renderer.render(scene, camera)
      frame = window.requestAnimationFrame(renderFrame)
    }

    const start = () => {
      if (!frame) frame = window.requestAnimationFrame(renderFrame)
    }

    const resize = () => {
      const width = host.clientWidth
      const height = host.clientHeight
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      if (reduced) renderer.render(scene, camera)
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(host)
    resize()

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
        if (visible && !reduced) start()
      },
      { threshold: 0.01 },
    )
    visibilityObserver.observe(host)

    const onVisibility = () => {
      if (!document.hidden && visible && !reduced) start()
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    onScroll()

    if (reduced) {
      renderer.render(scene, camera)
    } else {
      start()
    }

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVisibility)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()

      scene.traverse((object) => {
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.Points ||
          object instanceof THREE.LineSegments
        ) {
          object.geometry.dispose()
          const material = object.material
          if (Array.isArray(material)) material.forEach((entry) => entry.dispose())
          else material.dispose()
        }
      })

      renderer.dispose()
      if (renderer.domElement.parentElement === host) host.removeChild(renderer.domElement)
    }
  }, [active, reduced])

  return (
    <div className={`hero__canvas ${failed ? 'is-failed' : ''}`} ref={hostRef} aria-hidden="true">
      <div className="hero__fallback">
        <span className="hero__fallback-slab" />
        <span className="hero__fallback-line" />
        <span className="hero__fallback-ring" />
        {failed ? <span className="mono hero__fallback-label">WEBGL OFFLINE / STATIC SURVEY</span> : null}
      </div>
    </div>
  )
}
