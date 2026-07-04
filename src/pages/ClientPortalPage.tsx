import { useClients } from '../lib/queries'
import { EmptyState } from '../components/EmptyState'

export function ClientPortalPage() {
  const clients = useClients()

  if (clients.isLoading) {
    return <div className="loader">Loading client portal…</div>
  }

  if (clients.isError) {
    return <div className="empty-state"><h3>Portal unavailable</h3><p>The client portal could not be connected to the API.</p></div>
  }

  return (
    <section className="card">
      <p className="eyebrow">Client portal</p>
      <h3>Recent client activity</h3>
      {clients.data && clients.data.length > 0 ? (
        <ul>
          {clients.data.slice(0, 6).map((client) => (
            <li key={client.id}>{client.name}</li>
          ))}
        </ul>
      ) : (
        <EmptyState title="No client activity" description="Once your live backend syncs, this portal will show recent client updates." actionLabel="Refresh" onAction={() => clients.refetch()} />
      )}
    </section>
  )
}
