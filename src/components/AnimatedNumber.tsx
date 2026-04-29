import { animate, useMotionValue } from 'framer-motion'
import { useEffect, useState } from 'react'

type Props = {
  value: number | string
  isActive: boolean
  duration?: number
  suffix?: string
}

export function AnimatedNumber({
  value,
  isActive,
  duration = 1.4,
  suffix = '',
}: Props) {
  const isNumber = typeof value === 'number'
  const motionValue = useMotionValue(0)
  const [display, setDisplay] = useState<number | string>(isNumber ? 0 : value)

  useEffect(() => {
    if (!isActive || !isNumber) return

    const controls = animate(motionValue, value as number, {
      duration,
      ease: 'easeInOut',
    })

    return controls.stop
  }, [duration, isActive, isNumber, motionValue, value])

  useEffect(() => {
    if (!isNumber) return
    return motionValue.on('change', (latest) => {
      setDisplay(Math.round(latest))
    })
  }, [isNumber, motionValue])

  return (
    <span>
      {display}
      {suffix}
    </span>
  )
}
