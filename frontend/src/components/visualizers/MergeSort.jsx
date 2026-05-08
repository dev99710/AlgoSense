import { useMemo, useState } from 'react'
import VisualizerEngine from './VisualizerEngine'

function generateSteps(input) {
  const steps = []
  const arr = [...input]

  function mergeSort(a, left, right) {
    if (left >= right) return
    const mid = Math.floor((left + right) / 2)
    steps.push({ array: [...a], phase: 'divide', left, right, mid, message: `Divide [${left}..${right}] at mid=${mid}` })
    mergeSort(a, left, mid)
    mergeSort(a, mid + 1, right)
    merge(a, left, mid, right)
  }

  function merge(a, left, mid, right) {
    const L = a.slice(left, mid + 1)
    const R = a.slice(mid + 1, right + 1)
    let i = 0, j = 0, k = left
    while (i < L.length && j < R.length) {
      steps.push({ array: [...a], phase: 'compare', left, right, mid, comparing: [left + i, mid + 1 + j], message: `Compare ${L[i]} vs ${R[j]}` })
      if (L[i] <= R[j]) { a[k++] = L[i++] } else { a[k++] = R[j++] }
      steps.push({ array: [...a], phase: 'merge', left, right, merging: [left, right], message: `Merging into [${left}..${right}]` })
    }
    while (i < L.length) { a[k++] = L[i++]; steps.push({ array: [...a], phase: 'merge', left, right, merging: [left, right] }) }
    while (j < R.length) { a[k++] = R[j++]; steps.push({ array: [...a], phase: 'merge', left, right, merging: [left, right] }) }
  }

  steps.push({ array: [...arr], phase: 'start', left: 0, right: arr.length - 1, message: 'Merge Sort: recursively divide, then merge in sorted order.' })
  mergeSort(arr, 0, arr.length - 1)
  steps.push({ array: [...arr], phase: 'done', left: 0, right: arr.length - 1, message: '✅ Merge Sort complete!' })
  return steps
}

const PRESETS = [[38,27,43,3,9,82,10], [5,3,8,1,9,2,7], [1,2,3,4,5], [5,4,3,2,1]]

export default function MergeSort() {
  const [preset, setPreset] = useState(0)
  const steps = useMemo(() => generateSteps(PRESETS[preset]), [preset])
  const maxVal = Math.max(...PRESETS[preset])

  function renderStep(step) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          {[['#f59e0b','Comparing'],['#06b6d4','Merging range'],['#10b981','Done'],['#7c3aed','Default']].map(([c,l])=>(
            <span key={l} style={{ display:'flex', alignItems:'center', gap:6, fontSize:12, color:'#94a3b8' }}>
              <span style={{ width:10, height:10, borderRadius:2, background:c, display:'inline-block' }}/>{l}
            </span>
          ))}
          <span style={{ marginLeft:'auto', fontSize:11, color:'#475569', fontFamily:'JetBrains Mono,monospace', textTransform:'uppercase' }}>
            {step.phase}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 180 }}>
          {step.array.map((val, idx) => {
            const inMerge = step.merging && idx >= step.merging[0] && idx <= step.merging[1]
            const isComparing = step.comparing?.includes(idx)
            const isDone = step.phase === 'done'
            let barStyle = {}
            if (isDone) barStyle = { background: 'linear-gradient(180deg,#10b981 0%,#065f46 100%)', boxShadow: '0 0 8px rgba(16,185,129,0.4)' }
            else if (isComparing) barStyle = { background: 'linear-gradient(180deg,#f59e0b 0%,#d97706 100%)', boxShadow: '0 0 12px rgba(245,158,11,0.6)' }
            else if (inMerge) barStyle = { background: 'linear-gradient(180deg,#06b6d4 0%,#0891b2 100%)', boxShadow: '0 0 8px rgba(6,182,212,0.4)' }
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
      stepType: step.phase,
      context: { array: step.array, left: step.left, right: step.right, mid: step.mid, comparing: step.comparing, phase: step.phase }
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
      <VisualizerEngine algorithmName="Merge Sort" steps={steps} renderStep={renderStep} getStepMeta={getStepMeta} />
    </div>
  )
}
