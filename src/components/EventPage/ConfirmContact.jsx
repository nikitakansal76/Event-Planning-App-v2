import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import EmailButton from '../EmailButton'

const CATEGORY_LABELS = {
  food:    'Food',
  bakery:  'Bakeries',
  florist: 'Florists',
  music:   'Music',
}

const CATEGORY_ORDER = ['food', 'bakery', 'florist', 'music']

function VendorRow({ vendor, event, onConfirm }) {
  const [exiting, setExiting] = useState(false)

  function handleConfirm() {
    setExiting(true)
    setTimeout(() => onConfirm(vendor), 300)
  }

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          className="confirm-vendor-row"
          layout
          initial={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0, marginBottom: 0 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
        >
          <img
            className="confirm-vendor-img"
            src={vendor.images.vibrant}
            alt={vendor.name}
            draggable={false}
          />
          <div className="confirm-vendor-info">
            <div className="confirm-vendor-name">{vendor.name}</div>
            <div className="confirm-vendor-meta">
              {CATEGORY_LABELS[vendor.category] ?? vendor.category} · {vendor.priceRange}
            </div>
            <div className="confirm-vendor-tags">
              {vendor.styleTags.slice(0, 3).map(tag => (
                <span key={tag} className="confirm-vendor-tag">{tag}</span>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <EmailButton vendor={vendor} event={event} />
            <motion.button
              className="confirm-vendor-btn"
              onClick={handleConfirm}
              whileTap={{ scale: 0.96 }}
            >
              confirm
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default function ConfirmContact({ swipedVendors, confirmedVendors, onConfirm, onGoToSwipe, event }) {
  const confirmedIds = new Set((confirmedVendors ?? []).map(v => v.id))
  const unconfirmed  = (swipedVendors ?? []).filter(v => !confirmedIds.has(v.id))

  if (unconfirmed.length === 0) {
    return (
      <div className="confirm-empty">
        <p className="confirm-empty-text">
          you haven't swiped right on anyone yet —<br />
          head to find vendors to get started
        </p>
        <button className="btn-dark" onClick={onGoToSwipe}>find vendors</button>
      </div>
    )
  }

  // Group by category in defined order
  const grouped = CATEGORY_ORDER.reduce((acc, cat) => {
    const vendors = unconfirmed.filter(v => v.category === cat)
    if (vendors.length) acc.push({ cat, vendors })
    return acc
  }, [])

  return (
    <div className="confirm-screen">
      <h2 className="confirm-heading">vendors you liked</h2>
      <p className="confirm-subtext">confirm the ones you want for your event</p>

      {grouped.map(({ cat, vendors }) => (
        <div key={cat} className="confirm-group">
          <div className="confirm-group-label">{CATEGORY_LABELS[cat]}</div>
          {vendors.map(vendor => (
            <VendorRow key={vendor.id} vendor={vendor} event={event} onConfirm={onConfirm} />
          ))}
        </div>
      ))}
    </div>
  )
}
