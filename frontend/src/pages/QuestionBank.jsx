import { useState, useEffect } from 'react'
import { useProgress } from '../context/ProgressContext'

function QuestionCard({ question, onAnswer }) {
  const [selected, setSelected] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSelect(idx) {
    if (selected !== null) return
    setSelected(idx)
    setLoading(true)
    try {
      const res = await fetch('/api/questions/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: question.id, selected: idx })
      })
      const data = await res.json()
      setResult(data)
      onAnswer(question.topic, data.correct)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="glass" style={{ padding: 24, marginBottom: 20 }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        <span className={`badge badge-${question.difficulty}`}>{question.difficulty}</span>
        <span className="badge badge-accent">{question.topic.replace('_', ' ')}</span>
      </div>
      <h3 style={{ fontSize: 18, fontWeight: 500, lineHeight: 1.5, marginBottom: 20 }}>
        {question.question}
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {question.options.map((opt, i) => {
          let cls = 'glass'
          if (selected === i) cls += ' answer-selected'
          if (result) {
            if (i === result.answer) cls += ' answer-correct'
            else if (selected === i && i !== result.answer) cls += ' answer-wrong'
          }
          return (
            <button key={i} onClick={() => handleSelect(i)} disabled={selected !== null || loading}
              className={cls} style={{
                textAlign: 'left', padding: '12px 16px', borderRadius: 8, fontSize: 15,
                border: '1px solid var(--border)', cursor: selected === null ? 'pointer' : 'default',
                color: 'var(--text-primary)', transition: 'all 0.2s', background: 'rgba(255,255,255,0.02)'
              }}
              onMouseEnter={e => { if(selected===null) { e.currentTarget.style.background='rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor='rgba(255,255,255,0.15)' } }}
              onMouseLeave={e => { if(selected===null) { e.currentTarget.style.background='rgba(255,255,255,0.02)'; e.currentTarget.style.borderColor='var(--border)' } }}
            >
              <span style={{ display:'inline-block', width:24, color:'#64748b', fontWeight:600 }}>{String.fromCharCode(65+i)}.</span> {opt}
            </button>
          )
        })}
      </div>
      {result && (
        <div style={{ marginTop: 20, padding: 16, borderRadius: 8, background: result.correct ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', border: `1px solid ${result.correct ? 'rgba(16,185,129,0.3)' : 'rgba(239,68,68,0.3)'}` }}>
          <p style={{ fontWeight: 600, color: result.correct ? '#10b981' : '#ef4444', marginBottom: 8 }}>
            {result.correct ? '✅ Correct!' : '❌ Incorrect'}
          </p>
          <p style={{ fontSize: 14, color: '#e2e8f0', lineHeight: 1.6 }}>{result.explanation}</p>
        </div>
      )}
    </div>
  )
}

export default function QuestionBank() {
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const { TOPICS, TOPIC_LABELS, recordAnswer } = useProgress()

  useEffect(() => {
    async function fetchQ() {
      setLoading(true)
      const url = filter === 'all' ? '/api/questions?limit=20' : `/api/questions?topic=${filter}`
      try {
        const res = await fetch(url)
        const data = await res.json()
        // Randomize order
        setQuestions((data.questions||[]).sort(() => Math.random() - 0.5))
      } finally {
        setLoading(false)
      }
    }
    fetchQ()
  }, [filter])

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ marginBottom: 40 }}>
        <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 12 }}>Question Bank</h1>
        <p style={{ color: '#94a3b8' }}>Test your knowledge with GATE-level MCQs. Progress is tracked automatically.</p>
      </div>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 32 }}>
        <button onClick={() => setFilter('all')} style={{
          padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 500, cursor: 'pointer',
          background: filter === 'all' ? 'var(--accent)' : 'rgba(255,255,255,0.06)',
          border: filter === 'all' ? '1px solid var(--accent-light)' : '1px solid var(--border)',
          color: filter === 'all' ? '#fff' : '#cbd5e1'
        }}>All Topics</button>
        {TOPICS.map(t => (
          <button key={t} onClick={() => setFilter(t)} style={{
            padding: '6px 14px', borderRadius: 20, fontSize: 13, fontWeight: 500, cursor: 'pointer',
            background: filter === t ? 'var(--accent)' : 'rgba(255,255,255,0.06)',
            border: filter === t ? '1px solid var(--accent-light)' : '1px solid var(--border)',
            color: filter === t ? '#fff' : '#cbd5e1'
          }}>{TOPIC_LABELS[t]}</button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60, color: '#64748b' }}>
          <div className="spinner" style={{ width: 32, height: 32, border: '3px solid rgba(124,58,237,0.3)', borderTopColor: '#7c3aed', borderRadius: '50%', margin: '0 auto 16px' }} />
          Loading questions...
        </div>
      ) : (
        <div>
          {questions.map(q => <QuestionCard key={q.id} question={q} onAnswer={recordAnswer} />)}
          {questions.length === 0 && <p style={{ color: '#64748b', textAlign: 'center', padding: 40 }}>No questions found for this topic.</p>}
        </div>
      )}
    </div>
  )
}
