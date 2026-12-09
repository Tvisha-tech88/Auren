import { motion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'

export default function SceneOrigin() {
  const scrollNext = () => {
    const el = document.getElementById('scene-energy')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="scene-origin"
      style={{
        minHeight: '115vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        padding: '7rem clamp(1.5rem, 6vw, 5rem) 5rem',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          width: '100%',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.85fr)',
          alignItems: 'center',
          gap: '3rem',
        }}
        className="scene-grid-responsive"
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'relative', zIndex: 4 }}
        >
          <div className="auren-pill" style={{ marginBottom: '1.75rem' }}>
            <Sparkles size={13} style={{ color: 'var(--auren-accent)' }} />
            <span>Scene 01 · The Origin</span>
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.85rem, 6.2vw, 5.4rem)',
              fontWeight: 700,
              lineHeight: 0.98,
              marginBottom: '1.6rem',
            }}
          >
            Inside every cell,
            <br />
            <span
              style={{
                background:
                  'linear-gradient(110deg, var(--auren-heading) 10%, #F49CBB 52%, #FBB02D 96%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              time leaves a signal.
            </span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(1.02rem, 1.45vw, 1.2rem)',
              lineHeight: 1.65,
              color: 'var(--auren-text-muted)',
              maxWidth: '540px',
              marginBottom: '2.4rem',
            }}
          >
            AUREN transforms invisible electrochemical fatigue into luminous, explainable foresight.
            Scroll through five evolving atmospheres—from midnight navy and deep plum to atmospheric
            blue and sage—as the cell reveals its hidden health.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
            <button type="button" onClick={scrollNext} className="auren-btn-primary">
              <span>Begin the Journey</span>
              <ArrowDown size={16} />
            </button>
            <div
              className="auren-glass"
              style={{
                padding: '0.7rem 1.15rem',
                borderRadius: '9999px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '999px',
                  background: '#FBB02D',
                  boxShadow: '0 0 12px #FBB02D',
                }}
              />
              <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--auren-text-muted)' }}>
                13 TELEMETRY SIGNALS · LIVE SOH ENGINE
              </span>
            </div>
          </div>

          {/* Floating telemetry whisper cards */}
          <div
            style={{
              marginTop: '3.2rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '0.9rem',
              maxWidth: '560px',
            }}
            className="hero-stats-grid"
          >
            {[
              { label: 'Architecture', value: 'XGBoost + SHAP' },
              { label: 'Cell Chemistry', value: 'Li-Ion 18650' },
              { label: 'Horizon', value: 'Cycle 01 → 168+' },
            ].map((item) => (
              <div
                key={item.label}
                className="auren-glass"
                style={{
                  padding: '0.95rem 1rem',
                  borderRadius: '16px',
                }}
              >
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.66rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.09em',
                    color: 'var(--auren-text-subtle)',
                    marginBottom: '0.35rem',
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    color: 'var(--auren-heading)',
                  }}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right spacer column where 3D holographic battery floats */}
        <div style={{ minHeight: '340px' }} />
      </div>

      <style>{`
        @media (max-width: 900px) {
          .scene-grid-responsive {
            grid-template-columns: 1fr !important;
          }
          .hero-stats-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
