import { useState } from 'react'
import { motion } from 'framer-motion'
import { Cpu, Layers, ShieldCheck } from 'lucide-react'
import { BATTERY_PROFILES } from '../../data/aurenTelemetry'

export default function SceneIntelligence() {
  const [selectedId, setSelectedId] = useState('B0005')
  const profile = BATTERY_PROFILES[selectedId]

  return (
    <section
      id="scene-intelligence"
      style={{
        minHeight: '130vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        padding: '8.5rem clamp(1.5rem, 6vw, 5rem)',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          width: '100%',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
          alignItems: 'center',
          gap: '3.5rem',
        }}
        className="scene-grid-responsive"
      >
        {/* Left Pearl-White Analytical Telemetry & SHAP Surface */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'relative', zIndex: 4 }}
        >
          <div className="auren-pill" style={{ marginBottom: '1.4rem' }}>
            <Cpu size={13} style={{ color: 'var(--auren-accent-2)' }} />
            <span>Scene 03 · Daylight Intelligence</span>
          </div>

          <h2
            className="font-display"
            style={{
              fontSize: 'clamp(2.3rem, 4.7vw, 4rem)',
              fontWeight: 700,
              lineHeight: 1.03,
              marginBottom: '1.35rem',
            }}
          >
            Clarity in every
            <br />
            measured feature.
          </h2>

          <p
            style={{
              fontSize: '1.06rem',
              lineHeight: 1.7,
              color: 'var(--auren-text-muted)',
              maxWidth: '580px',
              marginBottom: '2rem',
            }}
          >
            Stepping into atmospheric blue and sage clarity, AUREN decomposes every State-of-Health
            estimate via TreeSHAP attribution—contrasting stabilizing retention factors against
            early degradation stress.
          </p>

          {/* Cell Selector Tabs */}
          <div
            style={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
              marginBottom: '1.4rem',
            }}
          >
            {Object.values(BATTERY_PROFILES).map((cell) => {
              const active = cell.id === selectedId
              return (
                <button
                  key={cell.id}
                  type="button"
                  onClick={() => setSelectedId(cell.id)}
                  className="font-mono"
                  style={{
                    padding: '0.5rem 1rem',
                    borderRadius: '9999px',
                    fontSize: '0.78rem',
                    fontWeight: active ? 600 : 500,
                    cursor: 'pointer',
                    background: active ? 'var(--auren-cta-bg)' : 'var(--auren-surface)',
                    color: active ? 'var(--auren-cta-text)' : 'var(--auren-heading)',
                    border: '1px solid var(--auren-border-strong)',
                    backdropFilter: 'blur(12px)',
                    transition: 'all 0.22s ease',
                  }}
                >
                  {cell.id}
                </button>
              )
            })}
          </div>

          {/* Translucent Frosted Scientific Diagnostic Card */}
          <div
            className="auren-glass-strong"
            style={{
              borderRadius: '24px',
              padding: '1.75rem',
            }}
          >
            {/* Top Telemetry Header */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '1rem',
                paddingBottom: '1.25rem',
                borderBottom: '1px solid var(--auren-border)',
              }}
            >
              <div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--auren-text-subtle)',
                    marginBottom: '0.35rem',
                  }}
                >
                  {profile.label} · {profile.chemistry}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: '0.75rem',
                  }}
                >
                  <span
                    className="font-display"
                    style={{
                      fontSize: '2.6rem',
                      fontWeight: 700,
                      color: 'var(--auren-heading)',
                    }}
                  >
                    {profile.soh.toFixed(1)}%
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.8rem',
                      color: 'var(--auren-accent-2)',
                      fontWeight: 600,
                    }}
                  >
                    STATE OF HEALTH @ CYCLE {profile.currentCycle}
                  </span>
                </div>
              </div>

              <div
                className="auren-pill"
                style={{
                  background: 'var(--auren-accent-soft)',
                  borderColor: 'var(--auren-border-strong)',
                }}
              >
                <ShieldCheck size={14} style={{ color: 'var(--auren-accent-2)' }} />
                <span>{profile.status}</span>
              </div>
            </div>

            {/* Key Sensor Readouts */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '0.85rem',
                margin: '1.25rem 0 1.5rem',
              }}
              className="hero-stats-grid"
            >
              {[
                { label: 'Voltage Mean', val: `${profile.voltageMean} V` },
                { label: 'Thermal Peak', val: `${profile.tempMax} °C` },
                { label: 'Discharge Span', val: `${profile.dischargeDuration} s` },
              ].map((stat) => (
                <div
                  key={stat.label}
                  style={{
                    padding: '0.85rem 1rem',
                    borderRadius: '14px',
                    background: 'var(--auren-surface)',
                    border: '1px solid var(--auren-border)',
                  }}
                >
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '0.67rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      color: 'var(--auren-text-subtle)',
                    }}
                  >
                    {stat.label}
                  </div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: '1.08rem',
                      fontWeight: 600,
                      color: 'var(--auren-heading)',
                      marginTop: '0.25rem',
                    }}
                  >
                    {stat.val}
                  </div>
                </div>
              ))}
            </div>

            {/* SHAP Feature Attribution Bars */}
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.85rem',
                }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.74rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--auren-text-muted)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  <Layers size={14} style={{ color: 'var(--auren-accent)' }} />
                  SHAP Feature Attribution (Δ SOH %)
                </span>
                <span className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--auren-text-subtle)' }}>
                  BASE: 91.5%
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                {profile.shap.map((row) => {
                  const pct = Math.min(100, Math.abs(row.value) * 11.5)
                  const isPos = row.impact === 'positive'
                  return (
                    <div key={row.feature}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.82rem',
                          marginBottom: '0.28rem',
                        }}
                      >
                        <span className="font-mono" style={{ color: 'var(--auren-heading)', fontWeight: 500 }}>
                          {row.feature}{' '}
                          <span style={{ color: 'var(--auren-text-subtle)', fontSize: '0.74rem' }}>
                            ({row.unit})
                          </span>
                        </span>
                        <span
                          className="font-mono"
                          style={{
                            fontWeight: 600,
                            color: isPos ? '#3B6E5C' : '#C9184A',
                          }}
                        >
                          {isPos ? `+${row.value.toFixed(2)}%` : `${row.value.toFixed(2)}%`}
                        </span>
                      </div>
                      <div
                        style={{
                          height: '7px',
                          borderRadius: '999px',
                          background: 'var(--auren-border)',
                          overflow: 'hidden',
                        }}
                      >
                        <motion.div
                          key={`${selectedId}-${row.feature}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                          style={{
                            height: '100%',
                            borderRadius: '999px',
                            background: isPos
                              ? 'linear-gradient(90deg, #89C2D9, #BACDB0)'
                              : 'linear-gradient(90deg, #F49CBB, #C9184A)',
                          }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right spacer column where analytical crystal 3D battery sits */}
        <div style={{ minHeight: '340px' }} />
      </div>
    </section>
  )
}
