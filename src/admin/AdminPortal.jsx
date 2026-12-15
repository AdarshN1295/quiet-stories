import { useEffect, useState } from 'react'
import { ArrowDownToLine, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, LayoutGrid, LogOut, Mail, MessageCircle, Music2, Plus, Search } from 'lucide-react'
import { Link, Navigate, NavLink, Route, Routes, useNavigate, useParams } from 'react-router-dom'
import LoginAdmin from '../pages/LoginAdmin'
import rawStories from '../data/stories.json'
import { storyAssets } from '../data/stories'
import readerActivity from './readerActivity.json'
import StoryEditor from './StoryEditor'
import SongsPage from './SongsPage'
import { normalizeTag } from '../music/playlist'
import { downloadJson } from './downloadJson'
import { updateComments, useComments } from '../lib/storyComments'
import './admin.css'

const storageKey = 'quietstories.studio.v1'
const sessionKey = 'quietstories.studio.demo'
const initialArchive = {
  entries: rawStories.map((story) => ({ story, status: 'Published' })),
  nextNo: Math.max(...rawStories.map((story) => Number(story.no)), 0) + 1,
}
const navigation = [
  { path: '', label: 'Overview', icon: LayoutGrid },
  { path: 'stories', label: 'Stories', icon: BookOpen },
  { path: 'comments', label: 'Comments', icon: MessageCircle },
  { path: 'inbox', label: 'Say Hello', icon: Mail },
  { path: 'songs', label: 'Songs', icon: Music2 },
]
const dateFormat = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
const cover = (story) => story.cardImage || storyAssets[story.no]?.['hp-cover'] || story.image?.trim()

function SongSettings({ entries }) {
  const tags = entries.flatMap(({ story }) => story.tags).filter((tag) => tag.trim())
  const options = [...new Map(tags.map((tag) => [normalizeTag(tag), tag.trim()])).values()]
    .sort((a, b) => a.localeCompare(b))
  return <SongsPage options={options} />
}

function readArchive() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (Array.isArray(saved?.entries) && Number.isInteger(saved.nextNo)) return saved
  } catch {
    return initialArchive
  }
  return initialArchive
}

function publicSite(base) {
  if (base) return '/'
  const url = new URL(window.location.origin)
  url.hostname = url.hostname.replace(/^admin\./, '')
  return url.href
}

function PageHeading({ title, children, action }) {
  return (
    <header className="qs-page-heading">
      <div><h1>{title}</h1>{children && <p>{children}</p>}</div>
      {action}
    </header>
  )
}

function StoryRows({ entries, path }) {
  if (!entries.length) return <p className="qs-empty">No stories found.</p>

  return (
    <ul className="qs-story-rows">
      {entries.map(({ story, status }) => (
        <li key={story.no}>
          <Link to={path('stories/' + story.no)} className="qs-story-row">
            <span className="qs-thumb">{cover(story) ? <img src={cover(story)} alt="" /> : <BookOpen size={19} />}</span>
            <span className="qs-story-title">
              <strong>{story.title}</strong>
              <small>{story.chapters.length} chapters{story.tags.length ? ' · ' + story.tags.join(', ') : ''}</small>
            </span>
            <span className={'qs-status ' + (status === 'Draft' || story.hidden ? 'qs-draft' : '')}>{story.hidden ? 'Hidden' : status}</span>
            <ArrowUpRight size={17} />
          </Link>
        </li>
      ))}
    </ul>
  )
}

function Overview({ entries, path }) {
  return (
    <>
      <PageHeading title="Overview" action={<Link className="qs-primary" to={path('stories/new')}><Plus size={17} /> New story</Link>} />
      <section className="qs-panel">
        <div className="qs-panel-heading"><h2>Recent additions</h2><Link to={path('stories')}>All stories <ArrowRight size={15} /></Link></div>
        <StoryRows entries={entries.slice(-4).reverse()} path={path} />
      </section>
    </>
  )
}

