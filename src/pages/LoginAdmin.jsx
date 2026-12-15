import { useState } from 'react'
import { ArrowRight, BookOpen, LockKeyhole } from 'lucide-react'

const demoEmail = 'admin@example.com'
const demoPassword = 'quiet-demo'

export default function LoginAdmin({ onLogin, publicHref }) {
  const [error, setError] = useState('')

  function signIn(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    if (fields.get('email').trim().toLowerCase() !== demoEmail || fields.get('password') !== demoPassword) {
      setError('Use the demo email and password shown below.')
      return
    }
    onLogin()
  }

  return (
    <main className="qs-admin qs-login">
      <div className="grain qs-grain" aria-hidden="true" />
      <aside className="qs-login-art">
        <a className="qs-brand" href={publicHref}><BookOpen size={20} /> QuietStories</a>
        <p>Every story starts<br />with a quiet moment.</p>
      </aside>
      <section className="qs-login-content">
        <form className="qs-login-form" onSubmit={signIn}>
          <LockKeyhole className="qs-icon" size={44} />
          <h1>Admin sign-in</h1>
          <p>Sign in to manage the QuietStories archive.</p>
          <label>Email<input name="email" type="email" autoComplete="username" required /></label>
          <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
          {error && <p className="qs-error" role="alert">{error}</p>}
          <button className="qs-primary" type="submit">Sign in <ArrowRight size={17} /></button>
          <div className="qs-demo">
            <strong>Demo credentials</strong>
            <code>{demoEmail}</code>
            <code>{demoPassword}</code>
          </div>
        </form>
      </section>
    </main>
  )
}
