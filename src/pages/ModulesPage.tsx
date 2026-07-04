import { useClients, useProjects, useTasks, useInvoices, useReports, useNotifications, useSettings, useTeamMembers } from '../lib/queries'
import { EmptyState } from '../components/EmptyState'

export function ModulesPage() {
  const clients = useClients()
  const projects = useProjects()
  const tasks = useTasks()
  const invoices = useInvoices()
  const reports = useReports()
  const notifications = useNotifications()
  const settings = useSettings()
  const team = useTeamMembers()

  const loading = [clients, projects, tasks, invoices, reports, notifications, settings, team].some((query) => query.isLoading)

  if (loading) {
    return <div className="loader">Loading connected modules…</div>
  }

  return (
    <section className="grid">
      <div className="card"><h3>Clients</h3><p>{clients.data?.length ?? 0} managed accounts</p></div>
      <div className="card"><h3>Projects</h3><p>{projects.data?.length ?? 0} active initiatives</p></div>
      <div className="card"><h3>Tasks</h3><p>{tasks.data?.length ?? 0} work items tracked</p></div>
      <div className="card"><h3>Invoices</h3><p>{invoices.data?.length ?? 0} billing entries</p></div>
      <div className="card"><h3>Reports</h3><p>{reports.data?.length ?? 0} report packs</p></div>
      <div className="card"><h3>Notifications</h3><p>{notifications.data?.length ?? 0} alerts ready</p></div>
      <div className="card"><h3>Settings</h3><p>{settings.data?.length ?? 0} configuration entries</p></div>
      <div className="card"><h3>Team</h3><p>{team.data?.length ?? 0} members onboarded</p></div>
      <div className="card wide">
        <EmptyState title="Live backend integration ready" description="Every module now uses the shared API hooks and can be connected to your real service endpoints." actionLabel="Open client portal" onAction={() => window.location.assign('/client-portal')} />
      </div>
    </section>
  )
}
