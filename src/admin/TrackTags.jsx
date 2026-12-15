import { X } from 'lucide-react'
import { normalizeTag } from '../music/playlist'

export default function TrackTags({ options, tags, allStories, onChange, onAllStories, disabled }) {
  return (
    <div className="qs-track-tags">
      <label>
        Story tags
        <select value="" onChange={(event) => onChange([...tags, event.target.value])} disabled={disabled || allStories}>
          <option value="" disabled>{options.length ? 'Select a story tag' : 'No story tags available'}</option>
          {options.filter((tag) => !tags.some((selected) => normalizeTag(selected) === normalizeTag(tag))).map((tag) => <option key={tag} value={tag}>{tag}</option>)}
        </select>
      </label>
      {tags.length > 0 && (
        <ul className="qs-tag-chips" aria-label="Selected story tags">
          {tags.map((tag) => (
            <li key={tag}>{tag}<button type="button" aria-label={'Remove ' + tag} disabled={disabled} onClick={() => onChange(tags.filter((item) => item !== tag))}><X size={14} /></button></li>
          ))}
        </ul>
      )}
      <label className="qs-track-all">
        <input type="checkbox" checked={allStories} onChange={(event) => onAllStories(event.target.checked)} disabled={disabled} />
        Add this in each story
      </label>
    </div>
  )
}
