import { EmptyState } from '../components/EmptyState'

type ModulePageProps = {
  title: string
  description: string
  badge: string
}

export function ModulePage({ title, description, badge }: ModulePageProps) {
  return (
    <section className="card">
      <p className="eyebrow">{badge}</p>
      <h3>{title}</h3>
      <p>{description}</p>
      <EmptyState title={`No ${title.toLowerCase()} available`} description="The module is ready for API-backed data and actions." actionLabel="Add first item" onAction={() => {}} />
    </section>
  )
}
