import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const ProgressContext = createContext(null)

const TOPICS = ['sorting','searching','graphs','trees','dynamic_programming','greedy','backtracking','complexity']
const TOPIC_LABELS = {
  sorting: 'Sorting', searching: 'Searching', graphs: 'Graphs', trees: 'Trees',
  dynamic_programming: 'Dynamic Prog.', greedy: 'Greedy', backtracking: 'Backtracking', complexity: 'Complexity'
}

function defaultTopic() {
  return { correct: 0, total: 0, streak: 0 }
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => {
    try {
      const saved = localStorage.getItem('algosense_progress')
      if (saved) return JSON.parse(saved)
    } catch {}
    const p = {}
    TOPICS.forEach(t => { p[t] = defaultTopic() })
    return p
  })

  const [totalStreak, setTotalStreak] = useState(() => {
    try { return parseInt(localStorage.getItem('algosense_streak') || '0') } catch { return 0 }
  })

  useEffect(() => {
    localStorage.setItem('algosense_progress', JSON.stringify(progress))
  }, [progress])

  useEffect(() => {
    localStorage.setItem('algosense_streak', String(totalStreak))
  }, [totalStreak])

  const recordAnswer = useCallback((topic, correct) => {
    setProgress(prev => {
      const t = prev[topic] || defaultTopic()
      return {
        ...prev,
        [topic]: {
          correct: t.correct + (correct ? 1 : 0),
          total: t.total + 1,
          streak: correct ? t.streak + 1 : 0,
        }
      }
    })
    if (correct) setTotalStreak(s => s + 1)
    else setTotalStreak(0)

    // Sync to backend (fire and forget)
    fetch('/api/progress/record', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic, correct }),
    }).catch(() => {})
  }, [])

  const getAccuracy = useCallback((topic) => {
    const t = progress[topic]
    if (!t || t.total === 0) return null
    return Math.round((t.correct / t.total) * 100)
  }, [progress])

  const getWeakAreas = useCallback(() => {
    return TOPICS
      .filter(t => progress[t]?.total > 0)
      .map(t => ({ topic: t, label: TOPIC_LABELS[t], accuracy: getAccuracy(t), total: progress[t].total }))
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 3)
  }, [progress, getAccuracy])

  const resetProgress = useCallback(() => {
    const p = {}
    TOPICS.forEach(t => { p[t] = defaultTopic() })
    setProgress(p)
    setTotalStreak(0)
  }, [])

  const radarData = TOPICS.map(t => ({
    topic: TOPIC_LABELS[t],
    accuracy: getAccuracy(t) ?? 0,
    fullMark: 100,
  }))

  return (
    <ProgressContext.Provider value={{
      progress, TOPICS, TOPIC_LABELS,
      recordAnswer, getAccuracy, getWeakAreas,
      resetProgress, totalStreak, radarData,
    }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  return useContext(ProgressContext)
}
