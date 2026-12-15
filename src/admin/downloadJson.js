export function downloadJson(filename, data) {
  downloadFile(filename, new Blob([JSON.stringify(data, null, 2) + '\n'], { type: 'application/json' }))
}

export function downloadFile(filename, blob) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
