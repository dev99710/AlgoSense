import { useState, useCallback, useRef } from 'react'

export default function useGroqStream() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const abortRef = useRef(null)

  const explain = useCallback(async (stepData) => {
    if (abortRef.current) {
      abortRef.current.abort()
    }
    const controller = new AbortController()
    abortRef.current = controller

    setText('')
    setLoading(true)

    try {
      const response = await fetch('/api/ai/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(stepData),
        signal: controller.signal,
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      const reader = response.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        const lines = chunk.split('\n')

        for (const line of lines) {
          if (!line.startsWith('data: ')) continue
          const data = line.slice(6).trim()
          if (data === '[DONE]') break
          try {
            const parsed = JSON.parse(data)
            if (parsed.text) setText(prev => prev + parsed.text)
            if (parsed.error) setText(`⚠️ ${parsed.error}`)
          } catch {}
        }
      }
    } catch (err) {
      if (err.name !== 'AbortError') {
        setText('⚠️ Could not connect to AI. Make sure the backend is running.')
      }
    } finally {
      setLoading(false)
    }
  }, [])

  const clear = useCallback(() => {
    if (abortRef.current) abortRef.current.abort()
    setText('')
    setLoading(false)
  }, [])

  return { text, loading, explain, clear }
}
