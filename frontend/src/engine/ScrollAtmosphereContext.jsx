import { useEffect, useRef, useState } from 'react'
import { evaluateAtmosphere, getActiveSceneIndex } from './atmosphereStops'
import { ScrollAtmosphereContext } from './useScrollAtmosphere'

/**
 * Provides smooth scroll progress (0..1) and real-time interpolated atmosphere
 * state via a ref (for 60fps Three.js / canvas reads without React re-renders)
 * plus throttled activeScene state for UI indicators.
 * Also drives CSS custom properties on document.documentElement at 60fps.
 */
export function ScrollAtmosphereProvider({ children }) {
  const atmosphereRef = useRef(evaluateAtmosphere(0))
  const scrollTargetRef = useRef(0)
  const scrollSmoothRef = useRef(0)
  const pointerRef = useRef({ x: 0, y: 0 })
  const [activeSceneIndex, setActiveSceneIndex] = useState(0)

  useEffect(() => {
    const updateTarget = () => {
      const doc = document.documentElement
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight)
      scrollTargetRef.current = Math.max(0, Math.min(1, window.scrollY / maxScroll))
    }

    const handlePointer = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    updateTarget()
    window.addEventListener('scroll', updateTarget, { passive: true })
    window.addEventListener('resize', updateTarget, { passive: true })
    window.addEventListener('pointermove', handlePointer, { passive: true })

    let rafId = 0
    let lastSceneIdx = 0

    const tick = () => {
      const target = scrollTargetRef.current
      const current = scrollSmoothRef.current
      const next = current + (target - current) * 0.1
      scrollSmoothRef.current = Math.abs(target - next) < 0.0001 ? target : next

      const atm = evaluateAtmosphere(scrollSmoothRef.current)
      atmosphereRef.current = atm

      const root = document.documentElement.style
      root.setProperty('--auren-bg', atm.bg)
      root.setProperty('--auren-text', atm.text)
      root.setProperty('--auren-heading', atm.heading)
      root.setProperty('--auren-text-muted', atm.muted)
      root.setProperty('--auren-text-subtle', atm.subtle)
      root.setProperty('--auren-accent', atm.accent)
      root.setProperty('--auren-accent-2', atm.accent2)
      root.setProperty('--auren-warning', atm.warning)
      root.setProperty('--auren-accent-soft', atm.accentSoft)
      root.setProperty('--auren-surface', atm.surface)
      root.setProperty('--auren-surface-strong', atm.surfaceStrong)
      root.setProperty('--auren-border', atm.border)
      root.setProperty('--auren-border-strong', atm.borderStrong)
      root.setProperty('--auren-cta-bg', atm.ctaBg)
      root.setProperty('--auren-cta-text', atm.ctaText)
      root.setProperty(
        '--auren-shadow',
        `0 24px 60px -18px rgba(10, 8, 28, ${atm.shadowAlpha.toFixed(3)})`
      )
      root.setProperty('--auren-grid-opacity', atm.gridOpacity.toFixed(3))
      root.setProperty('--auren-grid-color', atm.gridColor)
      root.setProperty('--auren-lightness', atm.lightness.toFixed(3))

      const sceneIdx = getActiveSceneIndex(scrollSmoothRef.current)
      if (sceneIdx !== lastSceneIdx) {
        lastSceneIdx = sceneIdx
        setActiveSceneIndex(sceneIdx)
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', updateTarget)
      window.removeEventListener('resize', updateTarget)
      window.removeEventListener('pointermove', handlePointer)
    }
  }, [])

  return (
    <ScrollAtmosphereContext.Provider
      value={{ atmosphereRef, scrollSmoothRef, pointerRef, activeSceneIndex }}
    >
      {children}
    </ScrollAtmosphereContext.Provider>
  )
}
