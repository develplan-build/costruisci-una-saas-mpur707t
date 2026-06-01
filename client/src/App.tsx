import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { LandingPage } from './pages/LandingPage'
import { DashboardPage } from './pages/DashboardPage'
import { CustomersPage } from './pages/CustomersPage'
import { TasksPage } from './pages/TasksPage'
import { AutomationsPage } from './pages/AutomationsPage'
import { InboxPage } from './pages/InboxPage'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/app" element={<AppShell />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="customers" element={<CustomersPage />} />
        <Route path="tasks" element={<TasksPage />} />
        <Route path="automations" element={<AutomationsPage />} />
        <Route path="inbox" element={<InboxPage />} />
      </Route>
    </Routes>
  )
}
