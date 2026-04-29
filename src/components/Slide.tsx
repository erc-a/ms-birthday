import type { PropsWithChildren } from 'react'

type Props = PropsWithChildren<{
  id: string
  className?: string
}>

export function Slide({ id, className = '', children }: Props) {
  return (
    <section
      id={id}
      className={
        'relative flex min-h-[100svh] snap-start items-center justify-center px-6 py-12 ' +
        className
      }
    >
      <div className="relative w-full max-w-[420px]">{children}</div>
    </section>
  )
}
