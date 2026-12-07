import { useEffect, useState } from 'react'

const API = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export default function App() {
  const [health, setHealth] = useState('checking...')
  const [todos, setTodos] = useState([])

  useEffect(() => {
    fetch(`${API}/api/health`).then(r => r.json()).then(d => setHealth(d.backend)).catch(() => setHealth('not reachable'))
    fetch(`${API}/api/todos`).then(r => r.json()).then(setTodos).catch(() => {})
  }, [])

  return (
    <main className="wrap">
      <h1>Frontend + Backend Test App</h1>
      <p>Backend: <strong>{health}</strong></p>
      <ul>{todos.map(t => <li key={t.id}>{t.done ? '✅' : '⬜'} {t.title}</li>)}</ul>
    </main>
  )
}
