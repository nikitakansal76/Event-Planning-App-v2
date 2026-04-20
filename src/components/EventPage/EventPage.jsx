import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import allVendors from '../../data/vendors'
import SwipeDeck from '../SwipeDeck/SwipeDeck'
import VisionBoard from '../VisionBoard/VisionBoard'
import ConfirmContact from './ConfirmContact'

const TYPE_BADGE = {
  Wedding:   { bg: '#F9E4EE', color: '#9B6B8A' },
  Birthday:  { bg: '#EEEDFE', color: '#534AB7' },
  Corporate: { bg: '#E6F1FB', color: '#185FA5' },
  Pregame:   { bg: '#FAEEDA', color: '#854F0B' },
}

export default function EventPage({ event, onGoHome, onUpdateEvent, onConfirmVendor }) {
  const [view, setView] = useState('board') // 'board' | 'swipe' | 'confirm'

  const swipedIds    = new Set((event.swipedVendors ?? []).map(v => v.id))
  const unseen       = allVendors.filter(v => !swipedIds.has(v.id))

  function handleSwipeRight(vendor) {
    onUpdateEvent({
      ...event,
      swipedVendors: [...(event.swipedVendors ?? []), vendor],
    })
  }

  function handleConfirm(vendor) {
    onConfirmVendor(vendor)
  }

  function handleAddThemeWord(word) {
    if ((event.themeWords ?? []).includes(word)) return
    onUpdateEvent({ ...event, themeWords: [...(event.themeWords ?? []), word] })
  }

  const badge = TYPE_BADGE[event.type] ?? { bg: '#F2EDE6', color: '#8B5E3C' }

  return (
    <div className="event-page">
      {/* Top bar */}
      <div className="event-page-topbar">
        <button className="event-page-back btn btn-ghost" onClick={onGoHome}>
          ← home
        </button>
        <span className="event-page-wordmark">vendora</span>
        <div style={{ width: 80 }} />
      </div>

      {/* Event header */}
      <div className="event-page-header">
        <div className="event-page-header-row">
          <h1 className="event-page-name">{event.name}</h1>
          <span
            className="event-type-badge"
            style={{ background: badge.bg, color: badge.color }}
          >
            {event.type}
          </span>
        </div>
        {(event.date || event.budget) && (
          <div className="event-page-meta">
            {event.budget && <span>Budget: ${Number(event.budget).toLocaleString()}</span>}
            {event.budget && event.date && <span className="meta-dot">·</span>}
            {event.date && <span>{event.date}</span>}
          </div>
        )}
        {event.themeWords?.length > 0 && (
          <div className="event-page-vibes">
            {event.themeWords.map(w => (
              <span key={w} className="setup-tag">{w}</span>
            ))}
          </div>
        )}
        {(event.confirmedVendors?.length ?? 0) > 0 && (
          <div className="event-page-confirmed-row">
            <span className="event-page-confirmed-label">confirmed:</span>
            <AnimatePresence>
              {event.confirmedVendors.map(v => (
                <motion.span
                  key={v.id}
                  className="event-page-confirmed-pill"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                >
                  {v.name}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Tab nav — Vision Board | Find Vendors | Confirm & Contact */}
      <div className="event-page-tabs">
        <button
          className={`event-page-tab ${view === 'board' ? 'active' : ''}`}
          onClick={() => setView('board')}
        >
          vision board
        </button>
        <button
          className={`event-page-tab ${view === 'swipe' ? 'active' : ''}`}
          onClick={() => setView('swipe')}
        >
          find vendors
        </button>
        <button
          className={`event-page-tab ${view === 'confirm' ? 'active' : ''}`}
          onClick={() => setView('confirm')}
        >
          confirm & contact
          {(event.swipedVendors?.length ?? 0) > (event.confirmedVendors?.length ?? 0) && (
            <span className="event-page-tab-badge">
              {(event.swipedVendors?.length ?? 0) - (event.confirmedVendors?.length ?? 0)}
            </span>
          )}
        </button>
      </div>

      {/* Views */}
      {view === 'board' && (
        <VisionBoard
          confirmedVendors={event.confirmedVendors ?? []}
          swipedVendors={event.swipedVendors ?? []}
          themeWords={event.themeWords ?? []}
          onAddThemeWord={handleAddThemeWord}
          onBackToSwipe={() => setView('swipe')}
          visionBoardUrl={event.visionBoardUrl ?? null}
          visionBoardPrev={event.visionBoardPrev ?? null}
          isGenerating={event.isGenerating ?? false}
        />
      )}

      {view === 'swipe' && (
        <SwipeDeck
          vendors={unseen}
          onSwipeRight={handleSwipeRight}
          onConfirm={handleConfirm}
          onGoToBoard={() => setView('board')}
        />
      )}

      {view === 'confirm' && (
        <ConfirmContact
          swipedVendors={event.swipedVendors ?? []}
          confirmedVendors={event.confirmedVendors ?? []}
          onConfirm={handleConfirm}
          onGoToSwipe={() => setView('swipe')}
          event={event}
        />
      )}
    </div>
  )
}
