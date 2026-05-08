import { useMemo, useState } from 'react'
import VisualizerEngine from './VisualizerEngine'

function generateSteps(input) {
  const steps = []
  const arr = [...input]

  function quickSort(a, lo, hi) {
    if (lo >= hi) return
    const pivotIdx = partition(a, lo, hi)
    quickSort(a, lo, pivotIdx - 1)
    quickSort(a, pivotIdx + 1, hi)
  }

  function partition(a, lo, hi) {
    const pivot = a[hi]
    steps.push({ array: [...a], pivotIdx: hi, pivot, lo, hi, i: lo - 1, phase: 'pivot', message: `Pivot selected: ${pivot} at index ${hi}` })
    let i = lo - 1
    for (let j = lo; j < hi; j++) {
      steps.push({ array: [...a], pivotIdx: hi, pivot, comparing: [j, hi], i, lo, hi, phase: 'compare' })
      if (a[j] <= pivot) {
        i++
        ;[a[i], a[j]] = [a[j], a[i]]
        if (i !== j) steps.push({ array: [...a], pivotIdx: hi, pivot, swapped: [i, j], i, lo, hi, phase: 'swap' })
      }
    }
    ;[a[i + 1], a[hi]] = [a[hi], a[i + 1]]
    steps.push({ array: [...a], pivotIdx: i + 1, pivot, placed: i + 1, lo, hi, phase: 'place', message: `Pivot ${pivot} placed at index ${i+1}` })
    return i + 1
  }

  steps.push({ array: [...arr], phase: 'start', lo: 0, hi: arr.length - 1, message: 'Quick Sort: select pivot, partition around it, recurse.' })
  quickSort(arr, 0, arr.length - 1)
  steps.push({ array: [...arr], phase: 'done', message: '✅ Quick Sort complete!' })
  return steps
}

const PRESETS = [[10,80,30,90,40,50,70], [5,3,8,1,9,2,7], [1,2,3,4,5], [5,4,3,2,1]]

export default function QuickSort() {
  const [preset, setPreset] = useState(0)
  const steps = useMemo(() => generateSteps(PRESETS[preset]), [preset])
  const maxVal = Math.max(...PRESETS[preset])

  function renderStep(step) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          {[['#a855f7','Pivot'],['#f59e0b','Comparing'],['#ef4444','Swapped'],['#10b981','Placed'],['#7c3aed','Default']].map(([c,l])=>(
            <span key={l} style={{ display:'flex', alignItems:'center', gap:6, fontSize:12, color:'#94a3b8' }}>
              <span style={{ width:10, height:10, borderRadius:2, background:c, display:'inline-block' }}/>{l}
            </span>
          ))}
          {step.pivot !== undefined && <span style={{ marginLeft:'auto', fontSize:12, color:'#a855f7', fontFamily:'JetBrains Mono,monospace' }}>pivot={step.pivot}</span>}
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 180 }}>
          {step.array.map((val, idx) => {
            const isPivot = idx === step.pivotIdx
            const isComparing = step.comparing?.includes(idx) && !isPivot
            const isSwapped = step.swapped?.includes(idx)
            const isPlaced = idx === step.placed
            const isDone = step.phase === 'done'
            let barStyle = {}
            if (isDone) barStyle = { background: 'linear-gradient(180deg,#10b981 0%,#065f46 100%)', boxShadow: '0 0 8px rgba(16,185,129,0.4)' }
            else if (isPlaced) barStyle = { background: 'linear-gradient(180deg,#10b981 0%,#065f46 100%)', boxShadow: '0 0 10px rgba(16,185,129,0.5)' }
            else if (isPivot) barStyle = { background: 'linear-gradient(180deg,#a855f7 0%,#7e22ce 100%)', boxShadow: '0 0 14px rgba(168,85,247,0.7)' }
            else if (isSwapped) barStyle = { background: 'linear-gradient(180deg,#ef4444 0%,#b91c1c 100%)', boxShadow: '0 0 12px rgba(239,68,68,0.6)' }
            else if (isComparing) barStyle = { background: 'linear-gradient(180deg,#f59e0b 0%,#d97706 100%)', boxShadow: '0 0 10px rgba(245,158,11,0.5)' }
            else barStyle = { background: 'linear-gradient(180deg,#6d28d9 0%,#4c1d95 100%)' }
            return (
              <div key={idx} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 11, color: '#94a3b8', fontFamily: 'JetBrains Mono,monospace' }}>{val}</span>
                <div style={{ width: '100%', borderRadius: '4px 4px 0 0', height: `${(val/maxVal)*148}px`, transition: 'height 0.25s ease', ...barStyle }} />
              </div>
            )
          })}
        </div>
        {step.message && <p style={{ fontSize: 13, color: '#94a3b8', textAlign: 'center' }}>{step.message}</p>}
      </div>
    )
  }

  function getStepMeta(step) {
    return {
      stepType: step.phase || 'compare',
      context: { array: step.array, pivot: step.pivot, pivotIdx: step.pivotIdx, comparing: step.comparing, lo: step.lo, hi: step.hi, phase: step.phase }
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 13, color: '#94a3b8', alignSelf: 'center' }}>Preset:</span>
        {PRESETS.map((p,i) => (
          <button key={i} onClick={() => setPreset(i)} style={{ padding:'4px 12px', borderRadius:8, fontSize:12, cursor:'pointer', fontFamily:'JetBrains Mono,monospace', border:preset===i?'1px solid rgba(124,58,237,0.5)':'1px solid rgba(255,255,255,0.08)', background:preset===i?'rgba(124,58,237,0.2)':'rgba(255,255,255,0.04)', color:preset===i?'#a855f7':'#94a3b8' }}>[{p.join(',')}]</button>
        ))}
      </div>
      <VisualizerEngine algorithmName="Quick Sort" steps={steps} renderStep={renderStep} getStepMeta={getStepMeta} />
    </div>
  )
}
