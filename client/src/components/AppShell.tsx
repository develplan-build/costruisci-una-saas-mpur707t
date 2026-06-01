import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'

const navItems = [
  { to: '/app/dashboard', label: 'Dashboard' },
  { to: '/app/customers', label: 'Clienti' },
  { to: '/app/tasks', label: 'Task' },
  { to: '/app/automations', label: 'Automazioni' },
  { to: '/app/inbox', label: 'Inbox' }
]

export function AppShell() {
  const location = useLocation()
  const navigate = useNavigate()
  const pageTitle = navItems.find((item) => location.pathname.startsWith(item.to))?.label ?? 'Workspace'

  return (
    <div className="app-layout">
      <aside className="sidebar glass-card slide-left">
        <div>
          <div className="brand-mark">
            <span className="brand-dot" />
            <div>
              <strong>La mia App</strong>
              <p>Dark Tech Workspace</p>
            </div>
          </div>
          <nav className="sidebar-nav">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              >
                <span className="sidebar-indicator" />
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="sidebar-footer glass-inner">
          <p>Workspace Growth</p>
          <strong>8421 utenti attivi</strong>
          <button className="ghost-button" onClick={() => navigate('/')}>Torna alla landing</button>
        </div>
      </aside>

      <main className="app-main">
        <header className="topbar glass-card fade-in">
          <div>
            <p className="breadcrumb">La mia App / {pageTitle}</p>
            <h1>{pageTitle}</h1>
          </div>
          <div className="topbar-actions">
            <button className="secondary-button" onClick={() => navigate('/app/inbox')}>Apri inbox</button>
            <button className="primary-button" onClick={() => navigate('/app/tasks')}>Nuova azione</button>
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  )
}
