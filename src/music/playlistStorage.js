export function accessPlaylist(fallback, update) {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('quietstories-admin', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('music')
    request.onerror = () => reject(request.error)
    request.onsuccess = () => {
      const database = request.result
      const transaction = database.transaction('music', update ? 'readwrite' : 'readonly')
      const store = transaction.objectStore('music')
      const read = store.get('playlist')
      let tracks
      read.onsuccess = () => {
        tracks = read.result ?? fallback
        if (update) {
          tracks = update(tracks)
          store.put(tracks, 'playlist')
        }
      }
      transaction.oncomplete = () => {
        database.close()
        resolve(tracks)
      }
      transaction.onabort = () => {
        database.close()
        reject(transaction.error)
      }
    }
  })
}

export function loadPlaylist(fallback) {
  try {
    const saved = JSON.parse(localStorage.getItem('quietstories.playlist.v1'))
    if (Array.isArray(saved)) return saved
  } catch {
    return fallback
  }
  return fallback
}
