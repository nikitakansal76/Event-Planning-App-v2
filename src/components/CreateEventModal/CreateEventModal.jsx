import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const EVENT_TYPES = [
  { type: 'Wedding',   emoji: '💍' },
  { type: 'Birthday',  emoji: '🎂' },
  { type: 'Corporate', emoji: '🤝' },
  { type: 'Pregame',   emoji: '🥂' },
]

const TYPE_BORDER = {
  Wedding:   '#D4A5C0',
  Birthday:  '#A9A4E0',
  Corporate: '#7DB3D8',
  Pregame:   '#D4A47A',
}

const VIBE_WORDS = [
  'romantic', 'golden', 'intimate', 'festive',
  'bold', 'dreamy', 'elegant', 'rustic',
  'moody', 'coastal', 'playful', 'luxe',
  'whimsical', 'earthy', 'modern', 'electric',
]

const STEP_VARIANTS = {
  enter:  { opacity: 0, x: 40 },
  center: { opacity: 1, x: 0  },
  exit:   { opacity: 0, x: -40 },
}

export default function CreateEventModal({ onComplete, onClose }) {
  const [step, setStep]               = useState(1)
  const [eventType, setEventType]     = useState(null)
  const [eventName, setEventName]     = useState('')
  const [eventDate, setEventDate]     = useState('')
  const [budget, setBudget]           = useState('')
  const [selectedVibes, setSelectedVibes] = useState([])
  const [customWord, setCustomWord]   = useState('')
  const customInputRef                = useRef(null)

  // ── Step 1 ──────────────────────────────────────────
  function handleTypeSelect(type) {
    setEventType(type)
    setTimeout(() => setStep(2), 120)
  }

  // ── Step 2 ──────────────────────────────────────────
  const canContinueStep2 = eventName.trim().length > 0

  // ── Step 3 ──────────────────────────────────────────
  function toggleVibe(word) {
    setSelectedVibes(prev =>
      prev.includes(word)
        ? prev.filter(w => w !== word)
        : prev.length < 4 ? [...prev, word] : prev
    )
  }

  function handleCustomWord(e) {
    if (e.key === 'Enter' && customWord.trim()) {
      const word = customWord.trim().toLowerCase()
      if (!selectedVibes.includes(word) && selectedVibes.length < 4) {
        setSelectedVibes(prev => [...prev, word])
      }
      setCustomWord('')
    }
  }

  const canCreate = selectedVibes.length > 0

  // ── Submit ───────────────────────────────────────────
  function handleCreate() {
    if (!canCreate) return
    const newEvent = {
      id:               Date.now().toString(),
      name:             eventName.trim(),
      type:             eventType,
      date:             eventDate || null,
      budget:           budget ? Number(budget) : null,
      themeWords:       selectedVibes,
      swipedVendors:    [],
      confirmedVendors: [],
      boardTiles:       [],
      textCards:        [],
      palette:          [],
      boardLayout:      'collage',
      visionBoardUrl:   null,
      visionBoardPrev:  null,
      isGenerating:     false,
    }
    onComplete(newEvent)
  }

  // ── Backdrop click ───────────────────────────────────
  function handleBackdropClick(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <motion.div
        className="modal-card"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0,  opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Close button */}
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>

        <AnimatePresence mode="wait">

          {/* ── STEP 1 — Event type ── */}
          {step === 1 && (
            <motion.div
              key="step1"
              variants={STEP_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: 'easeInOut' }}
            >
              <h2 className="modal-heading">what are you planning?</h2>
              <div className="event-type-grid">
                {EVENT_TYPES.map(({ type, emoji }) => (
                  <motion.button
                    key={type}
                    className={`event-type-tile ${eventType === type ? 'selected' : ''}`}
                    style={{ '--tile-border': TYPE_BORDER[type] }}
                    onClick={() => handleTypeSelect(type)}
                    whileTap={{ scale: 0.96 }}
                  >
                    <span className="event-type-emoji">{emoji}</span>
                    <span>{type}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* ── STEP 2 — Event details ── */}
          {step === 2 && (
            <motion.div
              key="step2"
              variants={STEP_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: 'easeInOut' }}
            >
              <h2 className="modal-heading">tell us about your event</h2>

              <div className="modal-field">
                <label className="modal-label">event name <span className="modal-required">*</span></label>
                <input
                  className="modal-input"
                  type="text"
                  placeholder="e.g. Sarah & Tom's Wedding"
                  value={eventName}
                  onChange={e => setEventName(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && canContinueStep2) setStep(3) }}
                  autoFocus
                />
              </div>

              <div className="modal-field">
                <label className="modal-label">when is it? <span className="modal-optional">(optional)</span></label>
                <input
                  className="modal-input"
                  type="date"
                  value={eventDate}
                  onChange={e => setEventDate(e.target.value)}
                />
              </div>

              <div className="modal-field">
                <label className="modal-label">what's your budget? <span className="modal-optional">(optional)</span></label>
                <div className="modal-input-prefix-wrap">
                  <span className="modal-input-prefix">$</span>
                  <input
                    className="modal-input modal-input-prefixed"
                    type="number"
                    placeholder="5000"
                    value={budget}
                    onChange={e => setBudget(e.target.value)}
                    min="0"
                  />
                </div>
              </div>

              <div className="modal-actions">
                <button className="modal-btn-back" onClick={() => setStep(1)}>← back</button>
                <button
                  className="btn-dark"
                  onClick={() => setStep(3)}
                  disabled={!canContinueStep2}
                  style={{ opacity: canContinueStep2 ? 1 : 0.4, cursor: canContinueStep2 ? 'pointer' : 'default' }}
                >
                  Continue →
                </button>
              </div>
            </motion.div>
          )}

          {/* ── STEP 3 — Vibe words ── */}
          {step === 3 && (
            <motion.div
              key="step3"
              variants={STEP_VARIANTS}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: 'easeInOut' }}
            >
              <h2 className="modal-heading">what's the vibe?</h2>
              <p className="modal-subtext">
                choose words that capture the feeling you want to create
              </p>

              <div className="vibe-chip-grid">
                {VIBE_WORDS.map(word => {
                  const selected = selectedVibes.includes(word)
                  return (
                    <motion.button
                      key={word}
                      className={`vibe-chip ${selected ? 'selected' : ''}`}
                      onClick={() => toggleVibe(word)}
                      whileTap={{ scale: 0.93 }}
                      animate={{ scale: selected ? 1.04 : 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    >
                      {word}
                    </motion.button>
                  )
                })}

                {/* Custom words appear inline in the grid */}
                {selectedVibes
                  .filter(w => !VIBE_WORDS.includes(w))
                  .map(word => (
                    <motion.button
                      key={word}
                      className="vibe-chip selected"
                      onClick={() => toggleVibe(word)}
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1.04, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    >
                      {word}
                    </motion.button>
                  ))
                }
              </div>

              <input
                ref={customInputRef}
                className="modal-input"
                type="text"
                placeholder="add your own word…"
                value={customWord}
                onChange={e => setCustomWord(e.target.value)}
                onKeyDown={handleCustomWord}
                style={{ marginTop: 12 }}
              />
              {selectedVibes.length >= 4 && (
                <p className="modal-hint">max 4 words selected</p>
              )}

              <div className="modal-actions">
                <button className="modal-btn-back" onClick={() => setStep(2)}>← back</button>
                <button
                  className="btn-dark"
                  onClick={handleCreate}
                  disabled={!canCreate}
                  style={{ opacity: canCreate ? 1 : 0.4, cursor: canCreate ? 'pointer' : 'default' }}
                >
                  Create Event ✦
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </motion.div>
    </div>
  )
}
