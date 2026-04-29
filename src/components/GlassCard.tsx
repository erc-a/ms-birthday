import type { PropsWithChildren } from 'react'

export function GlassCard({
  children,
  className = '',
}: PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={
        'rounded-3xl bg-gradient-to-b from-black/60 to-black/30 backdrop-blur-xl shadow-glass-inset ring-1 ring-white/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-glass-inset-lift ' +
        className
      }
    >
      {children}
    </div>
  )
}
