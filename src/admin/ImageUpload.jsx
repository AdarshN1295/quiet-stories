import { useState } from 'react'

async function prepareImage(file) {
  const bitmap = await createImageBitmap(file)
  try {
    const scale = Math.min(1, 1440 / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/webp', 0.82)
  } finally {
    bitmap.close()
  }
}

export default function ImageUpload({ label, value, fallback, onChange, onPending }) {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function upload(event) {
    const input = event.currentTarget
    const [file] = input.files
    if (!file) return
    input.value = ''
    setError('')
    setLoading(true)
    onPending(1)
    try {
      onChange(await prepareImage(file))
    } catch {
      setError('This image could not be opened. Choose a JPEG, PNG, WebP, or AVIF image.')
    } finally {
      setLoading(false)
      onPending(-1)
    }
  }

  return (
    <div className="qs-wide qs-image-upload">
      <label>{label}<input type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={loading} onChange={upload} /></label>
      {error && <p className="qs-error" role="alert">{error}</p>}
      {(value || fallback?.trim()) && <img src={value || fallback} alt={label + ' preview'} />}
      {value && <button className="qs-secondary" type="button" disabled={loading} onClick={() => onChange('')}>Remove uploaded image</button>}
    </div>
  )
}
