import { useState, useEffect, useRef } from 'react'
import AIPanel from '../ai/AIPanel'
import useGroqStream from '../../hooks/useGroqStream'

const SPEED_MAP = { slow: 900, normal: 450, fast: 120 }

export default function VisualizerEngine({ algorithmName, steps, renderStep, getStepMeta }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speed, setSpeed] = useState('normal')
  const intervalRef = useRef(null)
  const { text, loading, explain, clear } = useGroqStream()
  const debounceRef = useRef(null)

  // Auto-play
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= steps.length - 1) { setIsPlaying(false); return prev }
          return prev + 1
        })
      }, SPEED_MAP[speed])
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [isPlaying, speed, steps.length])

  // Trigger AI explanation with debounce
  useEffect(() => {
    if (!steps.length) return
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      const meta = getStepMeta ? getStepMeta(steps[currentStep], currentStep) : {}
      explain({ algorithm: algorithmName, stepIndex: currentStep, totalSteps: steps.length, ...meta })
    }, isPlaying ? 0 : 300)
    return () => clearTimeout(debounceRef.current)
  }, [currentStep, steps])

  function reset() { setCurrentStep(0); setIsPlaying(false); clear() }

  const step = steps[currentStep]
  const pct = steps.length > 1 ? (currentStep / (steps.length - 1)) * 100 : 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Progress */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span style={{ fontSize: 12, color: '#94a3b8', whiteSpace: 'nowrap', fontFamily: 'JetBrains Mono, monospace' }}>
          {currentStep} / {steps.length - 1}
        </span>
        <div className="progress-bar" style={{ flex: 1 }}>
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <span style={{ fontSize: 11, color: '#475569' }}>{Math.round(pct)}%</span>
      </div>

      {/* Visualization area */}
      <div className="glass" style={{ padding: '24px 20px', minHeight: 260 }}>
        {step && renderStep(step, currentStep)}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        <button className="btn-secondary" onClick={() => setCurrentStep(p => Math.max(0, p - 1))} disabled={isPlaying || currentStep === 0}>
          ← Prev
        </button>
        <button className="btn-primary" onClick={() => setIsPlaying(p => !p)} disabled={currentStep >= steps.length - 1}>
          {isPlaying ? '⏸ Pause' : '▶ Play'}
        </button>
        <button className="btn-secondary" onClick={() => setCurrentStep(p => Math.min(steps.length - 1, p + 1))} disabled={isPlaying || currentStep >= steps.length - 1}>
          Next →
        </button>
        <button className="btn-ghost" onClick={reset}>↺ Reset</button>

        <div style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
          {['slow','normal','fast'].map(s => (
            <button key={s} onClick={() => setSpeed(s)} style={{
              padding: '6px 12px', borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: 'pointer',
              border: speed === s ? '1px solid rgba(124,58,237,0.5)' : '1px solid rgba(255,255,255,0.08)',
              background: speed === s ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.04)',
              color: speed === s ? '#a855f7' : '#94a3b8', textTransform: 'capitalize',
            }}>{s}</button>
          ))}
        </div>
      </div>

      {/* AI Panel */}
      <AIPanel text={text} loading={loading} algorithm={algorithmName} stepIndex={currentStep} />
    </div>
  )
}
