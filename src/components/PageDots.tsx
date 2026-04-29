import { motion } from 'framer-motion'

type Props = {
  ids: string[]
  activeId: string
  onSelect: (id: string) => void
}

export function PageDots({ ids, activeId, onSelect }: Props) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center">
      <div className="pointer-events-auto rounded-full bg-white/8 px-3 py-2 ring-1 ring-white/14 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          {ids.map((id) => {
            const active = id === activeId
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelect(id)}
                className="relative h-2.5 w-2.5 rounded-full"
                aria-label={`Go to ${id}`}
              >
                <motion.span
                  className="absolute inset-0 rounded-full"
                  animate={{
                    backgroundColor: active ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.28)',
                    scale: active ? 1.15 : 1,
                  }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                />
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
