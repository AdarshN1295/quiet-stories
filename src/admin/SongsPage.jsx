import { useEffect, useRef, useState } from 'react'
import { ArrowDownToLine, Music2, Trash2 } from 'lucide-react'
import { playlist, trackSource } from '../music/playlist'
import { downloadFile, downloadJson } from './downloadJson'
import { accessPlaylist, loadPlaylist } from '../music/playlistStorage'
import TrackTags from './TrackTags'

function AudioPreview({ track }) {
  const player = useRef(null)
  const source = trackSource(track)
  useEffect(() => {
    if (!track.upload) return
    const audio = player.current
    const url = URL.createObjectURL(track.upload)
    audio.src = url
    return () => {
      audio.removeAttribute('src')
      URL.revokeObjectURL(url)
    }
  }, [track.upload])
  if (!track.upload && !source) return null
  return <audio ref={player} controls preload="none" src={source} aria-label={'Preview ' + track.title} />
}

export default function SongsPage({ options }) {
  const [tracks, setTracks] = useState(() => loadPlaylist(playlist))
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(true)
  const [tags, setTags] = useState([])
  const [allStories, setAllStories] = useState(false)

  useEffect(() => {
    let active = true
    accessPlaylist(loadPlaylist(playlist)).then(
      (saved) => {
        if (!active) return
        setTracks(saved)
        setBusy(false)
      },
      () => {
        if (!active) return
        setError('Could not open the browser playlist.')
        setBusy(false)
      },
    )
    return () => { active = false }
  }, [])

  async function save(update) {
    setBusy(true)
    try {
      setTracks(await accessPlaylist(loadPlaylist(playlist), update))
      setError('')
      return true
    } catch {
      setError('Could not save the playlist to this browser.')
      return false
    } finally {
      setBusy(false)
    }
  }

  async function add(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const upload = fields.get('mp3')
    if (!upload?.size || !/\.mp3$/i.test(upload.name)) {
      setError('Select a non-empty MP3 file.')
      return
    }
    const title = fields.get('title').trim() || upload.name.replace(/\.mp3$/i, '')
    const id = crypto.randomUUID()
    if (await save((current) => [...current, { id, title, file: id + '.mp3', upload, enabled: true, tags, allStories }])) {
      form.reset()
      setTags([])
      setAllStories(false)
    }
  }

  return (
    <>
      <header className="qs-page-heading">
        <div><h1>Songs</h1><p>Tag a song to play it in matching stories, or make it available in every story.</p></div>
        <button className="qs-secondary" type="button" disabled={busy} onClick={() => downloadJson('playlist.json', tracks.map(({ upload: _upload, ...track }) => track))}><ArrowDownToLine size={16} /> Export playlist</button>
      </header>
      <div className="qs-activity">
        <form className="qs-panel qs-editor" onSubmit={add}>
          <div className="qs-fields">
            <label>Track title (optional)<input name="title" /></label>
            <label>MP3 file<input name="mp3" type="file" accept=".mp3,audio/mpeg" required /></label>
          </div>
          <TrackTags options={options} tags={tags} allStories={allStories} onChange={setTags} onAllStories={setAllStories} disabled={busy} />
          <button className="qs-primary" type="submit" disabled={busy}><Music2 size={16} /> Add song</button>
        </form>
        {tracks.some((track) => track.upload) && <p>Download new MP3s and the playlist into src/music, then rebuild to update the public player.</p>}
        {error && <p className="qs-error" role="alert">{error}</p>}
        {!tracks.length && <p className="qs-empty">No songs in this playlist.</p>}
        {tracks.map((track) => (
          <form className="qs-panel qs-editor" key={track.id} onSubmit={(event) => {
            event.preventDefault()
            const title = new FormData(event.currentTarget).get('track-title').trim()
            if (title) save((current) => current.map((item) => item.id === track.id ? { ...item, title } : item))
          }}>
            <div className="qs-fields">
              <label>Track title<input name="track-title" defaultValue={track.title} required /></label>
              <AudioPreview track={track} />
            </div>
            <TrackTags
              options={options}
              tags={track.tags ?? []}
              allStories={track.allStories === true}
              disabled={busy}
              onChange={(nextTags) => save((current) => current.map((item) => item.id === track.id ? { ...item, tags: nextTags } : item))}
              onAllStories={(checked) => save((current) => current.map((item) => item.id === track.id ? { ...item, allStories: checked } : item))}
            />
            <div className="qs-actions qs-song-actions">
              <button className="qs-secondary" type="submit" disabled={busy}>Save title</button>
              <button className="qs-secondary" type="button" disabled={busy} onClick={() => save((current) => current.map((item) => item.id === track.id ? { ...item, enabled: !item.enabled } : item))}>{track.enabled ? 'Disable' : 'Enable'}</button>
              {track.upload && <button className="qs-secondary" type="button" onClick={() => downloadFile(track.file, track.upload)}><ArrowDownToLine size={16} /> Download MP3</button>}
              <button className="qs-secondary qs-danger" type="button" disabled={busy} onClick={() => {
                if (window.confirm('Remove ' + track.title + ' from the playlist?')) save((current) => current.filter((item) => item.id !== track.id))
              }}><Trash2 size={16} /> Remove</button>
            </div>
          </form>
        ))}
      </div>
    </>
  )
}
