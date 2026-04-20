import { useState } from 'react'
import VendorCard from './VendorCard'

export default function SwipeDeck({ vendors, onSwipeRight, onConfirm, onGoToBoard }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [swipeAction, setSwipeAction]   = useState(null) // null|'left'|'right'|'confirm'

  const isDone          = currentIndex >= vendors.length
  const currentVendor   = vendors[currentIndex]
  const remaining       = vendors.length - currentIndex

  // Called by VendorCard after exit animation completes
  function handleSwiped(direction) {
    const vendor = vendors[currentIndex]
    if (swipeAction === 'confirm') {
      onSwipeRight(vendor)
      onConfirm(vendor)
    } else if (direction === 'right') {
      onSwipeRight(vendor)
    }
    setCurrentIndex(i => i + 1)
    setSwipeAction(null)
  }

  // Button handlers — only set the animation trigger; callbacks fire in handleSwiped
  function handleSkip()    { setSwipeAction('left') }
  function handleLike()    { setSwipeAction('right') }
  function handleConfirm() { setSwipeAction('confirm') }

  if (isDone) {
    return (
      <div className="swipe-screen">
        <div className="swipe-nav">
          <span className="swipe-nav-logo">vendora</span>
        </div>
        <div className="swipe-done">
          <div className="swipe-done-title">you've seen them all ✦</div>
          <div className="swipe-done-sub">ready to see your vision board?</div>
          <button className="btn btn-primary" onClick={onGoToBoard}>
            View my board →
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="swipe-screen">
      {/* Nav */}
      <div className="swipe-nav">
        <span className="swipe-nav-logo">vendora</span>
        <span className="swipe-counter">{currentIndex + 1} / {vendors.length}</span>
      </div>

      <VendorCard
        key={currentVendor.id}
        vendor={currentVendor}
        swipeAction={swipeAction}
        onSwiped={handleSwiped}
        onSkip={handleSkip}
        onLike={handleLike}
        disabled={!!swipeAction}
      />

      <button
        className="swipe-btn-confirm swipe-btn"
        onClick={handleConfirm}
        disabled={!!swipeAction}
      >
        ✓ Confirm vendor
      </button>

      {/* Go to board early */}
      <button className="swipe-go-board" onClick={onGoToBoard}>
        {remaining > 1 ? `skip ahead — view board (${currentIndex} saved)` : 'view your board →'}
      </button>
    </div>
  )
}
