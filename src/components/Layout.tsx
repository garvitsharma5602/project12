import { NavLink, Outlet } from 'react-router-dom'

type NavItem = {
  to: string
  label: string
}

const navItems: NavItem[] = [
  { to: '/', label: 'Dashboard' },
  { to: '/clients', label: 'Clients' },
  { to: '/projects', label: 'Projects' },
  { to: '/tasks', label: 'Tasks' },
  { to: '/invoices', label: 'Invoices' },
  { to: '/reports', label: 'Reports' },
  { to: '/notifications', label: 'Notifications' },
  { to: '/settings', label: 'Settings' },
]

export function Layout() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <h2>Task9 Studio</h2>
          <p>Production-ready operations workspace</p>
        </div>
        <nav>
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">{import.meta.env.VITE_APP_ENV?.toUpperCase()}</p>
            <h1>{import.meta.env.VITE_APP_NAME}</h1>
          </div>
          <div className="badge">Live API ready</div>
        </header>
        <Outlet />
      </main>
    </div>
  )
}
