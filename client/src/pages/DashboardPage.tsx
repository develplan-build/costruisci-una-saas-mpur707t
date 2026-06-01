import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { API_URL } from '../config'

type OverviewResponse = {
  kpis: Record<string, { value: number; trend: number; label: string }>
  revenueSeries: Array<{ name: string; revenue: number; users: number }>
  pipeline: Array<{ stage: string; value: number }>
  activities: Array<{ id: number; title: string; user: string; status: string; time: string }>
}

const colors = ['#00E5CC', '#22c55e', '#8b5cf6', '#f59e0b']

export function DashboardPage() {
  const [data, setData] = useState<OverviewResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadOverview = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_URL}/api/overview`)
      const json = await response.json()
      setData(json)
      setError('')
    } catch {
      setError('Impossibile caricare i dati della dashboard.')
    } finally {
      setLoading(false)
    }
  }

  const refreshKpis = async () => {
    await fetch(`${API_URL}/api/kpis/refresh`, { method: 'POST' })
    await loadOverview()
  }

  useEffect(() => {
    loadOverview()
  }, [])

  if (loading) return <div className="page-state glass-card">Caricamento dashboard in corso...</div>
  if (error || !data) return <div className="page-state glass-card error-state">{error}</div>

  return (
    <div className="page-grid">
      <section className="kpi-grid">
        {Object.values(data.kpis).map((item) => (
          <article key={item.label} className="glass-card kpi-card">
            <span>{item.label}</span>
            <strong>{typeof item.value === 'number' && item.value > 1000 ? item.value.toLocaleString('it-IT') : item.value}%</strong>
            <p className="trend-positive">+{item.trend}% vs mese scorso</p>
          </article>
        ))}
      </section>

      <section className="panel-grid two-col">
        <article className="glass-card chart-card">
          <div className="panel-head">
            <div><h3>Revenue momentum</h3><p>Andamento MRR e utenti attivi</p></div>
            <button className="secondary-button" onClick={refreshKpis}>Aggiorna KPI</button>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data.revenueSeries}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: '#0b1116', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16 }} />
              <Line type="monotone" dataKey="revenue" stroke="#00E5CC" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="users" stroke="#8b5cf6" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </article>

        <article className="glass-card chart-card">
          <div className="panel-head">
            <div><h3>Pipeline conversion</h3><p>Distribuzione opportunità per stage</p></div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data.pipeline}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
              <XAxis dataKey="stage" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ background: '#0b1116', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16 }} />
              <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                {data.pipeline.map((entry, index) => <Cell key={entry.stage} fill={colors[index % colors.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </article>
      </section>

      <section className="glass-card activity-card">
        <div className="panel-head">
          <div><h3>Attività recenti</h3><p>Timeline operativa del workspace</p></div>
          <button className="secondary-button" onClick={loadOverview}>Ricarica</button>
        </div>
        <div className="activity-list">
          {data.activities.map((activity) => (
            <div key={activity.id} className="activity-row">
              <div>
                <strong>{activity.title}</strong>
                <p>{activity.user}</p>
              </div>
              <div className="activity-meta">
                <span className={`status-pill ${activity.status}`}>{activity.status}</span>
                <span>{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
