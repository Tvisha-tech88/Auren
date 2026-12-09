import { useState } from 'react'
import { Activity, Cpu, Moon, Sparkles, Sun, Zap } from 'lucide-react'
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { BATTERY_PROFILES, simulateSohInference } from '../data/aurenTelemetry'

const DEFAULT_INPUT = {
  Cycle: 259,
  Voltage_Mean: 3.52,
  Voltage_Min: 2.61,
  Voltage_Max: 4.19,
  Voltage_Std: 0.235,
  Current_Mean: -1.82,
  Current_Min: -2.02,
  Current_Max: 0.002,
  Current_Std: 0.59,
  Temperature_Mean: 32.7,
  Temperature_Max: 39.6,
  Temperature_Std: 3.42,
  Discharge_Duration: 3122,
}

// Build combined fleet comparison chart data
const FLEET_CHART_DATA = BATTERY_PROFILES.B0005.curve.map((pt, i) => ({
  cycle: pt.cycle,
  B0005: pt.soh,
  B0006: BATTERY_PROFILES.B0006.curve[i]?.soh ?? null,
  B0007: BATTERY_PROFILES.B0007.curve[i]?.soh ?? null,
}))

export default function DashboardPage() {
  const [lightMode, setLightMode] = useState(true)
  const [input, setInput] = useState(DEFAULT_INPUT)
  const [result, setResult] = useState(() => simulateSohInference(DEFAULT_INPUT))
  const [loading, setLoading] = useState(false)

  const theme = lightMode
    ? {
        bg: 'radial-gradient(circle at 12% 14%, rgba(137, 194, 217, 0.36) 0%, transparent 46%), radial-gradient(circle at 86% 18%, rgba(186, 205, 176, 0.34) 0%, transparent 48%), #EEF6F8',
        text: '#1D2942',
        heading: '#03045E',
        muted: '#3D4863',
        card: 'rgba(255, 255, 255, 0.78)',
        border: 'rgba(3, 4, 94, 0.14)',
        accent: '#3D2645',
        accent2: '#4A7C6F',
        warning: '#C9184A',
        grid: 'rgba(61, 38, 69, 0.12)',
      }
    : {
        bg: 'radial-gradient(circle at 15% 15%, rgba(61, 38, 69, 0.72) 0%, transparent 48%), radial-gradient(circle at 85% 20%, rgba(137, 194, 217, 0.22) 0%, transparent 46%), #020336',
        text: '#F7F3FA',
        heading: '#FFFFFF',
        muted: '#C8C6E4',
        card: 'rgba(13, 12, 58, 0.64)',
        border: 'rgba(137, 194, 217, 0.24)',
        accent: '#F49CBB',
        accent2: '#89C2D9',
        warning: '#C9184A',
        grid: 'rgba(137, 194, 217, 0.16)',
      }

  const runPrediction = async (nextInput = input) => {
    setLoading(true)
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 1400)
      const res = await fetch('http://127.0.0.1:8000/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextInput),
        signal: controller.signal,
      })
      clearTimeout(timeoutId)
      if (res.ok) {
        const json = await res.json()
        setResult({ ...json, source: 'fastapi-live' })
        setLoading(false)
        return
      }
    } catch {
      // Fall back cleanly to deterministic surrogate when local FastAPI is offline
    }
    setResult(simulateSohInference(nextInput))
    setLoading(false)
  }

  const handleSlider = (key, val) => {
    const updated = { ...input, [key]: val }
    setInput(updated)
    setResult(simulateSohInference(updated))
  }

  const healthLabel =
    result.predicted_soh >= 85
      ? 'Optimal Retention'
      : result.predicted_soh >= 75
        ? 'Nominal Aging'
        : 'Approaching 70% EOL'

  return (
    <div
      style={{
        minHeight: '100vh',
        background: theme.bg,
        color: theme.text,
        padding: '6.5rem clamp(1.25rem, 4vw, 3.5rem) 4rem',
        transition: 'background 0.45s ease, color 0.35s ease',
      }}
    >
      <div style={{ maxWidth: '1320px', margin: '0 auto' }}>
        {/* Header Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1.2rem',
            marginBottom: '2.2rem',
          }}
        >
          <div>
            <div
              className="font-mono"
              style={{
                fontSize: '0.74rem',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: theme.accent2,
                marginBottom: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.45rem',
              }}
            >
              <Cpu size={14} />
              <span>AUREN · INTERACTIVE SOH DIAGNOSTIC CONSOLE</span>
            </div>
            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                fontWeight: 700,
                color: theme.heading,
              }}
            >
              Live Battery Intelligence
            </h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span
              className="font-mono"
              style={{
                padding: '0.48rem 0.9rem',
                borderRadius: '999px',
                fontSize: '0.72rem',
                background: theme.card,
                border: `1px solid ${theme.border}`,
                color: theme.muted,
              }}
            >
              {result.source === 'fastapi-live'
                ? 'CONNECTED: FASTAPI /explain'
                : 'MODE: BUILT-IN TELEMETRY ENGINE'}
            </span>

            <button
              type="button"
              onClick={() => setLightMode((v) => !v)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.55rem 1.05rem',
                borderRadius: '999px',
                background: theme.card,
                border: `1px solid ${theme.border}`,
                color: theme.heading,
                fontSize: '0.82rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {lightMode ? <Moon size={15} /> : <Sun size={15} />}
              <span>{lightMode ? 'Midnight Navy' : 'Atmospheric Sage'}</span>
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.25fr)',
            gap: '1.5rem',
          }}
          className="dashboard-grid"
        >
          {/* Left Panel: Telemetry Controls */}
          <div
            style={{
              background: theme.card,
              border: `1px solid ${theme.border}`,
              borderRadius: '24px',
              padding: '1.65rem',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.25rem',
              }}
            >
              <h2
                className="font-display"
                style={{ fontSize: '1.25rem', color: theme.heading, fontWeight: 700 }}
              >
                Cell Telemetry Inputs
              </h2>
              <button
                type="button"
                onClick={() => runPrediction(input)}
                disabled={loading}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '999px',
                  background: lightMode ? '#03045E' : '#FBB02D',
                  color: lightMode ? '#EEF6F8' : '#03045E',
                  border: 'none',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <Zap size={14} />
                <span>{loading ? 'Querying...' : 'Sync API'}</span>
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
              {[
                { key: 'Cycle', label: 'Cycle Index', min: 1, max: 613, step: 1, unit: '' },
                {
                  key: 'Discharge_Duration',
                  label: 'Discharge Duration',
                  min: 2400,
                  max: 3750,
                  step: 10,
                  unit: ' s',
                },
                {
                  key: 'Voltage_Mean',
                  label: 'Voltage Mean',
                  min: 3.35,
                  max: 3.65,
                  step: 0.01,
                  unit: ' V',
                },
                {
                  key: 'Temperature_Max',
                  label: 'Temperature Peak',
                  min: 36.5,
                  max: 43.0,
                  step: 0.1,
                  unit: ' °C',
                },
                {
                  key: 'Current_Std',
                  label: 'Current Std Dev',
                  min: 0.45,
                  max: 0.72,
                  step: 0.01,
                  unit: ' A',
                },
              ].map((ctrl) => (
                <div key={ctrl.key}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '0.4rem',
                      fontSize: '0.84rem',
                    }}
                  >
                    <span style={{ color: theme.muted, fontWeight: 500 }}>{ctrl.label}</span>
                    <span className="font-mono" style={{ color: theme.heading, fontWeight: 600 }}>
                      {input[ctrl.key]}
                      {ctrl.unit}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={ctrl.min}
                    max={ctrl.max}
                    step={ctrl.step}
                    value={input[ctrl.key]}
                    onChange={(e) => handleSlider(ctrl.key, Number(e.target.value))}
                    className="auren-slider"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Prediction Output + SHAP + Fleet Trajectory */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Top Result + SHAP Card */}
            <div
              style={{
                background: theme.card,
                border: `1px solid ${theme.border}`,
                borderRadius: '24px',
                padding: '1.65rem',
                backdropFilter: 'blur(20px)',
              }}
            >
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
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: theme.muted,
                    }}
                  >
                    Predicted State of Health
                  </div>
                  <div
                    className="font-display"
                    style={{
                      fontSize: '3.2rem',
                      fontWeight: 800,
                      color: theme.heading,
                      lineHeight: 1.05,
                    }}
                  >
                    {result.predicted_soh.toFixed(2)}%
                  </div>
                </div>

                <div
                  className="font-mono"
                  style={{
                    padding: '0.55rem 1rem',
                    borderRadius: '999px',
                    background:
                      result.predicted_soh < 75
                        ? 'rgba(201, 24, 74, 0.16)'
                        : lightMode
                          ? 'rgba(137, 194, 217, 0.24)'
                          : 'rgba(186, 205, 176, 0.16)',
                    border: `1px solid ${result.predicted_soh < 75 ? theme.warning : theme.border}`,
                    color: result.predicted_soh < 75 ? theme.warning : theme.accent2,
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                  }}
                >
                  <Sparkles size={14} />
                  <span>{healthLabel}</span>
                </div>
              </div>

              <div
                className="font-mono"
                style={{
                  fontSize: '0.74rem',
                  color: theme.muted,
                  marginBottom: '0.8rem',
                  letterSpacing: '0.06em',
                }}
              >
                SHAP FEATURE CONTRIBUTIONS (FROM BASE {result.base_value}%)
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                {Object.entries(result.feature_contributions).map(([feat, val]) => {
                  const isPos = val >= 0
                  const widthPct = Math.min(100, Math.abs(val) * 9)
                  return (
                    <div key={feat}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          fontSize: '0.8rem',
                          marginBottom: '0.22rem',
                        }}
                      >
                        <span className="font-mono" style={{ color: theme.heading }}>
                          {feat}
                        </span>
                        <span
                          className="font-mono"
                          style={{
                            fontWeight: 600,
                            color: isPos ? theme.accent2 : theme.warning,
                          }}
                        >
                          {isPos ? `+${val.toFixed(2)}%` : `${val.toFixed(2)}%`}
                        </span>
                      </div>
                      <div
                        style={{
                          height: '6px',
                          borderRadius: '999px',
                          background: theme.border,
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            width: `${widthPct}%`,
                            height: '100%',
                            borderRadius: '999px',
                            background: isPos ? theme.accent2 : theme.warning,
                            transition: 'width 0.25s ease',
                          }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Fleet Degradation Comparison Chart */}
            <div
              style={{
                background: theme.card,
                border: `1px solid ${theme.border}`,
                borderRadius: '24px',
                padding: '1.65rem',
                backdropFilter: 'blur(20px)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '1rem',
                }}
              >
                <Activity size={16} style={{ color: theme.accent2 }} />
                <h2
                  className="font-display"
                  style={{ fontSize: '1.15rem', color: theme.heading, fontWeight: 700 }}
                >
                  NASA Li-Ion Fleet Degradation Curves
                </h2>
              </div>

              <div style={{ width: '100%', height: '240px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={FLEET_CHART_DATA}
                    margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
                  >
                    <CartesianGrid stroke={theme.grid} strokeDasharray="3 3" />
                    <XAxis
                      dataKey="cycle"
                      stroke={theme.muted}
                      tick={{ fontSize: 11, fontFamily: 'JetBrains Mono' }}
                    />
                    <YAxis
                      domain={[54, 102]}
                      stroke={theme.muted}
                      tick={{ fontSize: 11, fontFamily: 'JetBrains Mono' }}
                      unit="%"
                    />
                    <Tooltip
                      contentStyle={{
                        background: lightMode ? '#FFFFFF' : '#03045E',
                        border: `1px solid ${theme.border}`,
                        borderRadius: '12px',
                        color: theme.heading,
                        fontFamily: 'JetBrains Mono',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px', fontFamily: 'JetBrains Mono' }} />
                    <Line
                      type="monotone"
                      dataKey="B0007"
                      stroke="#89C2D9"
                      strokeWidth={2.5}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="B0005"
                      stroke="#FBB02D"
                      strokeWidth={2.4}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="B0006"
                      stroke="#C9184A"
                      strokeWidth={2.2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .dashboard-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  )
}
