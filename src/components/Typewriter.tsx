import { useEffect, useMemo, useState } from 'react'

type Props = {
  text: string
  isActive: boolean
  speedMs?: number
}

export function Typewriter({ text, isActive, speedMs = 18 }: Props) {
  const normalized = useMemo(() => text.replace(/\r\n/g, '\n'), [text])
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isActive) return

    setCount(0)
    const id = window.setInterval(() => {
      setCount((c) => {
        if (c >= normalized.length) return c
        return c + 1
      })
    }, speedMs)

    return () => window.clearInterval(id)
  }, [isActive, normalized, speedMs])

  const visible = normalized.slice(0, count)
  const done = count >= normalized.length

  return (
    <div className="whitespace-pre-wrap text-[15px] leading-relaxed tracking-[-0.01em] text-text/90">
      {visible}
      <span
        aria-hidden
        className={
          'inline-block w-[0.6ch] translate-y-[1px] rounded-sm bg-text/70 align-middle ' +
          (done ? 'opacity-0' : 'animate-pulse')
        }
      />
    </div>
  )
}
