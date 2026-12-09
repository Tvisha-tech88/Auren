import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, RotateCcw } from 'lucide-react'

export default function SceneFuture() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section
      id="scene-future"
      style={{
        minHeight: '115vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        alignItems: 'center',
        textAlign: 'center',
        position: 'relative',
        padding: '9rem clamp(1.5rem, 6vw, 5rem) 4rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        style={{
          maxWidth: '860px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 4,
        }}
      >
        <div className="auren-pill" style={{ marginBottom: '1.6rem' }}>
          <span>Scene 05 · The Future</span>
        </div>

        <h2
          className="font-display"
          style={{
            fontSize: 'clamp(3rem, 7.2vw, 6.2rem)',
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: '-0.04em',
            marginBottom: '1.65rem',
          }}
        >
          Predictive clarity
          <br />
          <span
            style={{
              background:
                'linear-gradient(105deg, #F49CBB 6%, #FBB02D 42%, #89C2D9 76%, #BACDB0 98%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            for every cell alive.
          </span>
        </h2>

        <p
          style={{
            fontSize: 'clamp(1.05rem, 1.55vw, 1.24rem)',
            lineHeight: 1.7,
            color: 'var(--auren-text-muted)',
            maxWidth: '640px',
            margin: '0 auto 2.5rem',
          }}
        >
          AUREN unites high-precision State-of-Health modeling, TreeSHAP interpretability, and
          atmospheric telemetry into one living intelligence system. Step directly into the
          interactive console to test live cell telemetry.
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <Link to="/dashboard" className="auren-btn-primary">
            <span>Launch Intelligence Dashboard</span>
            <ArrowUpRight size={17} />
          </Link>

          <button type="button" onClick={scrollToTop} className="auren-btn-secondary">
            <RotateCcw size={15} />
            <span>Replay Colour Journey</span>
          </button>
        </div>
      </motion.div>

      {/* Bottom Editorial Statement Footer */}
      <footer
        style={{
          width: '100%',
          maxWidth: '1240px',
          marginTop: '14rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid var(--auren-border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          position: 'relative',
          zIndex: 4,
        }}
      >
        <span
          className="font-display"
          style={{ fontWeight: 700, letterSpacing: '0.14em', fontSize: '0.9rem' }}
        >
          AUREN · BATTERY INTELLIGENCE
        </span>
        <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--auren-text-subtle)' }}>
          ORIGIN → ENERGY → INTELLIGENCE → PREDICTION → FUTURE
        </span>
      </footer>
    </section>
  )
}
