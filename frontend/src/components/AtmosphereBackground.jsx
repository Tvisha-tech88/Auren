import { useEffect, useRef } from 'react'
import { useScrollAtmosphere } from '../engine/useScrollAtmosphere'

/**
 * Fixed full-viewport atmospheric backdrop.
 * Renders continuous scroll-interpolated colour fields, breathing radial orbs,
 * subtle technical hairline grid (emerging in Scene 03 & 04), and delicate vignette.
 */
export default function AtmosphereBackground() {
  const { atmosphereRef, pointerRef } = useScrollAtmosphere()
  const baseRef = useRef(null)
  const orb1Ref = useRef(null)
  const orb2Ref = useRef(null)
  const orb3Ref = useRef(null)
  const gridRef = useRef(null)
  const vignetteRef = useRef(null)

  useEffect(() => {
    let rafId = 0
    const startTime = performance.now()

    const render = (now) => {
      const t = (now - startTime) * 0.00035
      const atm = atmosphereRef.current
      const p = atm.progress
      const px = pointerRef.current.x * 24
      const py = pointerRef.current.y * 18

      if (baseRef.current) {
        baseRef.current.style.backgroundColor = atm.bg
      }

      // Orb positions sweep organically with scroll + gentle ambient drift + pointer parallax
      if (orb1Ref.current) {
        const x1 = 22 + Math.sin(p * Math.PI * 2 + t * 0.8) * 18 + px * 0.5
        const y1 = 24 + Math.cos(p * Math.PI * 1.5 + t * 0.6) * 16 - py * 0.5
        const alpha1 = atm.lightness > 0.55 ? 0.62 : 0.48
        orb1Ref.current.style.background = `radial-gradient(circle at ${x1}% ${y1}%, ${atm.orb1} 0%, transparent 58%)`
        orb1Ref.current.style.opacity = String(alpha1)
      }

      if (orb2Ref.current) {
        const x2 = 76 + Math.cos(p * Math.PI * 2.2 - t * 0.7) * 16 - px * 0.4
        const y2 = 68 + Math.sin(p * Math.PI * 1.8 + t * 0.5) * 18 + py * 0.4
        const alpha2 = atm.lightness > 0.55 ? 0.58 : 0.44
        orb2Ref.current.style.background = `radial-gradient(circle at ${x2}% ${y2}%, ${atm.orb2} 0%, transparent 62%)`
        orb2Ref.current.style.opacity = String(alpha2)
      }

      if (orb3Ref.current) {
        const x3 = 52 + Math.sin(p * Math.PI * 3 + t) * 24 + px * 0.8
        const y3 = 44 + Math.cos(p * Math.PI * 2.4 - t * 0.9) * 20 - py * 0.6
        const alpha3 = atm.lightness > 0.55 ? 0.46 : 0.28
        orb3Ref.current.style.background = `radial-gradient(ellipse 68% 54% at ${x3}% ${y3}%, ${atm.orb3} 0%, transparent 64%)`
        orb3Ref.current.style.opacity = String(alpha3)
      }

      if (gridRef.current) {
        gridRef.current.style.opacity = String(atm.gridOpacity)
        gridRef.current.style.backgroundImage = `
          linear-gradient(to right, ${atm.gridColor} 1px, transparent 1px),
          linear-gradient(to bottom, ${atm.gridColor} 1px, transparent 1px)
        `
      }

      if (vignetteRef.current) {
        const edgeOpacity = atm.lightness > 0.5 ? 0.08 : 0.44
        const edgeColor =
          atm.lightness > 0.5 ? 'rgba(137, 194, 217, 0.24)' : 'rgba(2, 3, 46, 0.78)'
        vignetteRef.current.style.background = `radial-gradient(circle at 50% 50%, transparent 45%, ${edgeColor} 115%)`
        vignetteRef.current.style.opacity = String(edgeOpacity + 0.35)
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => cancelAnimationFrame(rafId)
  }, [atmosphereRef, pointerRef])

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Layer 0: Continuous base colour field */}
      <div
        ref={baseRef}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#020336',
          willChange: 'background-color',
        }}
      />

      {/* Layer 1: Three large evolving radial colour fields */}
      <div
        ref={orb1Ref}
        style={{
          position: 'absolute',
          inset: '-10%',
          filter: 'blur(42px)',
          willChange: 'background, opacity',
        }}
      />
      <div
        ref={orb2Ref}
        style={{
          position: 'absolute',
          inset: '-10%',
          filter: 'blur(52px)',
          willChange: 'background, opacity',
        }}
      />
      <div
        ref={orb3Ref}
        style={{
          position: 'absolute',
          inset: '-10%',
          filter: 'blur(64px)',
          willChange: 'background, opacity',
        }}
      />

      {/* Layer 2: Scientific hairline coordinate grid (emerges in Intelligence & Prediction) */}
      <div
        ref={gridRef}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 50%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 50%, black 35%, transparent 100%)',
          willChange: 'opacity',
        }}
      />

      {/* Layer 3: Subtle organic grain texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.032,
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.6) 0.5px, transparent 0.5px)',
          backgroundSize: '3px 3px',
          mixBlendMode: 'overlay',
        }}
      />

      {/* Layer 4: Adaptive perimeter vignette */}
      <div
        ref={vignetteRef}
        style={{
          position: 'absolute',
          inset: 0,
        }}
      />
    </div>
  )
}
