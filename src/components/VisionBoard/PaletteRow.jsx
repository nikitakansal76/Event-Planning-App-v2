import { motion } from 'framer-motion'

export default function PaletteRow({ colors }) {
  if (!colors.length) return null

  return (
    <div className="palette-row">
      {colors.map((color, i) => (
        <motion.div
          key={color}
          className="palette-swatch"
          style={{ background: color }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: i * 0.05, type: 'spring', stiffness: 400, damping: 22 }}
          title={color}
        />
      ))}
    </div>
  )
}
