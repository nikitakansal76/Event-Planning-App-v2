import { motion, useAnimation } from 'framer-motion'
import { useEffect } from 'react'
import StickerBadge from './StickerBadge'

const SIZE_MAP = {
  small:  { width: 140, height: 180 },
  medium: { width: 200, height: 260 },
  large:  { width: 280, height: 360 },
}

export default function BoardTile({ item, justConfirmed }) {
  const controls = useAnimation()
  const { width, height } = SIZE_MAP[item.size] ?? SIZE_MAP.medium
  const isConfirmed = item.status === 'confirmed'

  useEffect(() => {
    if (!justConfirmed) return
    // bloom: briefly go muted, then burst back to full color
    controls.start({ filter: 'grayscale(100%) opacity(0.35) scale(0.97)', transition: { duration: 0 } })
      .then(() =>
        controls.start({
          filter: 'grayscale(0%) opacity(1) scale(1.06)',
          transition: { duration: 0.45, ease: [0.34, 1.56, 0.64, 1] },
        })
      )
      .then(() =>
        controls.start({
          scale: 1,
          transition: { duration: 0.2 },
        })
      )
  }, [justConfirmed])

  return (
    <motion.div
      className={`board-tile ${isConfirmed ? 'confirmed' : 'swiped'}`}
      style={{
        position: 'absolute',
        left: `${item.x}%`,
        top:  `${item.y}%`,
        width,
        height,
        rotate: item.rotation,
        zIndex: item.zIndex,
        filter: isConfirmed ? 'none' : 'grayscale(60%) opacity(0.55)',
      }}
      animate={controls}
      initial={{ scale: 0.7, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      whileHover={isConfirmed ? { scale: 1.05, zIndex: 99 } : {}}
    >
      <img
        className="board-tile-img"
        src={item.vendor.images.vibrant}
        alt={item.vendor.name}
        draggable={false}
      />
      <div className="board-tile-overlay">
        <div className="board-tile-name">{item.vendor.name}</div>
      </div>

      {isConfirmed && item.vendor.stickers?.map((sticker, i) => (
        <StickerBadge
          key={sticker}
          label={sticker}
          index={i}
          delay={0.1 + i * 0.08}
        />
      ))}

      {isConfirmed && (
        <div className="board-confirmed-badge">✦ confirmed</div>
      )}
    </motion.div>
  )
}
