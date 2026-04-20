import { motion } from 'framer-motion'
import { useMemo } from 'react'

const SCATTER = [
  { left: -36, top: 10 },
  { left: '32%', top: -24 },
  { left: '72%', top: '12%' },
  { left: '8%',  top: '82%' },
  { left: '60%', top: '90%' },
]

export default function StickerBadge({ label, index, delay = 0 }) {
  const pos = SCATTER[index % SCATTER.length]
  const rotation = useMemo(() => (Math.random() - 0.5) * 28, [])

  return (
    <motion.div
      className="sticker-badge"
      style={{ left: pos.left, top: pos.top, rotate: rotation }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay, type: 'spring', stiffness: 420, damping: 18 }}
    >
      {label}
    </motion.div>
  )
}
