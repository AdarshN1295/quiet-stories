import manifest from './playlist.json'

const files = import.meta.glob('./*.mp3', { eager: true, query: '?url', import: 'default' })
const bundled = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.slice(2), url]))

export const playlist = manifest ?? Object.keys(bundled)
  .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
  .map((file) => ({ id: file, title: 'Track ' + file.replace(/\.mp3$/i, ''), file, enabled: true }))

export const trackSource = (track) => track.file ? bundled[track.file] : track.url
export const normalizeTag = (tag) => tag.trim().toLowerCase()

export function tracksForStory(tracks, tags) {
  const storyTags = new Set(tags.map(normalizeTag))
  const hasAssignments = tracks.some((track) => track.allStories === true || track.tags?.length)
  return tracks.filter((track) => track.enabled && (
    track.allStories === true ||
    track.tags?.some((tag) => storyTags.has(normalizeTag(tag))) ||
    (!hasAssignments && track.allStories === undefined && track.tags === undefined)
  ))
}
