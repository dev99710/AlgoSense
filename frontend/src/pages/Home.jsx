import { useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'

const ALGORITHMS = [
  { id: 'bubble-sort', title: 'Bubble Sort', desc: 'Simple comparison-based sorting', tags: ['Sorting', 'O(n²)'], color: '#f59e0b' },
  { id: 'selection-sort', title: 'Selection Sort', desc: 'Find minimum and swap', tags: ['Sorting', 'O(n²)'], color: '#a855f7' },
  { id: 'insertion-sort', title: 'Insertion Sort', desc: 'Build sorted array one by one', tags: ['Sorting', 'O(n²)'], color: '#06b6d4' },
  { id: 'merge-sort', title: 'Merge Sort', desc: 'Divide and conquer sorting', tags: ['Sorting', 'O(n log n)'], color: '#10b981' },
  { id: 'quick-sort', title: 'Quick Sort', desc: 'Partition around a pivot', tags: ['Sorting', 'O(n log n)'], color: '#ef4444' },
  { id: 'binary-search', title: 'Binary Search', desc: 'Fast search on sorted arrays', tags: ['Searching', 'O(log n)'], color: '#3b82f6' },
]

export default function Home() {
  return (
    <div style={{ maxWidth: 1280, margin: '0 auto', padding: '60px 24px', display: 'flex', flexDirection: 'column', gap: 64 }}>
      {/* Hero Section */}
      <section style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto' }}>
        <h1 style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.1, marginBottom: 24, letterSpacing: '-0.02em' }}>
          Master Algorithms with <span className="gradient-text">Live AI Explanations</span>
        </h1>
        <p style={{ fontSize: 18, color: '#94a3b8', lineHeight: 1.6, marginBottom: 40 }}>
          Interactive visualizations for GATE and placement prep. Step through algorithms, see what happens, and get real-time context-aware explanations powered by Groq.
        </p>
        <div style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
          <Link to="/visualizer" style={{ textDecoration: 'none' }}><button className="btn-primary">Start Visualizing</button></Link>
          <Link to="/questions" style={{ textDecoration: 'none' }}><button className="btn-secondary">Take a Quiz</button></Link>
        </div>
      </section>

      {/* Algorithms Grid */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <h2 style={{ fontSize: 24, fontWeight: 700 }}>Algorithms</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
          {ALGORITHMS.map(algo => (
            <Link key={algo.id} to={`/visualizer/${algo.id}`} className="glass" style={{
              display: 'block', textDecoration: 'none', padding: 24, transition: 'transform 0.2s, box-shadow 0.2s',
              cursor: 'pointer'
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 12px 30px ${algo.color}22`; e.currentTarget.style.borderColor = `${algo.color}66` }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${algo.color}22`, color: algo.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: '#f1f5f9', marginBottom: 8 }}>{algo.title}</h3>
              <p style={{ fontSize: 14, color: '#94a3b8', marginBottom: 16 }}>{algo.desc}</p>
              <div style={{ display: 'flex', gap: 8 }}>
                {algo.tags.map(t => <span key={t} style={{ fontSize: 11, padding: '2px 8px', borderRadius: 12, background: 'rgba(255,255,255,0.06)', color: '#cbd5e1' }}>{t}</span>)}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
