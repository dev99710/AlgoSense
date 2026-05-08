export default function AIPanel({ text, loading, algorithm, stepIndex }) {
  const isEmpty = !text && !loading

  return (
    <div className="glass-accent" style={{ padding: 20, minHeight: 160, display: 'flex', flexDirection: 'column', gap: 12 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 8, height: 8, borderRadius: '50%',
          background: loading ? '#f59e0b' : text ? '#10b981' : '#475569',
          boxShadow: loading ? '0 0 8px rgba(245,158,11,0.8)' : text ? '0 0 6px rgba(16,185,129,0.6)' : 'none',
          transition: 'all 0.3s',
          flexShrink: 0,
        }} />
        <span style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
          Groq AI · {algorithm}
        </span>
        {stepIndex !== undefined && (
          <span style={{ marginLeft: 'auto', fontSize: 11, color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>
            step {stepIndex}
          </span>
        )}
      </div>

      {/* Content */}
      <div style={{
        flex: 1,
        fontSize: 14,
        lineHeight: 1.7,
        color: isEmpty ? '#475569' : '#e2e8f0',
        fontStyle: isEmpty ? 'italic' : 'normal',
      }}>
        {isEmpty && (
          <span>AI explanation will appear here as you step through the algorithm…</span>
        )}

        {loading && !text && (
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', color: '#94a3b8' }}>
            <div className="shimmer" style={{ width: '100%', height: 14, borderRadius: 4 }} />
          </div>
        )}

        {text && (
          <>
            {text}
            {loading && <span className="ai-cursor" />}
          </>
        )}
      </div>

      {/* Footer tip */}
      {!isEmpty && (
        <div style={{
          fontSize: 11, color: '#475569', display: 'flex', alignItems: 'center', gap: 6,
          borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 10,
        }}>
          <span>⚡</span> Powered by Groq · llama-3.3-70b-versatile
        </div>
      )}
    </div>
  )
}
