import { motion } from 'framer-motion'

const TYPE_BADGE = {
  Wedding:   { bg: '#F9E4EE', color: '#9B6B8A' },
  Birthday:  { bg: '#EEEDFE', color: '#534AB7' },
  Corporate: { bg: '#E6F1FB', color: '#185FA5' },
  Pregame:   { bg: '#FAEEDA', color: '#854F0B' },
}

const CATEGORIES = ['food', 'bakery', 'florist', 'music']

export default function EventCard({ event, onClick }) {
  const badge     = TYPE_BADGE[event.type] ?? { bg: '#F2EDE6', color: '#8B5E3C' }
  const confirmed = event.confirmedVendors ?? []
  const progress  = (confirmed.length / 4) * 100
  const hasVendors = (event.swipedVendors?.length ?? 0) > 0 || confirmed.length > 0

  return (
    <motion.div
      className="event-card"
      onClick={onClick}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {/* Vision board preview */}
      <div className="event-card-preview">
        {event.visionBoardUrl ? (
          <img
            src={event.visionBoardUrl}
            alt="vision board"
            draggable={false}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
          />
        ) : (
          <div className="event-card-preview-empty">
            <span>{event.isGenerating ? 'crafting your board…' : 'your board is waiting…'}</span>
          </div>
        )}
      </div>

      {/* Event info */}
      <div className="event-card-body">
        <div className="event-card-top-row">
          <span className="event-card-name">{event.name}</span>
          <span
            className="event-type-badge"
            style={{ background: badge.bg, color: badge.color }}
          >
            {event.type}
          </span>
        </div>

        {(event.budget || event.date) && (
          <div className="event-card-meta">
            {event.budget && <span>Budget: ${Number(event.budget).toLocaleString()}</span>}
            {event.budget && event.date && <span className="meta-dot">·</span>}
            {event.date && <span>{event.date}</span>}
          </div>
        )}

        {event.themeWords?.length > 0 && (
          <div className="event-card-vibe">
            {event.themeWords.join(' · ')}
          </div>
        )}

        {confirmed.length > 0 && (
          <div className="event-card-confirmed-count">
            {confirmed.length} vendor{confirmed.length !== 1 ? 's' : ''} confirmed
          </div>
        )}

        {/* Progress bar */}
        <div className="event-card-progress-track">
          <motion.div
            className="event-card-progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
          />
        </div>
      </div>
    </motion.div>
  )
}
