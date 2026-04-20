import { useEffect } from 'react'
import { motion, useMotionValue, useTransform, useAnimation } from 'framer-motion'

const CATEGORY_LABELS = {
  food:    'Catering',
  bakery:  'Bakery',
  florist: 'Florist',
  music:   'Music',
}

export default function VendorCard({ vendor, swipeAction, onSwiped, onSkip, onLike, disabled }) {
  const controls  = useAnimation()
  const x         = useMotionValue(0)
  const rotate    = useTransform(x, [-220, 220], [-18, 18])
  const likeOpacity = useTransform(x, [20, 90], [0, 1])
  const nopeOpacity = useTransform(x, [-90, -20], [1, 0])

  // Enter animation on mount
  useEffect(() => {
    controls.start({
      scale: 1, opacity: 1, x: 0, rotate: 0,
      transition: { type: 'spring', stiffness: 280, damping: 22 },
    })
  }, [vendor.id]) // re-run when a new vendor is shown

  // Button-triggered exit
  useEffect(() => {
    if (!swipeAction) return
    const isRight = swipeAction === 'right' || swipeAction === 'confirm'
    controls.start({
      x: isRight ? 700 : -700,
      opacity: 0,
      rotate: isRight ? 22 : -22,
      transition: { duration: 0.32, ease: 'easeIn' },
    }).then(() => onSwiped(isRight ? 'right' : 'left'))
  }, [swipeAction])

  function handleDragEnd(_, info) {
    if (info.offset.x > 100) {
      controls.start({
        x: 700, opacity: 0, rotate: 22,
        transition: { duration: 0.32, ease: 'easeIn' },
      }).then(() => onSwiped('right'))
    } else if (info.offset.x < -100) {
      controls.start({
        x: -700, opacity: 0, rotate: -22,
        transition: { duration: 0.32, ease: 'easeIn' },
      }).then(() => onSwiped('left'))
    } else {
      // Snap back
      controls.start({
        x: 0, rotate: 0,
        transition: { type: 'spring', stiffness: 400, damping: 28 },
      })
    }
  }

  return (
    <motion.div
      className="vendor-card"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.85}
      animate={controls}
      style={{ x, rotate }}
      initial={{ scale: 0.94, opacity: 0 }}
      onDragEnd={handleDragEnd}
      whileTap={{ cursor: 'grabbing' }}
    >
      {/* Like / Nope badges */}
      <motion.div className="swipe-badge swipe-badge-like" style={{ opacity: likeOpacity }}>
        LIKE ♥
      </motion.div>
      <motion.div className="swipe-badge swipe-badge-nope" style={{ opacity: nopeOpacity }}>
        NOPE ✕
      </motion.div>

      {/* Image */}
      <img
        className="vendor-card-img"
        src={vendor.images.vibrant}
        alt={vendor.name}
        draggable={false}
      />

      {/* Body */}
      <div className="vendor-card-body">
        <div className="vendor-card-top">
          <div className="vendor-card-name">{vendor.name}</div>
          <div className="vendor-card-price">{vendor.priceRange}</div>
        </div>
        <div className="vendor-card-category">
          {CATEGORY_LABELS[vendor.category] ?? vendor.category}
        </div>
        <p className="vendor-card-desc">{vendor.description}</p>
        <div className="vendor-card-tags">
          {vendor.styleTags.map(tag => (
            <span key={tag} className="vendor-tag-pill">{tag}</span>
          ))}
        </div>

        {/* Action buttons — bottom corners of the card body */}
        <div className="vendor-card-actions">
          <button
            className="swipe-btn swipe-btn-skip"
            onClick={onSkip}
            title="Skip"
            disabled={disabled}
          >
            ✕
          </button>
          <button
            className="swipe-btn swipe-btn-like"
            onClick={onLike}
            title="Save"
            disabled={disabled}
          >
            ♥
          </button>
        </div>
      </div>
    </motion.div>
  )
}
