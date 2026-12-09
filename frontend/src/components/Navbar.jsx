import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Activity } from 'lucide-react'
import { SCENES } from '../engine/atmosphereStops'
import { useScrollAtmosphere } from '../engine/useScrollAtmosphere'

export default function Navbar() {
  const { activeSceneIndex } = useScrollAtmosphere()
  const location = useLocation()
  const isDashboard = location.pathname === '/dashboard'

  const scrollToScene = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '1.1rem clamp(1.25rem, 4vw, 3rem)',
        pointerEvents: 'none',
      }}
    >
      <div
        className="auren-glass"
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          borderRadius: '9999px',
          padding: '0.65rem 0.75rem 0.65rem 1.35rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          pointerEvents: 'auto',
        }}
      >
        {/* Brand Wordmark */}
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
            textDecoration: 'none',
            color: 'var(--auren-heading)',
          }}
        >
          <span
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, var(--auren-accent), var(--auren-accent-2))',
              boxShadow: '0 0 14px var(--auren-accent)',
            }}
          />
          <span
            className="font-display"
            style={{
              fontSize: '1.05rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
            }}
          >
            AUREN
          </span>
        </Link>

        {/* Chapter Links (Experience Route) */}
        {!isDashboard ? (
          <nav
            aria-label="Atmosphere Chapters"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem',
            }}
            className="hidden-mobile-nav"
          >
            {SCENES.map((scene, idx) => {
              const isActive = idx === activeSceneIndex
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => scrollToScene(`scene-${scene.id}`)}
                  style={{
                    background: isActive ? 'var(--auren-accent-soft)' : 'transparent',
                    border: isActive
                      ? '1px solid var(--auren-border-strong)'
                      : '1px solid transparent',
                    color: isActive ? 'var(--auren-heading)' : 'var(--auren-text-muted)',
                    borderRadius: '9999px',
                    padding: '0.38rem 0.85rem',
                    fontSize: '0.76rem',
                    fontFamily: 'var(--font-mono)',
                    letterSpacing: '0.06em',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.4rem',
                  }}
                >
                  <span style={{ opacity: 0.65 }}>{scene.index}</span>
                  <span>{scene.name}</span>
                </button>
              )
            })}
          </nav>
        ) : (
          <div
            className="font-mono"
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              color: 'var(--auren-text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <Activity size={14} style={{ color: 'var(--auren-accent-2)' }} />
            SOH INTELLIGENCE CONSOLE
          </div>
        )}

        {/* Right CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          {isDashboard ? (
            <Link to="/" className="auren-btn-secondary" style={{ padding: '0.55rem 1.15rem', fontSize: '0.82rem' }}>
              Return to Experience
            </Link>
          ) : (
            <Link
              to="/dashboard"
              className="auren-btn-primary"
              style={{ padding: '0.55rem 1.2rem', fontSize: '0.82rem' }}
            >
              <span>Dashboard</span>
              <ArrowUpRight size={15} />
            </Link>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .hidden-mobile-nav {
            display: none !important;
          }
        }
      `}</style>
    </header>
  )
}
