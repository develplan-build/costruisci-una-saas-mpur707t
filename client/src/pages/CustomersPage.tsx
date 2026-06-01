import { useEffect, useMemo, useState } from 'react'
import { API_URL } from '../config'

type Customer = {
  id: number
  company: string
  owner: string
  plan: string
  mrr: number
  status: string
  health: string
  lastContact: string
}

export function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([])
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('Tutti')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`${API_URL}/api/customers`).then((res) => res.json()).then((json) => {
      setCustomers(json)
      setLoading(false)
    })
  }, [])

  const filtered = useMemo(() => {
    return customers.filter((customer) => {
      const matchesQuery = customer.company.toLowerCase().includes(query.toLowerCase()) || customer.owner.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = statusFilter === 'Tutti' || customer.status === statusFilter
      return matchesQuery && matchesStatus
    })
  }, [customers, query, statusFilter])

  if (loading) return <div className="page-state glass-card">Caricamento clienti...</div>

  return (
    <div className="page-grid">
      <section className="glass-card toolbar-card">
        <div className="toolbar-row">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cerca azienda o owner" />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option>Tutti</option>
            <option>Attivo</option>
            <option>Trial</option>
            <option>Rischio</option>
          </select>
          <button className="secondary-button" onClick={() => { setQuery(''); setStatusFilter('Tutti') }}>Reset filtri</button>
        </div>
      </section>

      <section className="glass-card table-card">
        <div className="panel-head">
          <div><h3>Clienti e account health</h3><p>{filtered.length} account visibili</p></div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Azienda</th>
                <th>Owner</th>
                <th>Piano</th>
                <th>MRR</th>
                <th>Status</th>
                <th>Health</th>
                <th>Ultimo contatto</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((customer) => (
                <tr key={customer.id}>
                  <td>{customer.company}</td>
                  <td>{customer.owner}</td>
                  <td>{customer.plan}</td>
                  <td>€{customer.mrr.toLocaleString('it-IT')}</td>
                  <td><span className={`status-pill ${customer.status === 'Attivo' ? 'success' : customer.status === 'Trial' ? 'info' : 'warning'}`}>{customer.status}</span></td>
                  <td>{customer.health}</td>
                  <td>{new Date(customer.lastContact).toLocaleDateString('it-IT')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
