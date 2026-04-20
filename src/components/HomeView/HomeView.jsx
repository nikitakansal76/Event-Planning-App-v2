import EventCard from './EventCard'

// Decorative polaroid outlines for the empty state background
function DecorativeBackground() {
  const shapes = [
    { top: '8%',  left: '6%',   rotate: -12, opacity: 0.07 },
    { top: '12%', right: '8%',  rotate:  9,  opacity: 0.06 },
    { top: '55%', left: '3%',   rotate:  6,  opacity: 0.05 },
    { top: '60%', right: '5%',  rotate: -8,  opacity: 0.07 },
    { top: '30%', left: '18%',  rotate: 14,  opacity: 0.04 },
    { top: '35%', right: '16%', rotate: -11, opacity: 0.05 },
    { top: '72%', left: '30%',  rotate:  5,  opacity: 0.06 },
    { top: '20%', left: '44%',  rotate: -7,  opacity: 0.04 },
  ]
  return (
    <div className="home-deco-bg" aria-hidden="true">
      {shapes.map((s, i) => (
        <div
          key={i}
          className="home-deco-polaroid"
          style={{
            top:     s.top,
            left:    s.left,
            right:   s.right,
            transform: `rotate(${s.rotate}deg)`,
            opacity: s.opacity,
          }}
        />
      ))}
    </div>
  )
}

export default function HomeView({ events, onEventClick, onCreateNew }) {
  const isEmpty = events.length === 0

  if (isEmpty) {
    return (
      <div className="home-empty">
        <DecorativeBackground />
        <div className="home-empty-content">
          <h1 className="home-wordmark">vendora</h1>
          <p className="home-tagline">plan your perfect event, one swipe at a time</p>
          <button className="btn-dark home-cta" onClick={onCreateNew}>
            create your first event
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="home-filled">
      {/* Top bar */}
      <div className="home-topbar">
        <span className="home-topbar-wordmark">vendora</span>
        <button className="btn-dark" onClick={onCreateNew}>+ new event</button>
      </div>

      {/* Heading */}
      <div className="home-heading-wrap">
        <h2 className="home-heading">your events</h2>
        <p className="home-subheading">pick up where you left off</p>
      </div>

      {/* Event card grid */}
      <div className="event-card-grid">
        {events.map(event => (
          <EventCard
            key={event.id}
            event={event}
            onClick={() => onEventClick(event.id)}
          />
        ))}
      </div>
    </div>
  )
}
