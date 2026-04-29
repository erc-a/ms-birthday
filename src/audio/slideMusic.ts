type SlideMusicController = {
  play: (src: string | null, options?: { fadeMs?: number; volume?: number }) => Promise<void>
  stop: (options?: { fadeMs?: number }) => Promise<void>
  currentSrc: () => string | null
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

function normalizeSrc(src: string | null): string | null {
  const trimmed = (src ?? '').trim()
  return trimmed.length > 0 ? trimmed : null
}

export function createSlideMusicController(): SlideMusicController {
  const audioEl = new Audio()
  audioEl.preload = 'auto'
  audioEl.loop = true
  audioEl.volume = 0
  audioEl.crossOrigin = 'anonymous'

  let current: string | null = null
  let fadeToken = 0

  const fadeTo = async (targetVolume: number, fadeMs: number) => {
    const token = ++fadeToken

    const duration = clamp(fadeMs, 0, 30_000)
    const from = clamp(audioEl.volume, 0, 1)
    const to = clamp(targetVolume, 0, 1)

    if (duration === 0) {
      audioEl.volume = to
      return
    }

    const steps = Math.max(1, Math.round(duration / 16))
    for (let i = 1; i <= steps; i++) {
      if (token !== fadeToken) return
      const t = i / steps
      audioEl.volume = from + (to - from) * t
      await sleep(16)
    }
  }

  const safePlay = async () => {
    try {
      await audioEl.play()
    } catch {
      // Autoplay restrictions or other play errors.
      // The experience still works without music.
    }
  }

  return {
    currentSrc: () => current,
    play: async (src, options) => {
      const next = normalizeSrc(src)
      const targetVolume = clamp(options?.volume ?? 0.6, 0, 1)
      const fadeMs = clamp(options?.fadeMs ?? 650, 0, 30_000)

      if (!next) {
        await fadeTo(0, Math.min(450, fadeMs))
        audioEl.pause()
        audioEl.removeAttribute('src')
        audioEl.load()
        current = null
        return
      }

      if (current === next) {
        await safePlay()
        await fadeTo(targetVolume, fadeMs)
        return
      }

      // Fade out current track before swapping sources.
      if (current) {
        await fadeTo(0, Math.min(350, fadeMs))
        audioEl.pause()
      }

      current = next
      audioEl.src = next
      audioEl.load()

      await safePlay()
      await fadeTo(targetVolume, fadeMs)
    },
    stop: async (options) => {
      const fadeMs = clamp(options?.fadeMs ?? 450, 0, 30_000)
      await fadeTo(0, fadeMs)
      audioEl.pause()
      audioEl.removeAttribute('src')
      audioEl.load()
      current = null
    },
  }
}
