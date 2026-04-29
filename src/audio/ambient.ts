type AmbientController = {
  start: () => Promise<void>
  fadeOutAndStop: (ms?: number) => Promise<void>
  setLevel: (level: number, ms?: number) => Promise<void>
  isStarted: () => boolean
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export function createAmbientController(): AmbientController {
  let audioContext: AudioContext | null = null
  let masterGain: GainNode | null = null
  let filter: BiquadFilterNode | null = null
  let oscillators: OscillatorNode[] = []
  let started = false

  const ensure = async () => {
    if (audioContext) return

    const AudioContextCtor =
      window.AudioContext ||
      (
        window as unknown as {
          webkitAudioContext: typeof AudioContext
        }
      ).webkitAudioContext

    audioContext = new AudioContextCtor()

    masterGain = audioContext.createGain()
    masterGain.gain.value = 0

    filter = audioContext.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 650
    filter.Q.value = 0.7

    filter.connect(masterGain)
    masterGain.connect(audioContext.destination)

    const makeOsc = (
      type: OscillatorType,
      frequency: number,
      detune: number,
      gain: number,
    ) => {
      if (!audioContext || !filter) return

      const osc = audioContext.createOscillator()
      osc.type = type
      osc.frequency.value = frequency
      osc.detune.value = detune

      const g = audioContext.createGain()
      g.gain.value = gain

      osc.connect(g)
      g.connect(filter)

      oscillators.push(osc)
    }

    // Very subtle “warm pad” — intentionally quiet.
    makeOsc('sine', 110, -8, 0.012)
    makeOsc('triangle', 220, 6, 0.008)
    makeOsc('sine', 330, 2, 0.006)

    // Gentle shimmer: slow LFO on filter cutoff.
    const lfo = audioContext.createOscillator()
    lfo.type = 'sine'
    lfo.frequency.value = 0.06

    const lfoGain = audioContext.createGain()
    lfoGain.gain.value = 80

    lfo.connect(lfoGain)
    lfoGain.connect(filter.frequency)

    oscillators.push(lfo)

    // Safety: some browsers start suspended even after a gesture.
    if (audioContext.state === 'suspended') {
      await audioContext.resume()
    }
  }

  const fadeTo = async (target: number, ms: number) => {
    if (!audioContext || !masterGain) return

    const duration = clamp(ms, 0, 30_000)
    const now = audioContext.currentTime
    const current = masterGain.gain.value

    masterGain.gain.cancelScheduledValues(now)
    masterGain.gain.setValueAtTime(current, now)
    masterGain.gain.linearRampToValueAtTime(target, now + duration / 1000)

    if (duration === 0) return

    await new Promise((resolve) => setTimeout(resolve, duration))
  }

  return {
    isStarted: () => started,
    start: async () => {
      if (started) return

      await ensure()
      if (!audioContext || !masterGain) return

      // Start oscillators only once.
      const now = audioContext.currentTime
      for (const osc of oscillators) {
        try {
          osc.start(now)
        } catch {
          // Ignore double-start.
        }
      }

      started = true
      await fadeTo(0.35, 1400)
    },
    setLevel: async (level: number, ms = 650) => {
      if (!audioContext || !masterGain) return
      await fadeTo(clamp(level, 0, 1), ms)
    },
    fadeOutAndStop: async (ms = 900) => {
      if (!audioContext || !masterGain) return
      await fadeTo(0, ms)

      for (const osc of oscillators) {
        try {
          osc.stop()
        } catch {
          // ignore
        }
      }

      oscillators = []

      try {
        await audioContext.close()
      } catch {
        // ignore
      }

      audioContext = null
      masterGain = null
      filter = null
      started = false
    },
  }
}
