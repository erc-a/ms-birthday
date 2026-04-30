import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface TimeTravelIntroProps {
  onComplete: () => void
}

export function TimeTravelIntro({ onComplete }: TimeTravelIntroProps) {
  const [year, setYear] = useState(2026)
  const [isFinished, setIsFinished] = useState(false)

  const onCompleteRef = useRef(onComplete)
  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    const startYear = 2026
    const endYear = 2003
    const durationMs = 2000 // Slightly faster
    const steps = startYear - endYear
    const intervalMs = durationMs / steps

    let currentYear = startYear
    
    const interval = setInterval(() => {
      currentYear--
      if (currentYear >= endYear) {
        setYear(currentYear)
      } else {
        clearInterval(interval)
        setIsFinished(true)
        // Hold on the final year for a bit before completing
        setTimeout(() => {
          onCompleteRef.current()
        }, 1200)
      }
    }, intervalMs)

    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05, transition: { duration: 0.8, ease: "easeInOut" } }}
      className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
    >
      <div className="relative z-10 text-center">
        <motion.div
          animate={isFinished ? { scale: 1.1, textShadow: "0 0 40px rgba(255,255,255,0.4)" } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="font-display text-[56px] md:text-[72px] font-bold leading-none tracking-[-0.03em] text-white"
        >
          1 Mei {year}
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isFinished ? 1 : 0, y: isFinished ? 0 : 10 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-[16px] tracking-[-0.01em] text-primary text-glow font-medium"
        >
          A masterpiece was born.
        </motion.div>
      </div>
    </motion.div>
  )
}
