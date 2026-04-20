import { motion, AnimatePresence } from 'framer-motion'
import styleLibrary from '../../data/styleLibrary'
import ThemeWordRow from './ThemeWordRow'
import PaletteRow from './PaletteRow'

// ─── helpers ────────────────────────────────────────────────────────────────

function extractPalette(vendors) {
  const seen = new Set()
  const out  = []
  vendors.forEach(v => {
    ;(v.colorPalette ?? []).slice(0, 2).forEach(c => {
      if (!seen.has(c)) { seen.add(c); out.push(c) }
    })
  })
  return out.slice(0, 6)
}

function getSuggestions(confirmedVendors, themeWords) {
  const existing = new Set(themeWords.map(w => w.toLowerCase()))
  const sugg     = new Set()
  confirmedVendors.forEach(v => {
    const tags = v.styleTags ?? []
    styleLibrary.forEach(lib => {
      if (lib.relatedTags.some(t => tags.includes(t))) {
        lib.suggestedThemeWords.forEach(s => { if (!existing.has(s)) sugg.add(s) })
      }
    })
  })
  return [...sugg].slice(0, 3)
}

// ─── component ───────────────────────────────────────────────────────────────

export default function VisionBoard({
  confirmedVendors,
  swipedVendors,
  themeWords,
  onAddThemeWord,
  onBackToSwipe,
  visionBoardUrl,
  visionBoardPrev,
  isGenerating,
}) {
  const palette     = extractPalette(confirmedVendors)
  const suggestions = getSuggestions(confirmedVendors, themeWords)

  return (
    <div className="board-screen">
      {/* Nav */}
      <div className="board-nav">
        <span className="board-nav-logo">vendora</span>
        <button className="btn btn-ghost" onClick={onBackToSwipe}>← back to swipe</button>
      </div>

      <div className="board-container">
        {/* Header */}
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 28, marginBottom: 20 }}>
          your vision board
        </h2>
        <ThemeWordRow
          themeWords={themeWords}
          suggestions={suggestions}
          onAdopt={onAddThemeWord}
        />
        {palette.length > 0 && <PaletteRow colors={palette} />}

        {/* Canvas — loading screen or generated image */}
        <AnimatePresence mode="wait">
          {isGenerating ? (
            <motion.div
              key="loading"
              className="board-canvas board-loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="board-loading-dots">
                <span className="board-loading-dot" style={{ animationDelay: '0s' }} />
                <span className="board-loading-dot" style={{ animationDelay: '0.3s' }} />
                <span className="board-loading-dot" style={{ animationDelay: '0.6s' }} />
              </div>
              <p className="board-loading-title">your vision board is loading</p>
              <p className="board-loading-sub">we are crafting something beautiful for you</p>
            </motion.div>
          ) : (
            <motion.div
              key="canvas"
              className="board-canvas"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Empty state */}
              {!visionBoardUrl && (
                <div className="board-empty-state">
                  <p className="board-empty-text">
                    your vision board is taking shape —<br />
                    start swiping to bring it to life
                  </p>
                </div>
              )}

              {/* Generated image */}
              {visionBoardUrl && (
                <img
                  src={visionBoardUrl}
                  alt="vision board"
                  style={{
                    width: '100%', height: '100%',
                    objectFit: 'cover', objectPosition: 'center',
                    display: 'block',
                  }}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer counts */}
        <p style={{ textAlign: 'center', color: 'var(--text-faint)', fontSize: 13, marginTop: 16 }}>
          {confirmedVendors.length} confirmed · {Math.max(0, swipedVendors.length - confirmedVendors.length)} saved
        </p>
      </div>
    </div>
  )
}
