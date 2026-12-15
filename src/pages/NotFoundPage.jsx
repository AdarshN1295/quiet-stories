import { useEffect, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { stories } from '../data/stories'
import { useDocumentMeta } from '../lib/useDocumentMeta'
import './HomePage.css'
import './NotFoundPage.css'

const redirectSeconds = 8
const covers = stories.map((story) => story.homeImage?.trim() || story.storyImage?.trim()).filter(Boolean)

function MissingPage() {
  const navigate = useNavigate()
  const [cover] = useState(() => covers[Math.floor(Math.random() * covers.length)])
  const [seconds, setSeconds] = useState(redirectSeconds)
  const [redirecting, setRedirecting] = useState(true)
  useDocumentMeta({ title: 'Page not found — QuietStories' })

  useEffect(() => {
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex'
    document.head.append(robots)
    return () => robots.remove()
  }, [])

  useEffect(() => {
    if (!redirecting) return
    const duration = redirectSeconds * 1000
    const start = performance.now()
    const countdown = window.setInterval(() => {
      setSeconds(Math.max(0, Math.ceil((duration - (performance.now() - start)) / 1000)))
    }, 250)
    const redirect = window.setTimeout(() => navigate('/', { replace: true }), duration)
    return () => {
      window.clearInterval(countdown)
      window.clearTimeout(redirect)
    }
  }, [navigate, redirecting])

  return (
    <main className="site quiet-404" style={{
      '--redirect-duration': redirectSeconds + 's',
      '--quiet-404-cover': cover ? `url(${JSON.stringify(cover)})` : 'none',
    }}>
      <div className="grain" aria-hidden="true" />
      <Link className="quiet-404-brand" to="/" replace>QuietStories</Link>
      <div className="quiet-404-content">
        <p className="quiet-404-code">404</p>
        <h1>Page not found</h1>
        <p role="status">
          {redirecting ? <>Returning home in <span className="sr-only">{redirectSeconds + ' seconds'}</span><span aria-hidden="true">{seconds + (seconds === 1 ? ' second' : ' seconds')}</span>.</> : 'Automatic redirect stopped.'}
        </p>
        <div className="quiet-404-progress" aria-hidden="true" hidden={!redirecting}><span /></div>
        <div className="quiet-404-actions">
          <Link className="outline-btn" to="/" replace>Go home <ArrowRight size={16} /></Link>
          {redirecting && <button type="button" onClick={() => setRedirecting(false)}>Stay here</button>}
        </div>
      </div>
    </main>
  )
}

export default function NotFoundPage() {
  const { pathname } = useLocation()
  return <MissingPage key={pathname} />
}
