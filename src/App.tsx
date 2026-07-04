import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Toaster } from 'react-hot-toast'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Layout } from './components/Layout'
import { DashboardPage } from './pages/DashboardPage'
import { ModulePage } from './pages/ModulePage'
import { AuthPage } from './pages/AuthPage'
import { ClientPortalPage } from './pages/ClientPortalPage'
import { ModulesPage } from './pages/ModulesPage'
import './App.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      refetchOnWindowFocus: false,
      retry: 2,
    },
  },
})

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/client-portal" element={<ClientPortalPage />} />
              <Route path="/modules" element={<ModulesPage />} />
              <Route path="/clients" element={<ModulePage title="Clients" description="Manage clients, onboarding status, and account activity." badge="Client operations" />} />
              <Route path="/projects" element={<ModulePage title="Projects" description="Track delivery health, milestones, and team ownership." badge="Project delivery" />} />
              <Route path="/tasks" element={<ModulePage title="Tasks" description="Coordinate work, deadlines, and execution updates." badge="Task management" />} />
              <Route path="/invoices" element={<ModulePage title="Invoices" description="Review finances, payment status, and billing history." badge="Finance suite" />} />
              <Route path="/reports" element={<ModulePage title="Reports" description="Surface insights across operations, revenue, and service quality." badge="Analytics" />} />
              <Route path="/notifications" element={<ModulePage title="Notifications" description="Keep teams informed with real-time activity updates." badge="Communication" />} />
              <Route path="/settings" element={<ModulePage title="Settings" description="Configure integrations, security, and organization preferences." badge="Administration" />} />
            </Route>
          </Routes>
        </BrowserRouter>
        <Toaster position="top-right" />
      </QueryClientProvider>
    </ErrorBoundary>
  )
}

export default App
