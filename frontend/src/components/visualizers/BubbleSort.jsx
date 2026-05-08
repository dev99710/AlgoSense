import { useMemo, useState } from 'react'
import VisualizerEngine from './VisualizerEngine'

function generateSteps(input) {
  const arr = [...input], steps = [], n = arr.length
  steps.push({ array: [...arr], comparing: [], sortedFrom: n, swapped: false, pass: 0, message: 'Starting Bubble Sort. Adjacent elements will be compared and swapped if out of order.' })
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({ array: [...arr], comparing: [j, j+1], sortedFrom: n-i, swapped: false, pass: i+1 })
      if (arr[j] > arr[j+1]) {
        ;[arr[j], arr[j+1]] = [arr[j+1], arr[j]]
        steps.push({ array: [...arr], comparing: [j, j+1], sortedFrom: n-i, swapped: true, pass: i+1 })
      }
    }
  }
  steps.push({ array: [...arr], comparing: [], sortedFrom: 0, swapped: false, pass: n-1, message: '✅ Array fully sorted!' })
  return steps
}

const PRESETS = [[64,34,25,12,22,11,90],[5,3,8,1,9,2,7,4,6],[1,2,3,4,5],[5,4,3,2,1]]

export default function BubbleSort() {
  const [preset, setPreset] = useState(0)
  const steps = useMemo(() => generateSteps(PRESETS[preset]), [preset])
  const maxVal = Math.max(...PRESETS[preset])

  function renderStep(step) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Legend */}
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {[['#f59e0b','Comparing'],['#ef4444','Swapped'],['#10b981','Sorted'],['#7c3aed','Unsorted']].map(([c,l]) => (
            <span key={l} style={{ display:'flex', alignItems:'center', gap:6, fontSize:12, color:'#94a3b8' }}>
              <span style={{ width:10, height:10, borderRadius:2, background:c, display:'inline-block' }} />{l}
            </span>
          ))}
          {step.pass > 0 && <span style={{ marginLeft:'auto', fontSize:12, color:'#475569', fontFamily:'JetBrains Mono,monospace' }}>Pass {step.pass}</span>}
        </div>
        {/* Bars */}
        <div style={{ display:'flex', alignItems:'flex-end', gap:4, height:180 }}>
          {step.array.map((val, idx) => {
            const isComparing = step.comparing.includes(idx)
            const isSorted = idx >= step.sortedFrom
            let cls = 'bar-default'
            if (isSorted) cls = 'bar-sorted'
            if (isComparing) cls = step.swapped ? 'bar-swapped' : 'bar-comparing'
            return (
              <div key={idx} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
                <span style={{ fontSize:11, color:'#94a3b8', fontFamily:'JetBrains Mono,monospace' }}>{val}</span>
                <div className={cls} style={{
                  width:'100%', borderRadius:'4px 4px 0 0',
                  height:`${(val/maxVal)*148}px`,
                  transition:'height 0.25s ease, background 0.2s ease',
                }} />
              </div>
            )
          })}
        </div>
        {step.message && <p style={{ fontSize:13, color:'#94a3b8', textAlign:'center' }}>{step.message}</p>}
      </div>
    )
  }

  function getStepMeta(step, idx) {
    return {
      stepType: step.comparing.length ? (step.swapped ? 'swap' : 'compare') : idx === 0 ? 'start' : 'done',
      context: { array: step.array, comparing: step.comparing, swapped: step.swapped, pass: step.pass, message: step.message }
    }
  }

  return (
    <div>
      <div style={{ display:'flex', gap:8, marginBottom:16, flexWrap:'wrap' }}>
        <span style={{ fontSize:13, color:'#94a3b8', alignSelf:'center' }}>Input preset:</span>
        {PRESETS.map((p, i) => (
          <button key={i} onClick={() => setPreset(i)} style={{
            padding:'4px 12px', borderRadius:8, fontSize:12, cursor:'pointer', fontFamily:'JetBrains Mono,monospace',
            border: preset===i ? '1px solid rgba(124,58,237,0.5)' : '1px solid rgba(255,255,255,0.08)',
            background: preset===i ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.04)',
            color: preset===i ? '#a855f7' : '#94a3b8',
          }}>[{p.join(',')}]</button>
        ))}
      </div>
      <VisualizerEngine algorithmName="Bubble Sort" steps={steps} renderStep={renderStep} getStepMeta={getStepMeta} />
    </div>
  )
}