import { useEffect, useRef } from 'react'
import { SCENES } from '../engine/atmosphereStops'
import { useScrollAtmosphere } from '../engine/useScrollAtmosphere'

/**
 * Floating vertical chromatic journey indicator along the right viewport edge.
 * Shows live interpolated scroll progress on a 6-stop colour spectrum gradient
 * and lets users jump smoothly to any of the 5 scenes.
 */
export default function ChapterRail() {
  const { atmosphereRef, activeSceneIndex } = useScrollAtmosphere()
  const thumbRef = useRef(null)

  useEffect(() => {
    let rafId = 0
    const tick = () => {
      if (thumbRef.current) {
        const p = atmosphereRef.current.progress
        thumbRef.current.style.top = `${(p * 100).toFixed(2)}%`
      }
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [atmosphereRef])

  const scrollToScene = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <aside
      aria-label="Scroll colour journey"
      className="auren-chapter-rail"
      style={{
        position: 'fixed',
        right: 'clamp(0.75rem, 2.2vw, 1.75rem)',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        gap: '0.85rem',
      }}
    >
      {/* Active chapter readout */}
      <div
        className="auren-glass"
        style={{
          padding: '0.65rem 0.85rem',
          borderRadius: '14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.55rem',
        }}
      >
        {SCENES.map((scene, idx) => {
          const isActive = idx === activeSceneIndex
          return (
            <button
              key={scene.id}
              type="button"
              onClick={() => scrollToScene(`scene-${scene.id}`)}
              title={`${scene.index} ${scene.name} — ${scene.subtitle}`}
              style={{
                background: 'transparent',
                border: 'none',
                padding: '0.18rem 0',
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <span
                style={{
                  width: isActive ? '9px' : '6px',
                  height: isActive ? '9px' : '6px',
                  borderRadius: '999px',
                  background: scene.swatch,
                  border: '1px solid var(--auren-border-strong)',
                  boxShadow: isActive ? `0 0 12px ${scene.swatch}` : 'none',
                  transition: 'all 0.25s ease',
                  flexShrink: 0,
                }}
              />
              <span
                className="font-mono"
                style={{
                  fontSize: '0.66rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: isActive ? 'var(--auren-heading)' : 'var(--auren-text-subtle)',
                  fontWeight: isActive ? 600 : 400,
                  transition: 'color 0.25s ease',
                  whiteSpace: 'nowrap',
                }}
              >
                {scene.index}
              </span>
            </button>
          )
        })}
      </div>

      {/* Continuous Spectrum Track */}
      <div
        style={{
          position: 'relative',
          width: '4px',
          height: '180px',
          borderRadius: '999px',
          background:
            'linear-gradient(180deg, #03045E 0%, #3D2645 16%, #F49CBB 30%, #FBB02D 40%, #89C2D9 54%, #BACDB0 64%, #C9184A 80%, #03045E 100%)',
          boxShadow: '0 0 0 1px var(--auren-border)',
        }}
      >
        <div
          ref={thumbRef}
          style={{
            position: 'absolute',
            left: '50%',
            top: '0%',
            transform: 'translate(-50%, -50%)',
            width: '12px',
            height: '12px',
            borderRadius: '999px',
            background: 'var(--auren-cta-bg)',
            border: '2px solid var(--auren-accent)',
            boxShadow: '0 0 12px var(--auren-accent)',
          }}
        />
      </div>

      <style>{`
        @media (max-width: 1080px) {
          .auren-chapter-rail {
            display: none !important;
          }
        }
      `}</style>
    </aside>
  )
}
