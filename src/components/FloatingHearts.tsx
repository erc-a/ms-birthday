import { motion } from 'framer-motion'

const HEARTS = [
  { left: '8%', top: '18%', size: 18, delay: 0.0, duration: 7.5 },
  { left: '78%', top: '22%', size: 14, delay: 0.6, duration: 8.2 },
  { left: '16%', top: '68%', size: 12, delay: 1.2, duration: 9.0 },
  { left: '84%', top: '72%', size: 16, delay: 0.9, duration: 7.9 },
  { left: '50%', top: '10%', size: 10, delay: 1.8, duration: 10.5 },
]

export function FloatingHearts() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {HEARTS.map((h, idx) => (
        <motion.div
          key={idx}
          className="absolute text-white"
          style={{
            left: h.left,
            top: h.top,
            fontSize: h.size,
            opacity: 0.07,
            mixBlendMode: 'screen',
          }}
          initial={{ y: 0, rotate: -6, filter: 'blur(0.2px)' }}
          animate={{ y: [-2, 10, -2], rotate: [-6, 4, -6] }}
          transition={{
            duration: h.duration,
            ease: 'easeInOut',
            repeat: Infinity,
            delay: h.delay,
          }}
        >
          ❤
        </motion.div>
      ))}
    </div>
  )
}
