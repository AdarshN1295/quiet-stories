import { useState } from 'react'
import { updateComments, useComments } from '../lib/storyComments'

export default function StoryComments({ storyNo }) {
  const comments = useComments().filter((comment) => comment.storyNo === storyNo && comment.status === 'approved')
  const [notice, setNotice] = useState(null)

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const fields = new FormData(form)
    const name = fields.get('name').trim()
    const body = fields.get('comment').trim()
    if (!name || !body) {
      setNotice({ text: 'Enter your name and a comment.', error: true })
      return
    }
    const comment = {
      id: crypto.randomUUID(),
      storyNo,
      name,
      body,
      date: new Date().toISOString(),
      status: 'pending',
    }
    if (updateComments((current) => [comment, ...current])) {
      form.reset()
      setNotice({ text: 'Your comment is awaiting approval.' })
    } else {
      setNotice({ text: 'Your comment could not be saved. Please try again.', error: true })
    }
  }

  return (
    <section id="story-comments" className="story-comments" aria-labelledby="story-comments-heading">
      <h2 id="story-comments-heading">Comments</h2>
      {comments.length > 0 && (
        <ul>
          {comments.map((comment) => (
            <li key={comment.id}><strong>{comment.name}</strong><p>{comment.body}</p></li>
          ))}
        </ul>
      )}
      <form onSubmit={submit}>
        <label>Your name<input name="name" required maxLength={80} /></label>
        <label>Your comment<textarea name="comment" rows={4} required maxLength={1000} /></label>
        <button className="outline-btn" type="submit">Submit for approval</button>
        {notice && <p role={notice.error ? 'alert' : 'status'}>{notice.text}</p>}
      </form>
    </section>
  )
}
