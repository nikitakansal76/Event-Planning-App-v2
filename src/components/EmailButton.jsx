import { motion } from 'framer-motion'
import { openEmailDraft } from '../utils/emailBuilder'

export default function EmailButton({ vendor, event }) {
  return (
    <motion.button
      className="email-btn"
      onClick={() => openEmailDraft(vendor, event)}
      whileTap={{ scale: 0.96 }}
    >
      email vendor
    </motion.button>
  )
}
