import { AnimatePresence, motion } from 'framer-motion'
import { useMemo } from 'react'

type Piece = {
  left: number
  size: number
  delay: number
  duration: number
  rotate: number
  opacity: number
}

function mulberry32(seed: number) {
  return () => {
    let t = (seed += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function SoftConfetti({ active }: { active: boolean }) {
  const pieces = useMemo(() => {
    const rand = mulberry32(42)
    const count = 26

    const out: Piece[] = []
    for (let i = 0; i < count; i++) {
      out.push({
        left: rand() * 100,
        size: 6 + rand() * 8,
        delay: rand() * 0.8,
        duration: 2.8 + rand() * 1.6,
        rotate: -16 + rand() * 32,
        opacity: 0.08 + rand() * 0.12,
      })
    }

    return out
  }, [])

  return (
    <AnimatePresence>
      {active ? (
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          {pieces.map((p, idx) => (
            <motion.div
              key={idx}
              className="absolute top-[-10%] rounded-full bg-primary blur-[0.2px]"
              style={{
                left: `${p.left}%`,
                width: p.size,
                height: p.size,
                opacity: p.opacity,
              }}
              initial={{ y: '-10%', rotate: p.rotate }}
              animate={{ y: '120%', rotate: p.rotate + 28 }}
              exit={{ opacity: 0 }}
              transition={{ duration: p.duration, ease: 'easeInOut', delay: p.delay }}
            />
          ))}
        </div>
      ) : null}
    </AnimatePresence>
  )
}
