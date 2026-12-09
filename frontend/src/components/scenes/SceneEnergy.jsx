import { motion } from 'framer-motion'
import { Flame, Waves, Zap } from 'lucide-react'

const ENERGY_CARDS = [
  {
    icon: Zap,
    tag: 'Voltage Envelope',
    metric: '4.19V → 2.61V',
    detail:
      'Subtle sag in discharge plateau voltage reveals internal impedance growth long before capacity collapse.',
    spark: [92, 88, 84, 79, 73, 68, 62, 57],
  },
  {
    icon: Flame,
    tag: 'Thermal Gradient',
    metric: '32.6°C → 39.0°C',
    detail:
      'Peak cell surface temperature rise captures exothermic stress across sustained high-C discharge cycles.',
    spark: [32, 34, 35, 37, 39, 38, 36, 35],
  },
  {
    icon: Waves,
    tag: 'Discharge Kinetics',
    metric: '3,690s → 2,840s',
    detail:
      'Duration compression tracks usable coulombic capacity as active lithium ions are gradually immobilized.',
    spark: [98, 95, 91, 87, 83, 79, 74, 70],
  },
]

export default function SceneEnergy() {
  return (
    <section
      id="scene-energy"
      style={{
        minHeight: '125vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        padding: '8rem clamp(1.5rem, 6vw, 5rem)',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          width: '100%',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 0.85fr) minmax(0, 1.15fr)',
          alignItems: 'center',
          gap: '3.5rem',
        }}
        className="scene-grid-responsive"
      >
        {/* Left spacer frames the floating 3D holographic battery */}
        <div style={{ minHeight: '320px' }} />

        {/* Right Editorial Content emerging into luminous lavender / pale lilac */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'relative', zIndex: 4 }}
        >
          <div className="auren-pill" style={{ marginBottom: '1.4rem' }}>
            <span>Scene 02 · Energy Awakening</span>
          </div>

          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2.2rem, 4.6vw, 3.85rem)',
              fontWeight: 700,
              lineHeight: 1.04,
              marginBottom: '1.35rem',
            }}
          >
            Light emerges from
            <br />
            every ionic pulse.
          </h2>

          <p
            style={{
              fontSize: '1.08rem',
              lineHeight: 1.7,
              color: 'var(--auren-text-muted)',
              maxWidth: '560px',
              marginBottom: '2.2rem',
            }}
          >
            As deep plum opens into cosmic pink and solar gold light, raw electrochemical flux
            becomes legible. AUREN listens to voltage curvature, current variance, and thermal
            dissipation across every cycle.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {ENERGY_CARDS.map((card, i) => {
              const Icon = card.icon
              return (
                <motion.div
                  key={card.tag}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="auren-glass"
                  style={{
                    padding: '1.25rem 1.4rem',
                    borderRadius: '20px',
                    display: 'grid',
                    gridTemplateColumns: 'auto 1fr auto',
                    alignItems: 'center',
                    gap: '1.15rem',
                  }}
                >
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '14px',
                      background: 'var(--auren-accent-soft)',
                      border: '1px solid var(--auren-border-strong)',
                      display: 'grid',
                      placeItems: 'center',
                      color: 'var(--auren-accent)',
                    }}
                  >
                    <Icon size={20} />
                  </div>

                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: '0.75rem',
                        flexWrap: 'wrap',
                        marginBottom: '0.3rem',
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 700,
                          fontSize: '1rem',
                          color: 'var(--auren-heading)',
                        }}
                      >
                        {card.tag}
                      </span>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: '0.78rem',
                          color: 'var(--auren-accent)',
                          fontWeight: 600,
                        }}
                      >
                        {card.metric}
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: '0.88rem',
                        lineHeight: 1.55,
                        color: 'var(--auren-text-muted)',
                      }}
                    >
                      {card.detail}
                    </p>
                  </div>

                  {/* Mini waveform bar indicator */}
                  <div
                    aria-hidden="true"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-end',
                      gap: '3px',
                      height: '32px',
                    }}
                  >
                    {card.spark.map((val, idx) => (
                      <span
                        key={idx}
                        style={{
                          width: '4px',
                          height: `${Math.max(25, val * 0.32)}px`,
                          borderRadius: '999px',
                          background:
                            idx % 2 === 0 ? 'var(--auren-accent)' : 'var(--auren-accent-2)',
                          opacity: 0.45 + (idx / card.spark.length) * 0.55,
                        }}
                      />
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
