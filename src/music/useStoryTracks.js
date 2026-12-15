import { useEffect, useState } from 'react'
import { playlist, tracksForStory, trackSource } from './playlist'
import { accessPlaylist, loadPlaylist } from './playlistStorage'

export function useStoryTracks(story) {
  const [result, setResult] = useState(null)

  useEffect(() => {
    if (!story) return
    let active = true
    const urls = []
    const fallback = loadPlaylist(playlist)

    function prepare(tracks) {
      if (!active) return
      const sources = tracksForStory(tracks, story.tags).map((track) => {
        if (!track.upload) return trackSource(track)
        const url = URL.createObjectURL(track.upload)
        urls.push(url)
        return url
      }).filter(Boolean)
      setResult({ story, sources })
    }

    accessPlaylist(fallback).then(prepare, () => prepare(fallback))
    return () => {
      active = false
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [story])

  return result?.story === story ? result?.sources ?? null : null
}
