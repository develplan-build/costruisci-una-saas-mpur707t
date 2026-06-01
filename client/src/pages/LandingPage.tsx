import { FormEvent, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { API_URL } from '../config'

export function LandingPage() {
  const navigate = useNavigate()
  const [contactState, setContactState] = useState({ name: '', email: '', company: '', message: '' })
  const [demoState, setDemoState] = useState({ name: '', email: '', teamSize: '10-50' })
  const [contactFeedback, setContactFeedback] = useState('')
  const [demoFeedback, setDemoFeedback] = useState('')
  const stats = useMemo(() => [
    { value: '93.2%', label: 'retention media' },
    { value: '12h', label: 'setup iniziale' },
    { value: '+18%', label: 'conversion uplift' }
  ], [])

  const submitContact = async (event: FormEvent) => {
    event.preventDefault()
    setContactFeedback('Invio in corso...')
    const response = await fetch(`${API_URL}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contactState)
    })
    const data = await response.json()
    setContactFeedback(data.message || 'Richiesta inviata.')
    if (response.ok) {
      setContactState({ name: '', email: '', company: '', message: '' })
    }
  }

  const submitDemo = async (event: FormEvent) => {
    event.preventDefault()
    setDemoFeedback('Prenotazione in corso...')
    const response = await fetch(`${API_URL}/api/demo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(demoState)
    })
    const data = await response.json()
    setDemoFeedback(data.message || data.slot || 'Demo prenotata.')
  }

  return (
    <div className="landing-page">
      <header className="landing-nav">
        <div className="brand-mark">
          <span className="brand-dot" />
          <strong>La mia App</strong>
        </div>
        <nav>
          <a href="#features">Funzionalità</a>
          <a href="#results">Risultati</a>
          <a href="#pricing">Prezzi</a>
          <a href="#contact">Contatti</a>
        </nav>
        <button className="primary-button" onClick={() => navigate('/app/dashboard')}>Apri app</button>
      </header>

      <section className="hero-section">
        <div className="hero-copy slide-up">
          <span className="eyebrow">Dark Tech SaaS</span>
          <h1>Coordina crescita, clienti e automazioni in un’unica control room.</h1>
          <p>
            La mia App unisce insight commerciali, customer health, attività operative e automazioni
            intelligenti in un workspace veloce, elegante e pronto per team moderni.
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => navigate('/app/dashboard')}>Apri dashboard</button>
            <a className="secondary-button anchor-button" href="#features">Scopri le funzionalità</a>
          </div>
          <div className="stats-row">
            {stats.map((item) => (
              <div key={item.label} className="glass-card stat-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-panel glass-card pulse-soft">
          <div className="hero-panel-top">
            <span>Live command center</span>
            <span className="status-pill success">online</span>
          </div>
          <div className="metric-grid">
            <div className="metric-box"><strong>€128.4K</strong><span>MRR</span></div>
            <div className="metric-box"><strong>8421</strong><span>utenti</span></div>
            <div className="metric-box"><strong>34</strong><span>deal won</span></div>
            <div className="metric-box"><strong>98.2%</strong><span>success rate</span></div>
          </div>
        </div>
      </section>

      <section id="features" className="content-section">
        <div className="section-heading">
          <span className="eyebrow">Funzionalità</span>
          <h2>Una suite completa per operazioni revenue-first.</h2>
        </div>
        <div className="feature-grid">
          <article className="glass-card feature-card"><h3>Dashboard realtime</h3><p>KPI, trend, pipeline e attività in una vista esecutiva immediata.</p></article>
          <article className="glass-card feature-card"><h3>Customer intelligence</h3><p>Salute account, piani, MRR e ultimi contatti sempre aggiornati.</p></article>
          <article className="glass-card feature-card"><h3>Task orchestration</h3><p>Assegnazione rapida, filtri smart e creazione operativa in pochi secondi.</p></article>
          <article className="glass-card feature-card"><h3>Automazioni controllate</h3><p>Monitora esecuzioni, successo e stato dei workflow mission-critical.</p></article>
        </div>
      </section>

      <section id="results" className="content-section alt-section">
        <div className="section-heading">
          <span className="eyebrow">Risultati</span>
          <h2>Team più veloci, funnel più leggibili, execution più precisa.</h2>
        </div>
        <div className="results-grid">
          <div className="glass-card result-card"><strong>+22%</strong><span>velocità decisionale settimanale</span></div>
          <div className="glass-card result-card"><strong>-31%</strong><span>tempo speso in reporting manuale</span></div>
          <div className="glass-card result-card"><strong>+18%</strong><span>conversione trial to paid</span></div>
        </div>
      </section>

      <section id="pricing" className="content-section">
        <div className="section-heading">
          <span className="eyebrow">Prezzi</span>
          <h2>Piani semplici per team che vogliono scalare davvero.</h2>
        </div>
        <div className="pricing-grid">
          <article className="glass-card price-card"><h3>Starter</h3><strong>€49<span>/mese</span></strong><p>Per team piccoli che vogliono centralizzare KPI e clienti.</p><button className="secondary-button" onClick={() => navigate('/app/dashboard')}>Prova workspace</button></article>
          <article className="glass-card price-card featured"><h3>Growth</h3><strong>€99<span>/mese</span></strong><p>Automazioni, task e inbox integrata per operation team in crescita.</p><button className="primary-button" onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}>Prenota demo</button></article>
          <article className="glass-card price-card"><h3>Enterprise</h3><strong>Custom</strong><p>Controllo avanzato, setup dedicato e supporto prioritario.</p><button className="secondary-button" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Parla con sales</button></article>
        </div>
      </section>

      <section id="demo" className="content-section two-col-section">
        <form className="glass-card form-card" onSubmit={submitDemo}>
          <div className="section-heading left-align">
            <span className="eyebrow">Prenota una demo</span>
            <h2>Scopri il workspace con un walkthrough guidato.</h2>
          </div>
          <input value={demoState.name} onChange={(e) => setDemoState({ ...demoState, name: e.target.value })} placeholder="Nome e cognome" />
          <input value={demoState.email} onChange={(e) => setDemoState({ ...demoState, email: e.target.value })} placeholder="Email aziendale" />
          <select value={demoState.teamSize} onChange={(e) => setDemoState({ ...demoState, teamSize: e.target.value })}>
            <option>1-10</option>
            <option>10-50</option>
            <option>50-200</option>
            <option>200+</option>
          </select>
          <button className="primary-button" type="submit">Conferma demo</button>
          {demoFeedback && <p className="form-feedback">{demoFeedback}</p>}
        </form>

        <div id="contact" className="glass-card form-card">
          <div className="section-heading left-align">
            <span className="eyebrow">Contatti</span>
            <h2>Raccontaci il tuo stack e costruiamo il setup ideale.</h2>
          </div>
          <form onSubmit={submitContact}>
            <input value={contactState.name} onChange={(e) => setContactState({ ...contactState, name: e.target.value })} placeholder="Nome" />
            <input value={contactState.email} onChange={(e) => setContactState({ ...contactState, email: e.target.value })} placeholder="Email" />
            <input value={contactState.company} onChange={(e) => setContactState({ ...contactState, company: e.target.value })} placeholder="Azienda" />
            <textarea value={contactState.message} onChange={(e) => setContactState({ ...contactState, message: e.target.value })} placeholder="Come possiamo aiutarti?" rows={5} />
            <button className="primary-button" type="submit">Invia richiesta</button>
            {contactFeedback && <p className="form-feedback">{contactFeedback}</p>}
          </form>
        </div>
      </section>
    </div>
  )
}
