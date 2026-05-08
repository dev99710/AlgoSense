import { useMemo, useState } from 'react'
import VisualizerEngine from './VisualizerEngine'

function generateBinarySearchSteps(arr, target) {
  const steps = [], sorted = [...arr].sort((a,b)=>a-b)
  steps.push({ array: sorted, left: 0, right: sorted.length-1, mid: -1, target, phase: 'start', message: `Searching for ${target} in sorted array.` })
  let lo = 0, hi = sorted.length-1
  while (lo <= hi) {
    const mid = Math.floor((lo+hi)/2)
    steps.push({ array: sorted, left: lo, right: hi, mid, target, phase: 'check', midVal: sorted[mid] })
    if (sorted[mid] === target) {
      steps.push({ array: sorted, left: lo, right: hi, mid, target, found: mid, phase: 'found', message: `✅ Found ${target} at index ${mid}!` })
      return steps
    } else if (sorted[mid] < target) {
      steps.push({ array: sorted, left: lo, right: hi, mid, target, phase: 'go_right', message: `${sorted[mid]} < ${target} → search right half` })
      lo = mid+1
    } else {
      steps.push({ array: sorted, left: lo, right: hi, mid, target, phase: 'go_left', message: `${sorted[mid]} > ${target} → search left half` })
      hi = mid-1
    }
  }
  steps.push({ array: sorted, left: lo, right: hi, mid: -1, target, phase: 'not_found', message: `❌ ${target} not found in array.` })
  return steps
}

const CONFIGS = [
  { arr: [3,7,12,15,20,24,31,38,42,50], target: 24 },
  { arr: [2,5,8,12,16,23,38,56,72,91], target: 56 },
  { arr: [1,3,5,7,9,11,13,15,17,19], target: 6 },
]

export default function BinarySearch() {
  const [cfg, setCfg] = useState(0)
  const steps = useMemo(() => generateBinarySearchSteps(CONFIGS[cfg].arr, CONFIGS[cfg].target), [cfg])
  const { arr, target } = CONFIGS[cfg]
  const maxVal = Math.max(...arr)

  function renderStep(step) {
    return (
      <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
        <div style={{ display:'flex', gap:16, flexWrap:'wrap', alignItems:'center' }}>
          {[['#06b6d4','Mid'],['rgba(124,58,237,0.5)','Search window'],['#10b981','Found'],['#7c3aed','Out of range']].map(([c,l])=>(
            <span key={l} style={{ display:'flex', alignItems:'center', gap:6, fontSize:12, color:'#94a3b8' }}>
              <span style={{ width:10, height:10, borderRadius:2, background:c, border:'1px solid rgba(255,255,255,0.1)', display:'inline-block' }}/>{l}
            </span>
          ))}
          <span style={{ marginLeft:'auto', fontSize:12, color:'#a855f7', fontFamily:'JetBrains Mono,monospace' }}>target={step.target}</span>
        </div>
        <div style={{ display:'flex', alignItems:'flex-end', gap:4, height:180 }}>
          {step.array.map((val,idx)=>{
            const inWindow = idx>=step.left && idx<=step.right
            const isMid = idx===step.mid
            const isFound = idx===step.found
            let barStyle={}
            if (isFound) barStyle={ background:'linear-gradient(180deg,#10b981 0%,#065f46 100%)', boxShadow:'0 0 16px rgba(16,185,129,0.7)' }
            else if (isMid) barStyle={ background:'linear-gradient(180deg,#06b6d4 0%,#0891b2 100%)', boxShadow:'0 0 14px rgba(6,182,212,0.7)' }
            else if (inWindow) barStyle={ background:'linear-gradient(180deg,#7c3aed 0%,#5b21b6 100%)', boxShadow:'0 0 6px rgba(124,58,237,0.3)' }
            else barStyle={ background:'rgba(255,255,255,0.06)' }
            return (
              <div key={idx} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
                <span style={{ fontSize:11, color: inWindow?'#94a3b8':'#334155', fontFamily:'JetBrains Mono,monospace' }}>{val}</span>
                <div style={{ width:'100%', borderRadius:'4px 4px 0 0', height:`${(val/maxVal)*148}px`, transition:'all 0.3s ease', ...barStyle }}/>
                {isMid&&<span style={{ fontSize:9, color:'#06b6d4', fontFamily:'JetBrains Mono,monospace', marginTop:2 }}>mid</span>}
              </div>
            )
          })}
        </div>
        {step.message&&<p style={{ fontSize:13, color:'#94a3b8', textAlign:'center' }}>{step.message}</p>}
      </div>
    )
  }

  function getStepMeta(step) {
    return {
      stepType: step.phase,
      context: { array:step.array, target:step.target, left:step.left, right:step.right, mid:step.mid, midVal:step.midVal, phase:step.phase }
    }
  }

  return (
    <div>
      <div style={{ display:'flex', gap:8, marginBottom:16, flexWrap:'wrap' }}>
        <span style={{ fontSize:13, color:'#94a3b8', alignSelf:'center' }}>Config:</span>
        {CONFIGS.map((c,i)=>(
          <button key={i} onClick={()=>setCfg(i)} style={{ padding:'4px 12px', borderRadius:8, fontSize:12, cursor:'pointer', fontFamily:'JetBrains Mono,monospace', border:cfg===i?'1px solid rgba(124,58,237,0.5)':'1px solid rgba(255,255,255,0.08)', background:cfg===i?'rgba(124,58,237,0.2)':'rgba(255,255,255,0.04)', color:cfg===i?'#a855f7':'#94a3b8' }}>search {c.target}</button>
        ))}
      </div>
      <VisualizerEngine algorithmName="Binary Search" steps={steps} renderStep={renderStep} getStepMeta={getStepMeta} />
    </div>
  )
}
