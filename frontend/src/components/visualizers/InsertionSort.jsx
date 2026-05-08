import { useMemo, useState } from 'react'
import VisualizerEngine from './VisualizerEngine'

function generateSteps(input) {
  const arr=[...input], steps=[], n=arr.length
  steps.push({ array:[...arr], active:-1, comparing:-1, sortedTo:0, message:'Insertion Sort: we grow a sorted subarray one element at a time.' })
  for (let i=1; i<n; i++) {
    const key=arr[i]
    let j=i-1
    steps.push({ array:[...arr], active:i, comparing:j, key, sortedTo:i, pass:i })
    while (j>=0 && arr[j]>key) {
      arr[j+1]=arr[j]
      steps.push({ array:[...arr], active:j+1, comparing:j, key, sortedTo:i, shifting:true, pass:i })
      j--
    }
    arr[j+1]=key
    steps.push({ array:[...arr], active:j+1, comparing:-1, key, sortedTo:i+1, placed:true, pass:i })
  }
  steps.push({ array:[...arr], active:-1, comparing:-1, sortedTo:n, message:'✅ Insertion Sort complete!' })
  return steps
}

const PRESETS=[[5,3,8,1,9,2,7],[64,25,12,22,11],[1,2,3,4,5],[5,4,3,2,1]]

export default function InsertionSort() {
  const [preset,setPreset]=useState(0)
  const steps=useMemo(()=>generateSteps(PRESETS[preset]),[preset])
  const maxVal=Math.max(...PRESETS[preset])

  function renderStep(step) {
    return (
      <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
        <div style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
          {[['#06b6d4','Key Element'],['#f59e0b','Comparing'],['#10b981','Sorted'],['#7c3aed','Unsorted']].map(([c,l])=>(
            <span key={l} style={{ display:'flex', alignItems:'center', gap:6, fontSize:12, color:'#94a3b8' }}>
              <span style={{ width:10, height:10, borderRadius:2, background:c, display:'inline-block' }}/>{l}
            </span>
          ))}
          {step.key!==undefined&&<span style={{ marginLeft:'auto', fontSize:12, color:'#475569', fontFamily:'JetBrains Mono,monospace' }}>Key: {step.key}</span>}
        </div>
        <div style={{ display:'flex', alignItems:'flex-end', gap:4, height:180 }}>
          {step.array.map((val,idx)=>{
            const isActive=idx===step.active
            const isComparing=idx===step.comparing
            const isSorted=idx<step.sortedTo
            let cls='bar-default'
            if (isSorted) cls='bar-sorted'
            if (isComparing) cls='bar-comparing'
            if (isActive) cls=step.shifting?'bar-swapped':'bar-found' // cyan for key
            const style={
              width:'100%', borderRadius:'4px 4px 0 0', height:`${(val/maxVal)*148}px`, transition:'height 0.25s ease',
              ...(isActive&&!step.shifting&&{ background:'linear-gradient(180deg,#06b6d4 0%,#0891b2 100%)', boxShadow:'0 0 12px rgba(6,182,212,0.6)' })
            }
            return (
              <div key={idx} style={{ flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:4 }}>
                <span style={{ fontSize:11, color:'#94a3b8', fontFamily:'JetBrains Mono,monospace' }}>{val}</span>
                <div className={isActive&&!step.shifting?'':cls} style={style}/>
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
      stepType: step.placed?'insert':step.shifting?'shift':step.message?.includes('✅')?'done':'compare',
      context: { array:step.array, active:step.active, comparing:step.comparing, key:step.key, pass:step.pass, shifting:step.shifting }
    }
  }

  return (
    <div>
      <div style={{ display:'flex', gap:8, marginBottom:16, flexWrap:'wrap' }}>
        <span style={{ fontSize:13, color:'#94a3b8', alignSelf:'center' }}>Preset:</span>
        {PRESETS.map((p,i)=>(
          <button key={i} onClick={()=>setPreset(i)} style={{ padding:'4px 12px', borderRadius:8, fontSize:12, cursor:'pointer', fontFamily:'JetBrains Mono,monospace', border:preset===i?'1px solid rgba(124,58,237,0.5)':'1px solid rgba(255,255,255,0.08)', background:preset===i?'rgba(124,58,237,0.2)':'rgba(255,255,255,0.04)', color:preset===i?'#a855f7':'#94a3b8' }}>[{p.join(',')}]</button>
        ))}
      </div>
      <VisualizerEngine algorithmName="Insertion Sort" steps={steps} renderStep={renderStep} getStepMeta={getStepMeta} />
    </div>
  )
}
