import { motion } from 'framer-motion'

export default function TextCard({ item }) {
  return (
    <motion.div
      className="text-card"
      style={{
        left: `${item.x}%`,
        top:  `${item.y}%`,
        rotate: item.rotation,
        zIndex: item.zIndex,
      }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
    >
      <span className="text-card-phrase">{item.phrase}</span>
    </motion.div>
  )
}
