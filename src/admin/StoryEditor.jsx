import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import ImageUpload from './ImageUpload'
import { storyAssets } from '../data/stories'

const emptyChapter = { title: '', paragraphs: [''], reflection: '', image: '' }
const emptyStory = { title: '', tagline: '', tags: [], readTime: '', image: '', heroQuote: [], chapters: [emptyChapter], closingQuote: '' }
const lines = (value) => value.split('\n').map((line) => line.trim()).filter(Boolean)

export default function StoryEditor({ entry, onSave, onCancel }) {
  const [story, setStory] = useState(entry?.story ?? emptyStory)
  const [status, setStatus] = useState(entry?.story.hidden ? 'Hidden' : entry?.status ?? 'Draft')
  const [tags, setTags] = useState(story.tags.join(', '))
  const [quote, setQuote] = useState(story.heroQuote?.join('\n') ?? '')
  const [pendingImages, setPendingImages] = useState(0)
  const artwork = storyAssets[story.no] ?? {}

  function changePending(count) {
    setPendingImages((pending) => pending + count)
  }

  function update(field, value) {
    setStory((current) => ({ ...current, [field]: value }))
  }

  function updateChapter(index, field, value) {
    setStory((current) => ({
      ...current,
      chapters: current.chapters.map((chapter, position) => (
        position === index ? { ...chapter, [field]: value } : chapter
      )),
    }))
  }

  function submit(event) {
    event.preventDefault()
    if (pendingImages) return
    if (!story.title.trim()) {
      event.currentTarget.elements.title.focus()
      return
    }
    onSave({
      ...story,
      hidden: status === 'Hidden',
      title: story.title.trim(),
      tags: tags.split(',').map((tag) => tag.trim()).filter(Boolean),
      heroQuote: lines(quote),
      chapters: story.chapters.map((chapter) => ({
        ...chapter,
        paragraphs: chapter.paragraphs.map((paragraph) => paragraph.trim()).filter(Boolean),
      })),
    }, status === 'Hidden' ? 'Published' : status)
  }

  return (
    <form className="qs-panel qs-editor" onSubmit={submit}>
      <div className="qs-fields">
        <label>Title<input name="title" value={story.title} onChange={(event) => update('title', event.target.value)} required /></label>
        <label>Status<select value={status} onChange={(event) => setStatus(event.target.value)}><option>Draft</option><option>Published</option><option>Hidden</option></select></label>
        <label className="qs-wide">Tagline<input value={story.tagline} onChange={(event) => update('tagline', event.target.value)} /></label>
        <label>Tags (comma separated)<input value={tags} onChange={(event) => setTags(event.target.value)} /></label>
        <label>Read time<input value={story.readTime} onChange={(event) => update('readTime', event.target.value)} /></label>
        <label className="qs-wide">Fallback cover image URL<input value={story.image ?? ''} onChange={(event) => update('image', event.target.value)} /></label>
        <ImageUpload label="Story cover / header banner" value={story.bannerImage} fallback={artwork['st-cover'] || story.image} onChange={(value) => update('bannerImage', value)} onPending={changePending} />
        <ImageUpload label="Card cover image" value={story.cardImage} fallback={artwork['hp-cover'] || story.image} onChange={(value) => update('cardImage', value)} onPending={changePending} />
        <label className="qs-wide">Opening quote<textarea value={quote} onChange={(event) => setQuote(event.target.value)} rows={2} /></label>
      </div>
      <h2>Chapters</h2>
      {story.chapters.map((chapter, index) => (
        <fieldset key={index} className="qs-fields qs-chapter">
          <legend>Chapter {index + 1}</legend>
          <label className="qs-wide">Chapter title<input value={chapter.title} onChange={(event) => updateChapter(index, 'title', event.target.value)} /></label>
          <label className="qs-wide">Body (blank line between paragraphs)<textarea rows={6} value={chapter.paragraphs.join('\n\n')} onChange={(event) => updateChapter(index, 'paragraphs', event.target.value.split(/\n[ \t]*\n/))} /></label>
          <label>Reflection<input value={chapter.reflection ?? ''} onChange={(event) => updateChapter(index, 'reflection', event.target.value)} /></label>
          <label>Fallback chapter image URL<input value={chapter.image ?? ''} onChange={(event) => updateChapter(index, 'image', event.target.value)} /></label>
          <ImageUpload label={`Chapter ${index + 1} image`} value={chapter.imageOverride} fallback={artwork[`cp${index + 1}`] || chapter.image} onChange={(value) => updateChapter(index, 'imageOverride', value)} onPending={changePending} />
          <button className="qs-secondary qs-danger" disabled={Boolean(pendingImages)} type="button" onClick={() => update('chapters', story.chapters.filter((_, position) => position !== index))}><Trash2 size={15} /> Remove chapter</button>
        </fieldset>
      ))}
      <button className="qs-secondary" type="button" onClick={() => update('chapters', [...story.chapters, emptyChapter])}><Plus size={16} /> Add chapter</button>
      <label>Closing quote<textarea rows={2} value={story.closingQuote ?? ''} onChange={(event) => update('closingQuote', event.target.value)} /></label>
      <div className="qs-actions">
        <button className="qs-primary" type="submit" disabled={Boolean(pendingImages)}>{pendingImages ? 'Preparing images…' : 'Save story'}</button>
        <button className="qs-secondary" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
