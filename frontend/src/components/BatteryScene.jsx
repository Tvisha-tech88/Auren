import { Component, useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { useScrollAtmosphere } from '../engine/useScrollAtmosphere'

/**
 * Generates a helical 3D curve for the internal ionic energy conduits.
 */
function createHelixGeometry(radius, height, turns, tubeRadius, phaseOffset = 0) {
  const points = []
  const segments = 120
  for (let i = 0; i <= segments; i++) {
    const t = i / segments
    const angle = t * Math.PI * 2 * turns + phaseOffset
    const y = (t - 0.5) * height
    points.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius))
  }
  const curve = new THREE.CatmullRomCurve3(points)
  return new THREE.TubeGeometry(curve, 120, tubeRadius, 8, false)
}

function BatteryRig() {
  const { atmosphereRef, pointerRef } = useScrollAtmosphere()
  const { viewport } = useThree()
  const isCompact = viewport.width < 6.5

  const rootRef = useRef()
  const coreSegmentsRef = useRef([])
  const outerGlassMatRef = useRef()
  const wireframeMatRef = useRef()
  const metalMatRef = useRef()
  const helixMat1Ref = useRef()
  const helixMat2Ref = useRef()
  const ring1Ref = useRef()
  const ring2Ref = useRef()
  const ring3Ref = useRef()
  const ringMat1Ref = useRef()
  const ringMat2Ref = useRef()
  const ringMat3Ref = useRef()
  const particlesRef = useRef()
  const particleMatRef = useRef()

  const keyLightRef = useRef()
  const fillLightRef = useRef()
  const rimLightRef = useRef()
  const coreLightRef = useRef()

  const helixGeo1 = useMemo(() => createHelixGeometry(0.46, 2.05, 2.8, 0.022, 0), [])
  const helixGeo2 = useMemo(() => createHelixGeometry(0.46, 2.05, 2.8, 0.018, Math.PI), [])

  // Orbital energy particles (deterministic seeded layout for pure render)
  const particleCount = 340
  const { particlePositions, particleSeeds } = useMemo(() => {
    const seeded = (seed) => {
      const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
      return x - Math.floor(x)
    }
    const pos = new Float32Array(particleCount * 3)
    const seeds = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 * 7 + seeded(i + 1) * 0.5
      const r = 1.05 + seeded(i + 101) * 1.95
      const y = (seeded(i + 201) - 0.5) * 4.4
      pos[i * 3] = Math.cos(angle) * r
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = Math.sin(angle) * r
      seeds[i * 3] = angle
      seeds[i * 3 + 1] = r
      seeds[i * 3 + 2] = 0.35 + seeded(i + 301) * 0.9
    }
    return { particlePositions: pos, particleSeeds: seeds }
  }, [])

  useEffect(() => {
    return () => {
      helixGeo1.dispose()
      helixGeo2.dispose()
    }
  }, [helixGeo1, helixGeo2])

  const tmpColorA = useMemo(() => new THREE.Color(), [])
  const tmpColorB = useMemo(() => new THREE.Color(), [])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const atm = atmosphereRef.current
    const p = atm.progress
    const px = pointerRef.current.x
    const py = pointerRef.current.y

    // 1. Scroll-driven choreography (position, scale, tilt)
    // Scene 01 (0.00): slightly right; Scene 02 (0.28): left; Scene 03 (0.48): right;
    // Scene 04 (0.72): left; Scene 05 (0.95): hero center.
    let targetX = 0
    if (!isCompact) {
      if (p < 0.18) {
        const u = p / 0.18
        targetX = THREE.MathUtils.lerp(1.45, -1.55, THREE.MathUtils.smoothstep(u, 0.35, 1))
      } else if (p < 0.38) {
        const u = (p - 0.18) / 0.2
        targetX = THREE.MathUtils.lerp(-1.55, 1.75, THREE.MathUtils.smoothstep(u, 0.35, 1))
      } else if (p < 0.62) {
        const u = (p - 0.38) / 0.24
        targetX = THREE.MathUtils.lerp(1.75, -1.6, THREE.MathUtils.smoothstep(u, 0.45, 1))
      } else if (p < 0.84) {
        const u = (p - 0.62) / 0.22
        targetX = THREE.MathUtils.lerp(-1.6, 0.0, THREE.MathUtils.smoothstep(u, 0.45, 1))
      } else {
        targetX = 0.0
      }
    } else {
      targetX = 0.0
    }

    const targetY =
      (isCompact ? 0.45 : 0.0) +
      Math.sin(t * 0.9) * 0.09 +
      py * 0.14 +
      (p > 0.85 ? -0.15 : 0)

    const targetScale = isCompact
      ? 0.72
      : p > 0.85
        ? THREE.MathUtils.lerp(0.95, 1.08, (p - 0.85) / 0.15)
        : 0.96

    if (rootRef.current) {
      const damp = 1 - Math.exp(-delta * 5)
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, damp)
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, damp)
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, damp)
      )

      // Continuous sculptural rotation tied to scroll + idle spin + subtle mouse lean
      const scrollSpin = p * Math.PI * 3.4
      const targetRotY = scrollSpin + t * 0.22 + px * 0.35
      const targetRotX = Math.sin(p * Math.PI * 2.5) * 0.24 + py * 0.18
      const targetRotZ = Math.cos(p * Math.PI * 2.0) * 0.14 - px * 0.1

      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, targetRotY, damp)
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetRotX, damp)
      rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, targetRotZ, damp)
    }

    // 2. Adaptive Materials for Dark & Light Environments
    if (outerGlassMatRef.current) {
      outerGlassMatRef.current.color.set(atm.batteryShell)
      outerGlassMatRef.current.opacity = atm.batteryOpacity
      outerGlassMatRef.current.roughness = THREE.MathUtils.lerp(0.12, 0.08, atm.lightness)
      outerGlassMatRef.current.iridescence = THREE.MathUtils.lerp(0.95, 0.65, atm.lightness)
      outerGlassMatRef.current.clearcoat = 1.0
    }

    if (wireframeMatRef.current) {
      wireframeMatRef.current.color.set(atm.batteryCore)
      // Structural holographic lattice sharpens in analytical Scene 03/04 light modes
      wireframeMatRef.current.opacity = THREE.MathUtils.lerp(0.14, 0.34, atm.lightness)
    }

    if (metalMatRef.current) {
      metalMatRef.current.color.set(atm.batteryMetal)
      metalMatRef.current.metalness = THREE.MathUtils.lerp(0.88, 0.78, atm.lightness)
      metalMatRef.current.roughness = THREE.MathUtils.lerp(0.24, 0.18, atm.lightness)
    }

    if (helixMat1Ref.current) {
      helixMat1Ref.current.color.set(atm.batteryCore)
      helixMat1Ref.current.emissive.set(atm.batteryCore)
      helixMat1Ref.current.emissiveIntensity = atm.batteryEmissive * 1.15
    }

    if (helixMat2Ref.current) {
      helixMat2Ref.current.color.set(atm.batterySecondary)
      helixMat2Ref.current.emissive.set(atm.batterySecondary)
      helixMat2Ref.current.emissiveIntensity = atm.batteryEmissive * 1.05
    }

    // 3. Internal Segmented Energy Cells (Cosmic Pink -> Solar Gold wave + subtle Crimson lower threshold in Prediction)
    tmpColorA.set(atm.batteryCore)
    tmpColorB.set(atm.batterySecondary)
    const crimsonBlend =
      p > 0.6 && p < 0.86 ? Math.sin(((p - 0.6) / 0.26) * Math.PI) * 0.55 : 0.12
    coreSegmentsRef.current.forEach((mesh, idx) => {
      if (!mesh) return
      const ratio = idx / 7
      const wave = 0.5 + 0.5 * Math.sin(t * 2.4 - idx * 0.65 + p * 6)
      const mat = mesh.material
      mat.color.copy(tmpColorA).lerp(tmpColorB, ratio)
      if (idx < 2) {
        mat.color.lerp(new THREE.Color(atm.batteryCrimson), crimsonBlend)
      }
      mat.emissive.copy(mat.color)
      mat.emissiveIntensity = atm.batteryEmissive * (0.65 + wave * 0.72)
      mat.opacity = THREE.MathUtils.lerp(0.76, 0.92, atm.lightness)
      const pulseScale = 0.96 + wave * 0.05
      mesh.scale.set(pulseScale, 1, pulseScale)
    })

    // 4. Holographic Orbital Rings (Atmospheric Blue & Cosmic Pink/Gold reticles)
    const analyticalSpread = Math.sin(Math.max(0, Math.min(1, (p - 0.25) / 0.55)) * Math.PI)
    if (ring1Ref.current && ringMat1Ref.current) {
      ring1Ref.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.4 + p * 3) * 0.35
      ring1Ref.current.rotation.y = t * 0.3
      ring1Ref.current.scale.setScalar(1 + analyticalSpread * 0.18)
      ringMat1Ref.current.color.set(atm.lightness > 0.55 ? '#03045E' : '#89C2D9')
      ringMat1Ref.current.opacity = THREE.MathUtils.lerp(0.45, 0.6, atm.lightness)
    }
    if (ring2Ref.current && ringMat2Ref.current) {
      ring2Ref.current.rotation.x = Math.PI / 3 + Math.cos(t * 0.35 + p * 2.5) * 0.4
      ring2Ref.current.rotation.z = -t * 0.25
      ring2Ref.current.scale.setScalar(1 + analyticalSpread * 0.26)
      ringMat2Ref.current.color.set(atm.batterySecondary)
      ringMat2Ref.current.opacity = THREE.MathUtils.lerp(0.42, 0.62, atm.lightness)
    }
    if (ring3Ref.current && ringMat3Ref.current) {
      ring3Ref.current.rotation.y = -t * 0.18 + p * 2.0
      ring3Ref.current.rotation.x = Math.PI * 0.42
      ring3Ref.current.scale.setScalar(1 + analyticalSpread * 0.32)
      ringMat3Ref.current.color.set(atm.batteryCrimson)
      ringMat3Ref.current.opacity = 0.22 + analyticalSpread * 0.26
    }

    // 5. Atmospheric Particles Orbiting the Battery
    if (particlesRef.current && particleMatRef.current) {
      const posAttr = particlesRef.current.geometry.attributes.position
      for (let i = 0; i < particleCount; i++) {
        const baseAngle = particleSeeds[i * 3]
        const radius = particleSeeds[i * 3 + 1]
        const speed = particleSeeds[i * 3 + 2]
        const angle = baseAngle + t * 0.18 * speed + p * 2.4
        const yIdx = i * 3 + 1
        let y = posAttr.array[yIdx] + delta * 0.22 * speed
        if (y > 2.2) y = -2.2
        posAttr.array[i * 3] = Math.cos(angle) * radius
        posAttr.array[yIdx] = y
        posAttr.array[i * 3 + 2] = Math.sin(angle) * radius
      }
      posAttr.needsUpdate = true
      particleMatRef.current.color.set(atm.particleColor)
      particleMatRef.current.opacity = atm.particleOpacity
      particleMatRef.current.size = THREE.MathUtils.lerp(0.036, 0.044, atm.lightness)
    }

    // 6. Scroll-Interpolated 3-Point & Core Lighting
    if (keyLightRef.current) {
      keyLightRef.current.color.set(atm.lightKey)
      keyLightRef.current.intensity = THREE.MathUtils.lerp(2.4, 3.2, atm.lightness)
    }
    if (fillLightRef.current) {
      fillLightRef.current.color.set(atm.lightFill)
      fillLightRef.current.intensity = THREE.MathUtils.lerp(1.5, 2.2, atm.lightness)
    }
    if (rimLightRef.current) {
      rimLightRef.current.color.set(atm.lightRim)
      rimLightRef.current.intensity = THREE.MathUtils.lerp(2.8, 2.0, atm.lightness)
    }
    if (coreLightRef.current) {
      coreLightRef.current.color.set(atm.batteryCore)
      coreLightRef.current.intensity = THREE.MathUtils.lerp(3.2, 1.4, atm.lightness)
    }
  })

  const segmentHeights = [-0.88, -0.63, -0.38, -0.13, 0.12, 0.37, 0.62, 0.87]

  return (
    <>
      <ambientLight intensity={0.48} />
      <directionalLight ref={keyLightRef} position={[4, 5, 4]} intensity={2.6} />
      <directionalLight ref={fillLightRef} position={[-5, -2, 3]} intensity={1.6} />
      <pointLight ref={rimLightRef} position={[-3.5, 3, -3.5]} intensity={2.6} distance={14} />

      {/* Studio Environment Reflections: Atmospheric Blue & Sage/Pink Glass Sheen */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[4, 3, 4]}
          scale={[6, 8, 1]}
          color="#89C2D9"
        />
        <Lightformer
          form="rect"
          intensity={1.7}
          position={[-5, 1, -2]}
          scale={[5, 6, 1]}
          color="#BACDB0"
        />
        <Lightformer
          form="ring"
          intensity={1.8}
          position={[0, 5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[6, 6, 1]}
          color="#F49CBB"
        />
      </Environment>

      <group ref={rootRef} position={[0, 0, 0]}>
        {/* Internal Core Light */}
        <pointLight ref={coreLightRef} position={[0, 0, 0]} intensity={2.8} distance={5} />

        {/* Outer Faceted Holographic Glass Cylinder */}
        <mesh>
          <cylinderGeometry args={[0.74, 0.74, 2.32, 32, 1, false]} />
          <meshPhysicalMaterial
            ref={outerGlassMatRef}
            color="#2A184E"
            transparent
            opacity={0.35}
            roughness={0.1}
            metalness={0.08}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.9}
            iridescenceIOR={1.45}
            depthWrite={false}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Fine Holographic Wireframe Cage (Sharpens in analytical light scenes) */}
        <mesh>
          <cylinderGeometry args={[0.758, 0.758, 2.34, 16, 6, true]} />
          <meshBasicMaterial
            ref={wireframeMatRef}
            color="#89C2D9"
            wireframe
            transparent
            opacity={0.18}
          />
        </mesh>

        {/* Precision Top & Bottom Electrode Caps */}
        <group position={[0, 1.24, 0]}>
          <mesh>
            <cylinderGeometry args={[0.76, 0.78, 0.16, 36]} />
            <meshStandardMaterial ref={metalMatRef} color="#52456B" metalness={0.85} roughness={0.2} />
          </mesh>
          {/* Positive Terminal Crown */}
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[0.28, 0.34, 0.18, 32]} />
            <meshStandardMaterial color="#89C2D9" metalness={0.88} roughness={0.18} />
          </mesh>
          {/* Subtle Energy Crimson Crown Ring */}
          <mesh position={[0, 0.27, 0]}>
            <torusGeometry args={[0.2, 0.024, 12, 32]} />
            <meshBasicMaterial color="#C9184A" transparent opacity={0.9} />
          </mesh>
        </group>

        <group position={[0, -1.24, 0]}>
          <mesh>
            <cylinderGeometry args={[0.78, 0.76, 0.16, 36]} />
            <meshStandardMaterial color="#3D2645" metalness={0.85} roughness={0.24} />
          </mesh>
          <mesh position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.62, 0.56, 0.06, 32]} />
            <meshStandardMaterial color="#03045E" metalness={0.88} roughness={0.22} />
          </mesh>
        </group>

        {/* 4 Vertical Structural Busbars */}
        {[0, 1, 2, 3].map((i) => {
          const angle = (i * Math.PI) / 2 + Math.PI / 4
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 0.77, 0, Math.sin(angle) * 0.77]}
            >
              <cylinderGeometry args={[0.02, 0.02, 2.38, 12]} />
              <meshStandardMaterial color="#89C2D9" metalness={0.85} roughness={0.22} />
            </mesh>
          )
        })}

        {/* Central Solid Quantum/Electrolyte Axis */}
        <mesh>
          <cylinderGeometry args={[0.08, 0.08, 2.15, 20]} />
          <meshStandardMaterial
            color="#F49CBB"
            emissive="#FBB02D"
            emissiveIntensity={0.65}
            metalness={0.3}
            roughness={0.2}
          />
        </mesh>

        {/* 8 Segmented Illuminated Energy Disks */}
        {segmentHeights.map((y, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              coreSegmentsRef.current[idx] = el
            }}
            position={[0, y, 0]}
          >
            <cylinderGeometry args={[0.38, 0.38, 0.15, 28]} />
            <meshStandardMaterial
              color="#F49CBB"
              emissive="#F49CBB"
              emissiveIntensity={1.35}
              transparent
              opacity={0.82}
              roughness={0.2}
              metalness={0.25}
            />
          </mesh>
        ))}

        {/* Twin Helical Ionic Energy Conduits (Cosmic Pink & Solar Gold) */}
        <mesh geometry={helixGeo1}>
          <meshStandardMaterial
            ref={helixMat1Ref}
            color="#F49CBB"
            emissive="#F49CBB"
            emissiveIntensity={1.5}
            roughness={0.2}
          />
        </mesh>
        <mesh geometry={helixGeo2}>
          <meshStandardMaterial
            ref={helixMat2Ref}
            color="#FBB02D"
            emissive="#FBB02D"
            emissiveIntensity={1.4}
            roughness={0.2}
          />
        </mesh>

        {/* Orbital Holographic Reticle Rings */}
        <mesh ref={ring1Ref}>
          <torusGeometry args={[1.18, 0.012, 12, 96]} />
          <meshBasicMaterial ref={ringMat1Ref} color="#89C2D9" transparent opacity={0.5} />
        </mesh>
        <mesh ref={ring2Ref}>
          <torusGeometry args={[1.42, 0.009, 12, 96]} />
          <meshBasicMaterial ref={ringMat2Ref} color="#FBB02D" transparent opacity={0.42} />
        </mesh>
        <mesh ref={ring3Ref}>
          <torusGeometry args={[1.66, 0.007, 10, 96]} />
          <meshBasicMaterial ref={ringMat3Ref} color="#C9184A" transparent opacity={0.28} />
        </mesh>

        {/* Orbiting Energy Particles */}
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particleCount}
              array={particlePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial
            ref={particleMatRef}
            size={0.038}
            color="#F49CBB"
            transparent
            opacity={0.78}
            sizeAttenuation
            depthWrite={false}
          />
        </points>
      </group>
    </>
  )
}

class WebGLBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) {
      return null
    }
    return this.props.children
  }
}

export default function BatteryScene() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
      }}
    >
      <WebGLBoundary>
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.15, 5.4], fov: 42 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        >
          <BatteryRig />
        </Canvas>
      </WebGLBoundary>
    </div>
  )
}
