import { useEffect, useState } from 'react'
import readerActivity from '../admin/readerActivity.json'

const key = 'quietstories.comments.v1'
const changedEvent = 'quietstories:comments-changed'
const initialComments = readerActivity.comments.map((comment) => ({ ...comment, status: 'pending' }))

function readComments() {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (Array.isArray(saved)) return saved
  } catch {
    return initialComments
  }
  return initialComments
}

export function updateComments(update) {
  try {
    const next = update(readComments())
    localStorage.setItem(key, JSON.stringify(next))
    window.dispatchEvent(new Event(changedEvent))
    return true
  } catch {
    return false
  }
}

export function useComments() {
  const [comments, setComments] = useState(readComments)

  useEffect(() => {
    const sync = () => setComments(readComments())
    const syncStorage = (event) => {
      if (event.key === key || event.key === null) sync()
    }
    window.addEventListener(changedEvent, sync)
    window.addEventListener('storage', syncStorage)
    return () => {
      window.removeEventListener(changedEvent, sync)
      window.removeEventListener('storage', syncStorage)
    }
  }, [])

  return comments
}
