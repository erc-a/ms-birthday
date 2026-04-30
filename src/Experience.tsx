import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createAmbientController } from './audio/ambient'
import { TimeTravelIntro } from './components/TimeTravelIntro'
import { createSlideMusicController } from './audio/slideMusic'
import { AppBackground } from './components/AppBackground'
import { AnimatedNumber } from './components/AnimatedNumber'
import { FloatingHearts } from './components/FloatingHearts'
import { GlassCard } from './components/GlassCard'
import { PrimaryButton } from './components/PrimaryButton'
import { Slide } from './components/Slide'
import { SoftConfetti } from './components/SoftConfetti'
import { Typewriter } from './components/Typewriter'
import { CONTENT } from './content'
import { useActiveSection } from './hooks/useActiveSection'

const REVEAL = {
  initial: { opacity: 0, y: 16, scale: 0.985 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.9, ease: 'easeInOut' },
  viewport: { amount: 0.65, once: true },
} as const

export function Experience() {
  const audio = useMemo(() => createAmbientController(), [])
  const slideMusic = useMemo(() => createSlideMusicController(), [])

  const [started, setStarted] = useState(false)
  const [showTimeTravel, setShowTimeTravel] = useState(false)
  const [amenClicked, setAmenClicked] = useState(false)
  const [inviteAccepted, setInviteAccepted] = useState(false)

  const statsRef = useRef<HTMLDivElement | null>(null)
  const statsInView = useInView(statsRef, { amount: 0.7 })

  const messageRef = useRef<HTMLDivElement | null>(null)
  const messageInView = useInView(messageRef, { amount: 0.65 })
  const [messageArmed, setMessageArmed] = useState(false)

  const finalRef = useRef<HTMLDivElement | null>(null)
  const finalInView = useInView(finalRef, { amount: 0.75 })

  const sectionIds = useMemo(
    () => ['spiritual', 'stats', 'memories', 'message', 'prayer', 'blessing', 'final', 'invitation'],
    [],
  )
  const activeId = useActiveSection(sectionIds)

  const daysSince = useMemo(() => {
    const start = new Date('2026-02-26T00:00:00')
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - start.getTime())
    return Math.floor(diffTime / (1000 * 60 * 60 * 24))
  }, [])

  const musicForId = useCallback((id: string): string | null => {
    switch (id) {
      case 'spiritual':
        return CONTENT.spiritual.musicSrc || null
      case 'stats':
        return CONTENT.stats.musicSrc || null
      case 'memories':
        return CONTENT.memories.musicSrc || null
      case 'message':
        return CONTENT.message.musicSrc || null
      case 'prayer':
        return CONTENT.prayer.musicSrc || null
      case 'blessing':
        return CONTENT.blessing.musicSrc || null
      case 'final':
        return CONTENT.final.musicSrc || null
      case 'invitation':
        return CONTENT.invitation.musicSrc || null
      default:
        return null
    }
  }, [])

  useEffect(() => {
    if (!messageInView) return
    setMessageArmed(true)
  }, [messageInView])

  const onStart = () => {
    setShowTimeTravel(true)
  }

  const handleTimeTravelComplete = async () => {
    await audio.start()
    setStarted(true)

    const first = activeId || 'spiritual'
    const firstTrack = musicForId(first) || CONTENT.intro.musicSrc || null
    await slideMusic.play(firstTrack, { fadeMs: 900, volume: 0.6 })
    await audio.setLevel(firstTrack ? 0.14 : 0.35, 650)

    window.setTimeout(() => {
      document.getElementById('spiritual')?.scrollIntoView({ behavior: 'smooth' })
    }, 350)
  }

  useEffect(() => {
    if (!started) return

    const track = musicForId(activeId)
    void slideMusic.play(track, { fadeMs: 650, volume: 0.6 })
    void audio.setLevel(track ? 0.14 : 0.35, 650)
  }, [activeId, audio, musicForId, slideMusic, started])

  useEffect(() => {
    return () => {
      void slideMusic.stop({ fadeMs: 0 })
      void audio.fadeOutAndStop(0)
    }
  }, [audio, slideMusic])

  return (
    <div className="relative h-full">
      <AppBackground />

      <div className="relative z-10 h-[100svh] overflow-y-auto snap-y snap-mandatory no-scrollbar">
        <div className="pointer-events-none fixed inset-0 z-10">
          <FloatingHearts />
        </div>

        {/* 2. SPIRITUAL */}
        <Slide id="spiritual" className="pt-[env(safe-area-inset-top)]">
          <motion.div {...REVEAL}>
            <div className="relative">
              <div className="absolute -inset-8 -z-10 rounded-[44px] bg-primary/18 blur-2xl" />
              <img
                src={CONTENT.spiritual.photoSrc}
                alt={CONTENT.spiritual.photoAlt}
                className="h-[420px] w-full rounded-[32px] object-cover shadow-lift ring-1 ring-white/12"
              />
            </div>

            <div className="mt-7 px-1">
              <div className="font-display text-[42px] font-semibold leading-[1.06] tracking-[-0.02em] text-white text-glow-white">
                {CONTENT.spiritual.headline}
              </div>
              <div className="mt-4 whitespace-pre-wrap text-[15px] leading-relaxed tracking-[-0.01em] text-white/70">
                {CONTENT.spiritual.caption}
              </div>
            </div>
          </motion.div>
        </Slide>

        {/* 3. STATS */}
        <Slide id="stats">
          <motion.div {...REVEAL} ref={statsRef}>
            <div className="px-1">
              <div className="font-display text-[42px] font-semibold leading-[1.06] tracking-[-0.02em] text-white text-glow-white">
                {CONTENT.stats.headline}
              </div>
              <div className="mt-2 text-[15px] leading-relaxed tracking-[-0.01em] text-white/70">
                {CONTENT.stats.caption}
              </div>
            </div>

            <div className="mt-7 grid gap-4">
              {CONTENT.stats.items.map((item, idx) => {
                const value = idx === 1 ? daysSince : item.value
                return (
                  <GlassCard
                    key={item.label}
                    className="px-5 py-5"
                  >
                    <div className="flex flex-col gap-2">
                      <div className="flex items-end justify-between">
                        <div className="text-[14px] font-medium tracking-[-0.01em] text-text-secondary">
                          {item.label}
                        </div>
                        <div className="text-[28px] font-semibold tracking-[-0.03em] text-text">
                          <AnimatedNumber
                            value={value}
                            isActive={statsInView}
                            suffix={item.suffix}
                          />
                        </div>
                      </div>
                      <div className="text-[13px] leading-relaxed tracking-[-0.01em] text-text-secondary/80">
                        {item.caption}
                      </div>
                    </div>
                  </GlassCard>
                )
              })}
            </div>
          </motion.div>
        </Slide>

        {/* 4. MEMORIES */}
        <Slide id="memories">
          <motion.div {...REVEAL}>
            <div className="px-1">
              <div className="font-display text-[42px] font-semibold leading-[1.06] tracking-[-0.02em] text-white text-glow-white">
                {CONTENT.memories.headline}
              </div>
              <div className="mt-2 text-[15px] leading-relaxed tracking-[-0.01em] text-white/70">
                {CONTENT.memories.caption}
              </div>
            </div>

            <div className="relative mt-8 h-[360px]">
              {CONTENT.memories.cards.map((card, idx) => {
                const rotations = [-7, 5, -2] as const
                const left = ['6%', '46%', '18%'] as const
                const top = ['10%', '22%', '48%'] as const
                const z = [2, 3, 1] as const

                return (
                  <motion.div
                    key={card.title}
                    className="absolute cursor-pointer"
                    style={{ left: left[idx], top: top[idx], zIndex: z[idx] }}
                    initial={{ opacity: 0, y: 18, rotate: rotations[idx], scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    whileHover={{ scale: 1.08, rotate: 0, zIndex: 20, transition: { duration: 0.3, delay: 0 } }}
                    viewport={{ amount: 0.6, once: true }}
                    transition={{ duration: 0.9, ease: 'easeInOut', delay: idx * 0.08 }}
                  >
                    <div className="w-[220px] rounded-[28px] bg-gradient-to-b from-black/60 to-black/30 backdrop-blur-xl p-4 shadow-glass-inset ring-1 ring-white/10 transition-shadow duration-300 hover:shadow-glass-inset-lift">
                      <div className="rounded-[20px] bg-black/40 p-3 ring-1 ring-white/5">
                        <img
                          src={card.photoSrc}
                          alt=""
                          className="h-[150px] w-full rounded-[18px] object-cover"
                        />
                      </div>
                      <div className="mt-3 px-1">
                        <div className="text-[15px] font-semibold tracking-[-0.01em] text-text">
                          {card.title}
                        </div>
                        <div className="mt-1 text-[13px] leading-relaxed tracking-[-0.01em] text-text-secondary">
                          {card.caption}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </Slide>

        {/* 5. MESSAGE */}
        <Slide id="message">
          <motion.div {...REVEAL} ref={messageRef}>
            <div className="px-1">
              <div className="font-display text-[42px] font-semibold leading-[1.06] tracking-[-0.02em] text-white text-glow-white">
                {CONTENT.message.headline}
              </div>
            </div>

            <GlassCard className="mt-6 px-5 py-5">
              <Typewriter text={CONTENT.message.text} isActive={messageArmed} />
            </GlassCard>
          </motion.div>
        </Slide>

        {/* 6. PRAYER */}
        <Slide id="prayer">
          <motion.div {...REVEAL}>
            <GlassCard className="px-6 py-7">
              <div className="font-display text-[34px] font-semibold leading-tight tracking-[-0.02em] text-white text-glow-white">
                {CONTENT.prayer.headline}
              </div>
              <div className="mt-4 whitespace-pre-wrap text-[15px] leading-relaxed tracking-[-0.01em] text-text-secondary">
                {CONTENT.prayer.caption}
              </div>
              <div className="mt-6">
                <PrimaryButton onClick={() => setAmenClicked(true)}>
                  {amenClicked ? 'Jesus Bless Us' : 'Amen'}
                </PrimaryButton>
              </div>
            </GlassCard>
          </motion.div>
        </Slide>

        {/* 7. BLESSING */}
        <Slide id="blessing">
          <motion.div {...REVEAL}>
            <GlassCard className="px-6 py-7">
              <div className="font-display text-[26px] font-semibold leading-tight tracking-[-0.02em] text-white text-glow-white">
                {CONTENT.blessing.headline}
              </div>
              <div className="mt-4 whitespace-pre-wrap text-[15px] leading-relaxed tracking-[-0.01em] text-text-secondary">
                {CONTENT.blessing.caption}
              </div>
            </GlassCard>
          </motion.div>
        </Slide>

        {/* 8. FINAL */}
        <Slide id="final">
          <div ref={finalRef} className="relative">
            <SoftConfetti active={finalInView} />

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ amount: 0.7, once: true }}
              transition={{ duration: 1.0, ease: 'easeInOut' }}
              className="text-center"
            >
              <div className="font-display text-[46px] font-semibold leading-[1.04] tracking-[-0.02em] text-white text-glow-white">
                {CONTENT.final.headlinePrefix}{' '}
                <span className="text-primary text-glow">{CONTENT.name}</span>
              </div>
              <div className="mx-auto mt-3 max-w-[28ch] text-[15px] leading-relaxed tracking-[-0.01em] text-white/70">
                {CONTENT.final.caption}
              </div>
            </motion.div>
          </div>
        </Slide>

        {/* 9. INVITATION */}
        <Slide id="invitation" className="pb-[calc(env(safe-area-inset-bottom)+48px)]">
          <motion.div {...REVEAL}>
            <GlassCard className="px-6 py-7">
              <div className="font-display text-[26px] font-semibold leading-tight tracking-[-0.02em] text-white text-glow-white">
                {CONTENT.invitation.headline}
              </div>

              <div className="mt-5 space-y-3">
                {CONTENT.invitation.details.map((detail) => (
                  <div key={detail.label} className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
                    <div className="text-[14px] text-text-secondary">{detail.label}</div>
                    <div className="text-[14px] font-medium tracking-[-0.01em] text-text">
                      {detail.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <PrimaryButton onClick={() => setInviteAccepted(true)}>
                  {inviteAccepted ? 'Perfect. I’ll be ready.' : CONTENT.invitation.button}
                </PrimaryButton>
                <div className="mt-3 text-center text-[12px] tracking-[-0.01em] text-text-secondary">
                  {inviteAccepted ? 'I can’t wait to see you.' : 'No pressure — just a simple yes.'}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </Slide>
      </div>

      {/* 1. INTRO OVERLAY */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: started ? 0 : 1 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
        className={
          'fixed inset-0 z-50 flex items-center justify-center px-6 ' +
          (started ? 'pointer-events-none' : '')
        }
      >
        <div className="absolute inset-0 bg-bg" />
        <div
          className="absolute inset-0 opacity-80"
          style={{
            background:
              'radial-gradient(900px 600px at 20% 30%, rgba(163,29,69,0.24), transparent 55%), radial-gradient(700px 500px at 90% 10%, rgba(255,255,255,0.05), transparent 60%), linear-gradient(180deg, rgba(5,5,7,1) 0%, rgba(10,10,15,1) 50%, rgba(5,5,7,1) 100%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{ backgroundImage: 'url(/noise.svg)', backgroundSize: '180px 180px' }}
        />

        <AnimatePresence>
          {showTimeTravel && (
            <TimeTravelIntro onComplete={handleTimeTravelComplete} />
          )}
        </AnimatePresence>

        <motion.div
          animate={{ opacity: showTimeTravel ? 0 : 1, scale: showTimeTravel ? 0.95 : 1 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className={`relative w-full max-w-[420px] ${showTimeTravel ? 'pointer-events-none' : ''}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut', delay: 0.2 }}
            className="text-center"
          >
            <div className="font-display text-[46px] font-semibold leading-[1.04] tracking-[-0.02em] text-white text-glow-white">
              {CONTENT.intro.headline}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.2, ease: 'easeInOut', delay: 2.2 }}
              className="mx-auto mt-3 max-w-[28ch] text-[15px] leading-relaxed tracking-[-0.01em] text-white/70"
            >
              {CONTENT.intro.caption}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeInOut', delay: 3.5 }}
            className="mt-9"
          >
            <motion.button
              type="button"
              onClick={onStart}
              whileTap={{ scale: 0.96 }}
              whileHover={{ scale: 1.02, backgroundColor: 'rgba(255, 255, 255, 0.08)' }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              className="inline-flex w-full items-center justify-center rounded-3xl bg-white/5 px-5 py-4 text-[15px] font-semibold tracking-[-0.01em] text-white ring-1 ring-white/10 backdrop-blur-xl shadow-[0_0_20px_rgba(255,255,255,0.05)] transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.15)]"
            >
              {CONTENT.intro.startButton}
            </motion.button>

            <div className="mt-4 text-center text-[12px] tracking-[-0.01em] text-white/30">
              Sound will fade in softly.
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
