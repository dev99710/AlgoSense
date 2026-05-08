import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Home from './pages/Home'
import VisualizerPage from './pages/VisualizerPage'
import QuestionBank from './pages/QuestionBank'
import Dashboard from './pages/Dashboard'
import { ProgressProvider } from './context/ProgressContext'

export default function App() {
  return (
    <ProgressProvider>
      <BrowserRouter>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/visualizer/:algo?" element={<VisualizerPage />} />
              <Route path="/questions" element={<QuestionBank />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </ProgressProvider>
  )
}