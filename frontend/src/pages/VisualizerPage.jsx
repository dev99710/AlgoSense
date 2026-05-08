import { useParams, Navigate, Link } from 'react-router-dom'
import BubbleSort from '../components/visualizers/BubbleSort'
import SelectionSort from '../components/visualizers/SelectionSort'
import InsertionSort from '../components/visualizers/InsertionSort'
import MergeSort from '../components/visualizers/MergeSort'
import QuickSort from '../components/visualizers/QuickSort'
import BinarySearch from '../components/visualizers/BinarySearch'

const MAP = {
  'bubble-sort': BubbleSort,
  'selection-sort': SelectionSort,
  'insertion-sort': InsertionSort,
  'merge-sort': MergeSort,
  'quick-sort': QuickSort,
  'binary-search': BinarySearch,
}

const LIST = Object.keys(MAP).map(k => ({ id: k, name: k.split('-').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ') }))

export default function VisualizerPage() {
  const { algo } = useParams()

  if (!algo) {
    return <Navigate to="/visualizer/bubble-sort" replace />
  }

  const Component = MAP[algo]
  if (!Component) return <Navigate to="/visualizer/bubble-sort" replace />

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 61px)', overflow: 'hidden' }}>
      {/* Sidebar */}
      <aside style={{ width: 240, borderRight: '1px solid var(--border)', background: 'rgba(255,255,255,0.02)', padding: '20px 0', overflowY: 'auto' }}>
        <h3 style={{ fontSize: 12, fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', padding: '0 20px', marginBottom: 12 }}>
          Algorithms
        </h3>
        <ul style={{ listStyle: 'none' }}>
          {LIST.map(l => {
            const active = l.id === algo
            return (
              <li key={l.id}>
                <Link to={`/visualizer/${l.id}`} style={{
                  display: 'block', padding: '8px 20px', textDecoration: 'none', fontSize: 14,
                  color: active ? '#f1f5f9' : '#94a3b8', background: active ? 'rgba(124,58,237,0.1)' : 'transparent',
                  borderRight: active ? '2px solid var(--accent)' : '2px solid transparent',
                  fontWeight: active ? 500 : 400
                }}>
                  {l.name}
                </Link>
              </li>
            )
          })}
        </ul>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, overflowY: 'auto', padding: '40px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>
            {LIST.find(l=>l.id===algo)?.name}
          </h1>
          <p style={{ color: '#94a3b8', marginBottom: 32 }}>Step-by-step visualization with live AI explanations.</p>
          <Component />
        </div>
      </main>
    </div>
  )
}