function Archive({ entries, path }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const visible = entries.filter(({ story, status }) => (
    (filter === 'All' || filter === (story.hidden ? 'Hidden' : status)) &&
    [story.title, story.no, ...story.tags].some((value) => value.toLowerCase().includes(query.trim().toLowerCase()))
  )).reverse()

  return (
    <>
      <PageHeading title="Stories" action={<Link className="qs-primary" to={path('stories/new')}><Plus size={17} /> New story</Link>}>
        Edits stay in this browser. Export published entries to update the public JSON.
      </PageHeading>
      <section className="qs-panel">
        <div className="qs-toolbar">
          <label className="qs-search"><Search size={17} /><input aria-label="Search stories" placeholder="Search stories" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
          <select aria-label="Filter by status" value={filter} onChange={(event) => setFilter(event.target.value)}><option>All</option><option>Draft</option><option>Published</option><option>Hidden</option></select>
          <button className="qs-secondary" type="button" onClick={() => downloadJson('stories.json', entries.filter(({ status }) => status === 'Published').map(({ story }) => story))}><ArrowDownToLine size={16} /> Export published JSON</button>
        </div>
        <StoryRows entries={visible} path={path} />
      </section>
    </>
  )
}

function Comments({ entries }) {
  const comments = useComments()
  const [error, setError] = useState('')

  function moderate(comment, status) {
    const saved = updateComments((current) => status
      ? current.map((item) => item.id === comment.id ? { ...item, status } : item)
      : current.filter((item) => item.id !== comment.id))
    setError(saved ? '' : 'Could not save the change to this browser.')
  }

  return (
    <>
      <PageHeading title="Comments">New comments stay pending until you approve them.</PageHeading>
      {error && <p className="qs-error" role="alert">{error}</p>}
      {!comments.length && <p className="qs-empty">No comments yet.</p>}
      <ul className="qs-comments" aria-label="Reader comments">
        {[...comments.filter((comment) => comment.status === 'pending'), ...comments.filter((comment) => comment.status !== 'pending')].map((comment) => (
          <li key={comment.id}>
            <header>
              <strong>{comment.name}</strong>
              <time dateTime={comment.date}>{dateFormat.format(new Date(comment.date))}</time>
            </header>
            <p>{comment.body}</p>
            <small>{entries.find(({ story }) => story.no === comment.storyNo)?.story.title ?? ('Story ' + comment.storyNo)}</small>
            <div className="qs-comment-actions">
              <span className="qs-status">{comment.status === 'approved' ? 'Approved' : comment.status === 'hidden' ? 'Hidden' : 'Pending'}</span>
              {comment.status !== 'approved' && <button className="qs-secondary" type="button" onClick={() => moderate(comment, 'approved')}>Approve</button>}
              {comment.status !== 'hidden' && <button className="qs-secondary" type="button" onClick={() => moderate(comment, 'hidden')}>Hide</button>}
              <button className="qs-secondary qs-danger" type="button" onClick={() => {
                if (window.confirm('Remove this comment?')) moderate(comment)
              }}>Remove</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}

function Inbox() {
  return (
    <>
      <PageHeading title="Say Hello">Sample messages from the Say Hello form.</PageHeading>
      <div className="qs-table-scroll" role="region" aria-label="Say Hello messages" tabIndex={0}>
        <table className="qs-inbox-table">
          <thead>
            <tr><th scope="col">Sender</th><th scope="col">Message</th><th scope="col">Received</th></tr>
          </thead>
          <tbody>
            {readerActivity.messages.map((item) => (
              <tr key={item.id}>
                <td><strong>{item.name}</strong><small>{item.email}</small></td>
                <td><strong>{item.subject}</strong><p>{item.body}</p></td>
                <td><time dateTime={item.date}>{dateFormat.format(new Date(item.date))}</time></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

function EditPage({ archive, commit, path }) {
  const { no } = useParams()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const entry = archive.entries.find(({ story }) => story.no === no)

  if (no && !entry) return <Navigate to={path('stories')} replace />

  function finish(nextArchive) {
    if (commit(nextArchive)) navigate(path('stories'))
    else setError('Browser storage is unavailable or full. Your changes could not be saved.')
  }

  function save(story, status) {
    const nextEntry = { story: { ...story, no: no ?? String(archive.nextNo).padStart(2, '0') }, status }
    finish(entry
      ? { ...archive, entries: archive.entries.map((item) => item === entry ? nextEntry : item) }
      : { entries: [...archive.entries, nextEntry], nextNo: archive.nextNo + 1 })
  }

  function remove() {
    if (window.confirm('Delete this story from the admin archive?')) {
      finish({ ...archive, entries: archive.entries.filter((item) => item !== entry) })
    }
  }

  return (
    <>
      <Link className="qs-back" to={path('stories')}><ArrowLeft size={16} /> Back to stories</Link>
      <PageHeading title={entry ? 'Edit story' : 'New story'} action={entry && <button type="button" className="qs-secondary qs-danger" onClick={remove}>Delete story</button>} />
      {error && <p className="qs-error" role="alert">{error}</p>}
      <StoryEditor key={no ?? 'new'} entry={entry} onSave={save} onCancel={() => navigate(path('stories'))} />
    </>
  )
}

export default function AdminPortal({ base, loginOnly = false }) {
  const [authenticated, setAuthenticated] = useState(() => {
    try { return sessionStorage.getItem(sessionKey) === 'active' } catch { return false }
  })
  const [archive, setArchive] = useState(readArchive)
  const path = (route = '') => route ? base + '/' + route : base || '/'
  const publicHref = publicSite(base)

  useEffect(() => {
    const title = document.title
    const robots = document.createElement('meta')
    robots.name = 'robots'
    robots.content = 'noindex, nofollow'
    document.head.append(robots)
    document.title = 'QuietStories Admin'
    return () => {
      robots.remove()
      document.title = title
    }
  }, [])

  function setSession(active) {
    try {
      if (active) sessionStorage.setItem(sessionKey, 'active')
      else sessionStorage.removeItem(sessionKey)
    } catch {
      // Keep the demo usable in browsers with session storage disabled.
    }
    setAuthenticated(active)
  }

  function commit(nextArchive) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextArchive))
      setArchive(nextArchive)
      return true
    } catch {
      return false
    }
  }

  if (!authenticated) return <LoginAdmin onLogin={() => setSession(true)} publicHref={publicHref} />
  if (loginOnly) return <Navigate to={path()} replace />

  return (
    <div className="qs-admin qs-shell">
      <div className="grain qs-grain" aria-hidden="true" />
      <aside className="qs-sidebar">
        <Link className="qs-brand" to={path()}><BookOpen size={22} /><span>QuietStories <small>Admin</small></span></Link>
        <nav aria-label="Admin">
          {navigation.map(({ path: route, label, icon: Icon }) => (
            <NavLink key={route} to={path(route)} end={route === ''}><Icon size={19} /> {label}</NavLink>
          ))}
        </nav>
        <div className="qs-sidebar-footer">
          <a href={publicHref}><ArrowUpRight size={17} /> Public site</a>
          <button type="button" onClick={() => setSession(false)}><LogOut size={17} /> Sign out</button>
        </div>
      </aside>
      <main className="qs-workspace">
        <div className="qs-topline"><span><span className="qs-dot" /> Frontend demo</span><span className="qs-owner"><span className="qs-avatar">A</span> Admin</span></div>
        <Routes>
          <Route index element={<Overview entries={archive.entries} path={path} />} />
          <Route path="stories" element={<Archive entries={archive.entries} path={path} />} />
          <Route path="stories/new" element={<EditPage key="new" archive={archive} commit={commit} path={path} />} />
          <Route path="stories/:no" element={<EditPage archive={archive} commit={commit} path={path} />} />
          <Route path="comments" element={<Comments entries={archive.entries} />} />
          <Route path="inbox" element={<Inbox />} />
          <Route path="songs" element={<SongSettings entries={archive.entries} />} />
          <Route path="*" element={<Navigate to={path()} replace />} />
        </Routes>
      </main>
    </div>
  )
}
