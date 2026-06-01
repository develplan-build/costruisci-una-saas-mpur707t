import { useEffect, useMemo, useState } from 'react'
import { API_URL } from '../config'

type Automation = {
  id: number
  name: string
  runs: number
  successRate: number
  status: string
}

export function AutomationsPage() {
  const [items, setItems] = useState<Automation[]>([])
  const [status, setStatus] = useState('Tutte')
  const [sortBy, setSortBy] = useState('runs')

  useEffect(() => {
    fetch(`${API_URL}/api/automations`).then((res) => res.json()).then(setItems)
  }, [])

  const view = useMemo(() => {
    const filtered = items.filter((item) => status === 'Tutte' || item.status === status)
    return [...filtered].sort((a, b) => sortBy === 'successRate' ? b.successRate - a.successRate : b.runs - a.runs)
  }, [items, sortBy, status])

  return (
    <div className="page-grid">
      <section className="glass-card toolbar-card">
        <div className="toolbar-row">
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option>Tutte</option>
            <option>Attiva</option>
            <option>Schedulata</option>
            <option>In revisione</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="runs">Ordina per esecuzioni</option>
            <option value="successRate">Ordina per successo</option>
          </select>
          <button className="secondary-button" onClick={() => { setStatus('Tutte'); setSortBy('runs') }}>Reset vista</button>
        </div>
      </section>

      <section className="automation-grid">
        {view.map((item) => (
          <article key={item.id} className="glass-card automation-card">
            <div className="panel-head">
              <div>
                <h3>{item.name}</h3>
                <p>{item.runs} esecuzioni</p>
              </div>
              <span className={`status-pill ${item.status === 'Attiva' ? 'success' : item.status === 'Schedulata' ? 'info' : 'warning'}`}>{item.status}</span>
            </div>
            <div className="automation-metrics">
              <div><strong>{item.successRate}%</strong><span>success rate</span></div>
              <div><strong>{item.runs}</strong><span>runs</span></div>
            </div>
            <button className="primary-button" onClick={() => setItems((current) => current.map((entry) => entry.id === item.id ? { ...entry, runs: entry.runs + 1 } : entry))}>Esegui test</button>
          </article>
        ))}
      </section>
    </div>
  )
}
