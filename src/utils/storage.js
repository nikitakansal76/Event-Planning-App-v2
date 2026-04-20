const EVENTS_KEY = 'vendora_events'
const IMG_PREFIX = 'vendora_img_'

// ─── Image storage (separate keys, one per event) ────────────────────────────

export function saveImage(eventId, base64) {
  try {
    localStorage.setItem(IMG_PREFIX + eventId, base64)
    return true
  } catch {
    console.warn('Image could not be persisted — localStorage quota exceeded')
    return false
  }
}

export function loadImage(eventId) {
  return localStorage.getItem(IMG_PREFIX + eventId) ?? null
}

export function deleteImage(eventId) {
  localStorage.removeItem(IMG_PREFIX + eventId)
}

// ─── Event storage (no base64 blobs — images stripped out) ───────────────────

export function saveEvents(events) {
  try {
    // Strip base64 image data before storing — images live in their own keys
    const stripped = events.map(e => ({
      ...e,
      visionBoardUrl:  e.visionBoardUrl?.startsWith('data:') ? '__stored__' : e.visionBoardUrl,
      visionBoardPrev: null, // never persist the prev transition image
      isGenerating:    false, // never persist a loading state
    }))
    localStorage.setItem(EVENTS_KEY, JSON.stringify(stripped))
  } catch {
    console.warn('Events could not be saved to localStorage')
  }
}

export function loadEvents() {
  try {
    const events = JSON.parse(localStorage.getItem(EVENTS_KEY)) || []
    // Rehydrate image URLs from their separate keys
    return events.map(e => ({
      ...e,
      visionBoardUrl: e.visionBoardUrl === '__stored__' ? loadImage(e.id) : e.visionBoardUrl,
    }))
  } catch {
    return []
  }
}
