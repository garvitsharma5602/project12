import { useState } from 'react'
import { useLogin } from '../lib/queries'

export function AuthPage() {
  const [email, setEmail] = useState('ops@example.com')
  const [password, setPassword] = useState('demo-password')
  const login = useLogin()

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    login.mutate({ email, password })
  }

  return (
    <section className="card">
      <p className="eyebrow">Authentication</p>
      <h3>Sign in to the operations workspace</h3>
      <p>Secure access is wired through the shared API layer and will use the configured backend when available.</p>
      <form onSubmit={handleSubmit} className="stack">
        <label>
          Email
          <input value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} />
        </label>
        <button type="submit" disabled={login.isPending}>
          {login.isPending ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </section>
  )
}
