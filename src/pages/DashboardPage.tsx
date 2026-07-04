import { usePosts, useUsers } from '../lib/queries'
import { EmptyState } from '../components/EmptyState'

export function DashboardPage() {
  const posts = usePosts()
  const users = useUsers()

  if (posts.isLoading || users.isLoading) {
    return <div className="loader">Loading operations dashboard…</div>
  }

  if (posts.isError || users.isError) {
    return <div className="empty-state"><h3>Unable to load dashboard</h3><p>Please check the API configuration and try again.</p></div>
  }

  return (
    <section className="grid">
      <div className="card">
        <h3>Operational Overview</h3>
        <p>{posts.data?.length ?? 0} live records connected to the backend.</p>
      </div>
      <div className="card">
        <h3>Team Reach</h3>
        <p>{users.data?.length ?? 0} users available for team workflows.</p>
      </div>
      <div className="card wide">
        <h3>Recent Activity</h3>
        {posts.data && posts.data.length > 0 ? (
          <ul>
            {posts.data.slice(0, 4).map((post) => (
              <li key={post.id}>{post.title}</li>
            ))}
          </ul>
        ) : (
          <EmptyState title="No activity yet" description="Create a new record to see progress here." actionLabel="Create sample" onAction={() => {}} />
        )}
      </div>
    </section>
  )
}
