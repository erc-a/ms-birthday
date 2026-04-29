import { motion } from 'framer-motion'

export function AppBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0">
      <div className="absolute inset-0 bg-bg" />
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.95, 0.75, 0.95],
          rotate: [0, 1.5, -1.5, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 origin-center"
        style={{
          background:
            'radial-gradient(1200px 820px at 20% 15%, rgba(163,29,69,0.25), transparent 58%), radial-gradient(1100px 780px at 92% 28%, rgba(163,29,69,0.15), transparent 60%), radial-gradient(900px 700px at 55% 92%, rgba(163,29,69,0.08), transparent 62%), linear-gradient(180deg, rgba(5,5,7,0.0) 0%, rgba(5,5,7,1) 55%, rgba(5,5,7,1) 100%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.1]"
        style={{
          background:
            'radial-gradient(600px 600px at 50% 30%, rgba(255,255,255,0.03), transparent 65%), radial-gradient(720px 720px at 18% 62%, rgba(255,255,255,0.02), transparent 62%), radial-gradient(820px 820px at 86% 70%, rgba(255,255,255,0.01), transparent 60%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
        style={{ backgroundImage: 'url(/noise.svg)', backgroundSize: '160px 160px' }}
      />
    </div>
  )
}
