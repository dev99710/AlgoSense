import { Link, useLocation } from 'react-router-dom'
import { useProgress } from '../../context/ProgressContext'

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/visualizer', label: 'Visualizer' },
  { to: '/questions', label: 'Question Bank' },
  { to: '/dashboard', label: 'Dashboard' },
]

export default function Navbar() {
  const location = useLocation()
  const { totalStreak } = useProgress()

  return (
    <nav className="navbar" style={{ padding: '0 24px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', height: 60, gap: 8 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginRight: 32 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 16, fontWeight: 700, color: '#fff', flexShrink: 0,
            boxShadow: '0 0 16px rgba(124,58,237,0.5)'
          }}>A</div>
          <span style={{ fontWeight: 700, fontSize: 17, color: '#f1f5f9', letterSpacing: '-0.01em' }}>
            Algo<span style={{ color: '#a855f7' }}>Sense</span>
          </span>
        </Link>

        {/* Nav links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
          {NAV.map(({ to, label }) => {
            const active = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to)
            return (
              <Link key={to} to={to} style={{
                padding: '6px 14px',
                borderRadius: 8,
                textDecoration: 'none',
                fontSize: 14,
                fontWeight: active ? 600 : 400,
                color: active ? '#f1f5f9' : '#94a3b8',
                background: active ? 'rgba(124,58,237,0.2)' : 'transparent',
                border: active ? '1px solid rgba(124,58,237,0.3)' : '1px solid transparent',
                transition: 'all 0.15s ease',
              }}
                onMouseEnter={e => { if (!active) { e.target.style.color = '#f1f5f9'; e.target.style.background = 'rgba(255,255,255,0.06)' }}}
                onMouseLeave={e => { if (!active) { e.target.style.color = '#94a3b8'; e.target.style.background = 'transparent' }}}
              >
                {label}
              </Link>
            )
          })}
        </div>

        {/* Streak badge */}
        {totalStreak > 0 && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)',
            borderRadius: 20, padding: '4px 12px', fontSize: 13, fontWeight: 600, color: '#f59e0b'
          }}>
            🔥 {totalStreak} streak
          </div>
        )}

        <a href="https://console.groq.com" target="_blank" rel="noopener noreferrer" style={{
          display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px',
          borderRadius: 8, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          fontSize: 12, fontWeight: 500, color: '#94a3b8', textDecoration: 'none',
          transition: 'all 0.15s'
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', display: 'inline-block' }} />
          AI Live
        </a>
      </div>
    </nav>
  )
}
