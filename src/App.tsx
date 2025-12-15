import { useEffect, useMemo, useState } from 'react'
import { getUsers, type User } from './api/users'

export default function App() {
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')
  const [users, setUsers] = useState<User[]>([])

  const hasUsers = useMemo(() => users.length > 0, [users])

  useEffect(() => {
    // Limpieza opcional si el usuario sale rápido mientras carga
    const controller = new AbortController()
    return () => controller.abort()
  }, [])

  async function handleLoadUsers() {
    setError('')
    setLoading(true)
    try {
      const controller = new AbortController()
      const data = await getUsers(controller.signal)
      setUsers(data)
    } catch (e: any) {
      setError(e?.message ?? 'Ocurrió un error al cargar usuarios')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1>Consumir una API con React</h1>
      <p className="small">
        Proyecto mínimo (React + Vite + TS) listo para Docker con Nginx.
      </p>

      <div className="row">
        <div className="card">
          <span className="badge">Demo</span>
          <h2 style={{ marginTop: 10, marginBottom: 10 }}>Contador</h2>

          <p>Valor actual: <b>{count}</b></p>
          <button onClick={() => setCount((c) => c + 1)}>Sumar +1</button>
        </div>

        <div className="card">
          <span className="badge">Fetch</span>
          <h2 style={{ marginTop: 10, marginBottom: 10 }}>Usuarios (API)</h2>

          <button onClick={handleLoadUsers} disabled={loading}>
            {loading ? 'Cargando...' : hasUsers ? 'Recargar usuarios' : 'Cargar usuarios'}
          </button>

          {error && <div className="error" style={{ marginTop: 12 }}>{error}</div>}

          <ul className="list">
            {users.map((u) => (
              <li key={u.id}>
                <div style={{ fontWeight: 700 }}>{u.name}</div>
                <div className="small">{u.email}</div>
                <div className="small">{u.phone}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="small" style={{ marginTop: 18 }}>
        Tip: Si lo abres en Docker, entra por <b>http://localhost:8080</b>.
      </p>
    </div>
  )
}
