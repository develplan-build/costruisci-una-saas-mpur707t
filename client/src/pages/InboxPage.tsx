import { useEffect, useMemo, useState } from 'react'
import { API_URL } from '../config'

type Message = {
  id: number
  from: string
  subject: string
  sentiment: string
  receivedAt: string
}

export function InboxPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [sentiment, setSentiment] = useState('Tutti')
  const [selectedId, setSelectedId] = useState<number | null>(null)

  useEffect(() => {
    fetch(`${API_URL}/api/inbox`).then((res) => res.json()).then((json) => {
      setMessages(json)
      if (json[0]) setSelectedId(json[0].id)
    })
  }, [])

  const filtered = useMemo(() => messages.filter((message) => sentiment === 'Tutti' || message.sentiment === sentiment), [messages, sentiment])
  const selected = filtered.find((item) => item.id === selectedId) ?? filtered[0]

  return (
    <div className="page-grid inbox-layout">
      <section className="glass-card inbox-list-card">
        <div className="panel-head">
          <div><h3>Inbox clienti</h3><p>Segnali e richieste recenti</p></div>
          <select value={sentiment} onChange={(e) => setSentiment(e.target.value)}>
            <option>Tutti</option>
            <option>Positivo</option>
            <option>Neutro</option>
            <option>Critico</option>
          </select>
        </div>
        <div className="inbox-list">
          {filtered.map((message) => (
            <button key={message.id} className={`inbox-item ${selected?.id === message.id ? 'active' : ''}`} onClick={() => setSelectedId(message.id)}>
              <div>
                <strong>{message.from}</strong>
                <p>{message.subject}</p>
              </div>
              <span className={`status-pill ${message.sentiment === 'Positivo' ? 'success' : message.sentiment === 'Neutro' ? 'info' : 'warning'}`}>{message.sentiment}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="glass-card inbox-detail-card">
        {selected ? (
          <>
            <div className="panel-head">
              <div>
                <h3>{selected.subject}</h3>
                <p>{selected.from} · {new Date(selected.receivedAt).toLocaleDateString('it-IT')}</p>
              </div>
              <button className="primary-button" onClick={() => setMessages((current) => current.filter((item) => item.id !== selected.id))}>Archivia</button>
            </div>
            <div className="message-body">
              <p>
                Conversazione prioritaria proveniente da <strong>{selected.from}</strong>. Il sentiment rilevato è <strong>{selected.sentiment}</strong> e richiede follow-up operativo dal team customer success.
              </p>
              <p>
                Usa questa vista per triage rapido, sincronizzazione con stakeholder interni e gestione delle escalation commerciali senza uscire dal workspace.
              </p>
            </div>
          </>
        ) : (
          <div className="page-state">Nessun messaggio disponibile con il filtro selezionato.</div>
        )}
      </section>
    </div>
  )
}
