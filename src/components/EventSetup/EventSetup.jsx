import { useState } from 'react'

const EVENT_TYPES = [
  { type: 'Wedding',   emoji: '💍' },
  { type: 'Birthday',  emoji: '🎂' },
  { type: 'Corporate', emoji: '🤝' },
  { type: 'Pregame',   emoji: '🥂' },
]

export default function EventSetup({ onComplete }) {
  const [selectedType, setSelectedType] = useState(null)
  const [inputValue, setInputValue]     = useState('')

  // Parse comma- or space-separated words, strip empties, max 5
  const parsedWords = inputValue
    .split(/[,\s]+/)
    .map(w => w.trim().toLowerCase())
    .filter(Boolean)
    .slice(0, 5)

  const canContinue = selectedType !== null && parsedWords.length > 0

  function handleContinue() {
    if (!canContinue) return
    onComplete(parsedWords)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && canContinue) handleContinue()
  }

  return (
    <div className="setup-screen">
      <div className="setup-logo">vendora</div>

      <h1 className="setup-heading">
        what kind of event are you planning?
      </h1>

      {/* Event type grid */}
      <div className="event-type-grid">
        {EVENT_TYPES.map(({ type, emoji }) => (
          <button
            key={type}
            className={`event-type-tile ${selectedType === type ? 'selected' : ''}`}
            onClick={() => setSelectedType(type)}
          >
            <span className="tile-emoji">{emoji}</span>
            {type}
          </button>
        ))}
      </div>

      <p className="setup-divider">now describe your vision</p>

      {/* Theme words input */}
      <div className="theme-input-wrap">
        <label className="theme-input-label" htmlFor="theme-input">
          Type 2–3 words that capture the feeling
        </label>
        <input
          id="theme-input"
          className="theme-input"
          type="text"
          placeholder="e.g. romantic, golden, intimate"
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
        />
      </div>
      <p className="theme-input-hint">separate words with a space or comma</p>

      {/* Live preview chips */}
      {parsedWords.length > 0 && (
        <div className="setup-tags-preview">
          {parsedWords.map(word => (
            <span key={word} className="setup-tag">{word}</span>
          ))}
        </div>
      )}

      {/* Continue button */}
      <button
        className="btn btn-primary"
        onClick={handleContinue}
        disabled={!canContinue}
        style={{ opacity: canContinue ? 1 : 0.4, cursor: canContinue ? 'pointer' : 'default' }}
      >
        Continue — find your vendors →
      </button>
    </div>
  )
}
