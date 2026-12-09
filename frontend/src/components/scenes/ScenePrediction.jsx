import { useState } from 'react'
import { motion } from 'framer-motion'
import { TrendingDown, Compass } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { BATTERY_PROFILES } from '../../data/aurenTelemetry'

export default function ScenePrediction() {
  const [horizonCycle, setHorizonCycle] = useState(547)
  const data = BATTERY_PROFILES.B0005.curve.filter((pt) => pt.cycle <= horizonCycle)
  const latestPoint = data[data.length - 1]
  const rulEstimate = Math.max(0, Math.round((latestPoint.pred - 70) * 14.5))

  return (
    <section
      id="scene-prediction"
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
          gridTemplateColumns: 'minmax(0, 0.8fr) minmax(0, 1.2fr)',
          alignItems: 'center',
          gap: '3.5rem',
        }}
        className="scene-grid-responsive"
      >
        {/* Left spacer column for the electric-cyan / turquoise 3D battery */}
        <div style={{ minHeight: '340px' }} />

        {/* Right Electric Cyan & Deep Blue Prediction Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          style={{ position: 'relative', zIndex: 4 }}
        >
          <div className="auren-pill" style={{ marginBottom: '1.4rem' }}>
            <Compass size={13} style={{ color: 'var(--auren-accent)' }} />
            <span>Scene 04 · Degradation Forecast</span>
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
            See the curve
            <br />
            before it bends.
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
            Descending into midnight navy and atmospheric blue, AUREN projects non-linear capacity
            trajectories with calibrated uncertainty bounds—illuminating the 70% End-of-Life
            crimson warning threshold hundreds of cycles ahead.
          </p>

          <div
            className="auren-glass-strong"
            style={{
              borderRadius: '24px',
              padding: '1.75rem',
            }}
          >
            {/* Header Readouts */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '1rem',
                marginBottom: '1.35rem',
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
                  }}
                >
                  PREDICTED SOH TRAJECTORY · CYCLE {latestPoint.cycle}
                </div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.8rem', marginTop: '0.3rem' }}>
                  <span className="font-display" style={{ fontSize: '2.25rem', fontWeight: 700 }}>
                    {latestPoint.pred.toFixed(1)}%
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.78rem',
                      color: latestPoint.pred < 75 ? '#F49CBB' : '#FBB02D',
                    }}
                  >
                    EST. RUL: ~{rulEstimate} CYCLES TO 70% EOL
                  </span>
                </div>
              </div>

              <div
                className="auren-pill"
                style={{
                  background:
                    latestPoint.pred < 75
                      ? 'rgba(201, 24, 74, 0.22)'
                      : 'var(--auren-accent-soft)',
                  borderColor:
                    latestPoint.pred < 75 ? '#C9184A' : 'var(--auren-border-strong)',
                }}
              >
                <TrendingDown
                  size={13}
                  style={{ color: latestPoint.pred < 75 ? '#F49CBB' : '#C9184A' }}
                />
                <span>{latestPoint.pred < 75 ? 'EOL Warning Zone' : '±3.2% CI Band'}</span>
              </div>
            </div>

            {/* Interactive Recharts Degradation Curve */}
            <div style={{ width: '100%', height: '260px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="aurenCyanBand" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#89C2D9" stopOpacity={0.38} />
                      <stop offset="100%" stopColor="#03045E" stopOpacity={0.06} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(137, 194, 217, 0.16)" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="cycle"
                    stroke="rgba(137, 194, 217, 0.72)"
                    tick={{ fontSize: 11, fontFamily: 'JetBrains Mono' }}
                  />
                  <YAxis
                    domain={[60, 102]}
                    stroke="rgba(137, 194, 217, 0.72)"
                    tick={{ fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    unit="%"
                  />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(3, 4, 94, 0.92)',
                      border: '1px solid rgba(137, 194, 217, 0.42)',
                      borderRadius: '12px',
                      color: '#F4F8FB',
                      fontFamily: 'JetBrains Mono',
                      fontSize: '12px',
                    }}
                  />
                  <ReferenceLine
                    y={70}
                    stroke="#C9184A"
                    strokeWidth={1.6}
                    strokeDasharray="5 5"
                    label={{
                      value: 'EOL 70% WARNING',
                      position: 'insideTopRight',
                      fill: '#F49CBB',
                      fontSize: 11,
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="upper"
                    stroke="transparent"
                    fill="url(#aurenCyanBand)"
                    name="Upper 95% CI"
                  />
                  <Area
                    type="monotone"
                    dataKey="pred"
                    stroke="#89C2D9"
                    strokeWidth={2.6}
                    fill="url(#aurenCyanBand)"
                    name="Predicted SOH (%)"
                  />
                  <Area
                    type="monotone"
                    dataKey="soh"
                    stroke="#FBB02D"
                    strokeWidth={1.8}
                    strokeDasharray="4 4"
                    fill="transparent"
                    name="Observed SOH (%)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Interactive Forecast Horizon Slider */}
            <div style={{ marginTop: '1.35rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.55rem',
                  fontSize: '0.78rem',
                }}
              >
                <span className="font-mono" style={{ color: 'var(--auren-text-muted)' }}>
                  SCRUB FORECAST HORIZON
                </span>
                <span className="font-mono" style={{ color: 'var(--auren-heading)', fontWeight: 600 }}>
                  Cycle 1 → {horizonCycle}
                </span>
              </div>
              <input
                type="range"
                min={161}
                max={613}
                step={96}
                value={horizonCycle}
                onChange={(e) => setHorizonCycle(Number(e.target.value))}
                className="auren-slider"
                aria-label="Forecast cycle horizon"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
