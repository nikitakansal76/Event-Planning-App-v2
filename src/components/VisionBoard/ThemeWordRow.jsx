import { motion, AnimatePresence } from 'framer-motion'

export default function ThemeWordRow({ themeWords, suggestions, onAdopt }) {
  return (
    <div className="theme-word-row">
      <span className="theme-word-label">your vibe</span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        <AnimatePresence>
          {themeWords.map(word => (
            <motion.span
              key={word}
              className="theme-chip theme-chip-adopted"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 20 }}
            >
              {word}
            </motion.span>
          ))}
        </AnimatePresence>

        <AnimatePresence>
          {suggestions.map((word, i) => (
            <motion.button
              key={word}
              className="theme-chip theme-chip-suggested"
              onClick={() => onAdopt(word)}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ delay: i * 0.06, type: 'spring', stiffness: 380, damping: 20 }}
              title="Add to your vibe"
            >
              + {word}
            </motion.button>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
