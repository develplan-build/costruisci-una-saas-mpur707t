import { FormEvent, useEffect, useMemo, useState } from 'react'
import { API_URL } from '../config'

type Task = {
  id: number
  title: string
  assignee: string
  priority: string
  dueDate: string
  status: string
}

export function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [filter, setFilter] = useState('Tutti')
  const [feedback, setFeedback] = useState('')
  const [form, setForm] = useState({ title: '', assignee: '', priority: 'Media', dueDate: '' })

  const loadTasks = async () => {
    const response = await fetch(`${API_URL}/api/tasks`)
    const json = await response.json()
    setTasks(json)
  }

  useEffect(() => {
    loadTasks()
  }, [])

  const filtered = useMemo(() => tasks.filter((task) => filter === 'Tutti' || task.status === filter), [tasks, filter])

  const submitTask = async (event: FormEvent) => {
    event.preventDefault()
    const response = await fetch(`${API_URL}/api/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    })
    const data = await response.json()
    if (response.ok) {
      setFeedback(`Task creata: ${data.title}`)
      setForm({ title: '', assignee: '', priority: 'Media', dueDate: '' })
      loadTasks()
    } else {
      setFeedback(data.message || 'Errore durante la creazione.')
    }
  }

  return (
    <div className="page-grid two-col-layout">
      <section className="glass-card form-card">
        <div className="panel-head">
          <div><h3>Crea nuova task</h3><p>Azioni reali sincronizzate via API</p></div>
        </div>
        <form onSubmit={submitTask}>
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Titolo task" />
          <input value={form.assignee} onChange={(e) => setForm({ ...form, assignee: e.target.value })} placeholder="Assegnatario" />
          <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
            <option>Alta</option>
            <option>Media</option>
            <option>Bassa</option>
          </select>
          <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
          <button className="primary-button" type="submit">Salva task</button>
          {feedback && <p className="form-feedback">{feedback}</p>}
        </form>
      </section>

      <section className="glass-card table-card">
        <div className="panel-head">
          <div><h3>Task operative</h3><p>{filtered.length} elementi</p></div>
          <div className="topbar-actions">
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option>Tutti</option>
              <option>Da fare</option>
              <option>In corso</option>
              <option>Completata</option>
            </select>
            <button className="secondary-button" onClick={loadTasks}>Aggiorna</button>
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Titolo</th>
                <th>Owner</th>
                <th>Priority</th>
                <th>Scadenza</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((task) => (
                <tr key={task.id}>
                  <td>{task.title}</td>
                  <td>{task.assignee}</td>
                  <td>{task.priority}</td>
                  <td>{task.dueDate}</td>
                  <td><span className={`status-pill ${task.status === 'Completata' ? 'success' : task.status === 'In corso' ? 'info' : 'warning'}`}>{task.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
