import { useProgress } from '../context/ProgressContext'
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer, Tooltip } from 'recharts'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const { progress, TOPICS, TOPIC_LABELS, radarData, getWeakAreas, totalStreak, resetProgress } = useProgress()
  const weakAreas = getWeakAreas()

  const totalAttempted = TOPICS.reduce((acc, t) => acc + (progress[t]?.total || 0), 0)
  const totalCorrect = TOPICS.reduce((acc, t) => acc + (progress[t]?.correct || 0), 0)
  const overallAcc = totalAttempted ? Math.round((totalCorrect / totalAttempted) * 100) : 0

  return (
    <div style={{ maxWidth: 1000, margin: '0 auto', padding: '40px 24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40 }}>
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 700, marginBottom: 8 }}>Progress Dashboard</h1>
          <p style={{ color: '#94a3b8' }}>Track your mastery across algorithm topics.</p>
        </div>
        <button className="btn-ghost" onClick={() => { if(confirm('Reset all progress?')) resetProgress() }}>
          Reset Data
        </button>
      </div>

      {totalAttempted === 0 ? (
        <div className="glass" style={{ padding: 60, textAlign: 'center' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>📊</div>
          <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12 }}>No Data Yet</h2>
          <p style={{ color: '#94a3b8', marginBottom: 24 }}>Solve some questions in the Question Bank to see your radar chart and weak areas here.</p>
          <Link to="/questions" style={{ textDecoration: 'none' }}><button className="btn-primary">Go to Question Bank</button></Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>
          {/* Left Col: Chart & Stats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div className="glass" style={{ padding: 24 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 24, color: '#e2e8f0' }}>Topic Mastery (Radar)</h3>
              <div style={{ height: 300, width: '100%' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="topic" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{ background: '#1e1b4b', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 8, color: '#fff' }}
                      itemStyle={{ color: '#06b6d4' }}
                      formatter={(val) => [`${val}%`, 'Accuracy']}
                    />
                    <Radar name="Accuracy" dataKey="accuracy" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.3} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
              <div className="glass" style={{ padding: 20, textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#f1f5f9' }}>{overallAcc}%</div>
                <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>Overall Accuracy</div>
              </div>
              <div className="glass" style={{ padding: 20, textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#f1f5f9' }}>{totalAttempted}</div>
                <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>Questions Attempted</div>
              </div>
              <div className="glass" style={{ padding: 20, textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#f59e0b' }}>🔥 {totalStreak}</div>
                <div style={{ fontSize: 12, color: '#94a3b8', marginTop: 4 }}>Current Streak</div>
              </div>
            </div>
          </div>

          {/* Right Col: Weak Areas & Topics */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            {weakAreas.length > 0 && (
              <div className="glass-accent" style={{ padding: 24, background: 'rgba(239,68,68,0.02)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <span style={{ fontSize: 20 }}>🎯</span>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: '#e2e8f0' }}>Target Weak Areas</h3>
                </div>
                <p style={{ fontSize: 14, color: '#94a3b8', marginBottom: 20 }}>Focus on these topics to improve your overall score.</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {weakAreas.map((w, i) => (
                    <div key={w.topic} style={{ background: 'rgba(0,0,0,0.2)', padding: '12px 16px', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ fontWeight: 500, color: '#f1f5f9', fontSize: 14 }}>{i+1}. {w.label}</div>
                        <div style={{ fontSize: 12, color: '#64748b', marginTop: 2 }}>{w.accuracy}% accuracy ({w.total} attempts)</div>
                      </div>
                      <Link to="/questions" style={{ textDecoration: 'none' }}>
                        <button className="btn-ghost" style={{ color: '#a855f7', background: 'rgba(168,85,247,0.1)' }}>Drill</button>
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="glass" style={{ padding: 24 }}>
              <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 20, color: '#e2e8f0' }}>All Topics</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {TOPICS.map(t => {
                  const p = progress[t]
                  if (!p || p.total === 0) return null
                  const acc = Math.round((p.correct / p.total) * 100)
                  return (
                    <div key={t}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                        <span style={{ color: '#e2e8f0' }}>{TOPIC_LABELS[t]}</span>
                        <span style={{ color: acc >= 70 ? '#10b981' : acc >= 40 ? '#f59e0b' : '#ef4444' }}>{acc}%</span>
                      </div>
                      <div className="progress-bar" style={{ background: 'rgba(255,255,255,0.05)' }}>
                        <div className="progress-fill" style={{ width: `${acc}%`, background: acc >= 70 ? '#10b981' : acc >= 40 ? '#f59e0b' : '#ef4444' }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
