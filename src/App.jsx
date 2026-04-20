import { useState, useEffect } from 'react'
import { loadEvents, saveEvents, saveImage } from './utils/storage'
import HomeView from './components/HomeView/HomeView'
import EventPage from './components/EventPage/EventPage'
import CreateEventModal from './components/CreateEventModal/CreateEventModal'
import { generateVisionBoard } from './services/imageGeneration'

export default function App() {
  const [currentView, setCurrentView]       = useState('home')
  const [currentEventId, setCurrentEventId] = useState(null)
  const [events, setEvents]                 = useState(() => loadEvents())
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [toast, setToast]                   = useState(null) // string | null

  // Persist events to localStorage whenever they change
  useEffect(() => { saveEvents(events) }, [events])

  // Auto-dismiss toast after 4s
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(t)
  }, [toast])

  function goHome() {
    setCurrentView('home')
    setCurrentEventId(null)
  }

  function goToEvent(id) {
    setCurrentView('event')
    setCurrentEventId(id)
  }

  function openCreateModal()  { setShowCreateModal(true) }
  function closeCreateModal() { setShowCreateModal(false) }

  // ── Vision board generation ──────────────────────────────────────────────

  async function regenerateVisionBoard(event) {
    const eventId = event.id
    console.log('[1] regenerateVisionBoard called for:', eventId, event.name)

    // Mark as generating
    setEvents(prev => prev.map(e =>
      e.id === eventId ? { ...e, isGenerating: true } : e
    ))
    console.log('[2] isGenerating set to true')

    const url = await generateVisionBoard(event)
    console.log('[3] generateVisionBoard returned:', url)

    setEvents(prev => prev.map(e => {
      if (e.id !== eventId) return e
      if (!url) {
        console.log('[4] url was null — showing toast')
        setToast('vision board could not be updated right now')
        return { ...e, isGenerating: false }
      }
      console.log('[4] setting visionBoardUrl on event')
      saveImage(eventId, url)
      return {
        ...e,
        visionBoardPrev: e.visionBoardUrl,
        visionBoardUrl:  url,
        isGenerating:    false,
      }
    }))
  }

  // ── Event lifecycle ──────────────────────────────────────────────────────

  function handleCreateComplete(newEvent) {
    setEvents(prev => [...prev, newEvent])
    closeCreateModal()
    goToEvent(newEvent.id)
    regenerateVisionBoard(newEvent)
  }

  function handleUpdateEvent(updatedEvent) {
    setEvents(prev => prev.map(e => e.id === updatedEvent.id ? updatedEvent : e))
  }

  function handleConfirmVendor(eventId, vendor) {
    // Build the updated event first so we can pass it directly to generation
    const existingEvent = events.find(e => e.id === eventId)
    if (!existingEvent) return
    const alreadyConfirmed = (existingEvent.confirmedVendors ?? []).some(v => v.id === vendor.id)
    if (alreadyConfirmed) return

    const updatedEvent = {
      ...existingEvent,
      confirmedVendors: [...(existingEvent.confirmedVendors ?? []), vendor],
    }
    setEvents(prev => prev.map(e => e.id === eventId ? updatedEvent : e))
    regenerateVisionBoard(updatedEvent)
  }

  const currentEvent = events.find(e => e.id === currentEventId) ?? null

  return (
    <div className="app">
      {currentView === 'home' && (
        <HomeView
          events={events}
          onEventClick={goToEvent}
          onCreateNew={openCreateModal}
        />
      )}

      {currentView === 'event' && currentEvent && (
        <EventPage
          event={currentEvent}
          onGoHome={goHome}
          onUpdateEvent={handleUpdateEvent}
          onConfirmVendor={(vendor) => handleConfirmVendor(currentEvent.id, vendor)}
        />
      )}

      {showCreateModal && (
        <CreateEventModal
          onComplete={handleCreateComplete}
          onClose={closeCreateModal}
        />
      )}

      {/* Toast */}
      {toast && (
        <div className="app-toast" onClick={() => setToast(null)}>
          {toast}
        </div>
      )}
    </div>
  )
}
