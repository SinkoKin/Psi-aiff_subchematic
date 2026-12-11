let context: AudioContext | null = null
let master: GainNode | null = null
let running = false
let suspendTimer = 0

function build(ctx: AudioContext): GainNode {
  const output = ctx.createGain()
  output.gain.value = 0.0001
  output.connect(ctx.destination)

  const lowpass = ctx.createBiquadFilter()
  lowpass.type = 'lowpass'
  lowpass.frequency.value = 240
  lowpass.Q.value = 0.8

  const oscA = ctx.createOscillator()
  oscA.type = 'sine'
  oscA.frequency.value = 55

  const oscB = ctx.createOscillator()
  oscB.type = 'sine'
  oscB.frequency.value = 55.7

  const oscC = ctx.createOscillator()
  oscC.type = 'triangle'
  oscC.frequency.value = 110
  const gainC = ctx.createGain()
  gainC.gain.value = 0.05

  const lfo = ctx.createOscillator()
  lfo.type = 'sine'
  lfo.frequency.value = 0.045
  const lfoGain = ctx.createGain()
  lfoGain.gain.value = 130
  lfo.connect(lfoGain)
  lfoGain.connect(lowpass.frequency)

  const noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate)
  const noiseData = noiseBuffer.getChannelData(0)
  for (let i = 0; i < noiseData.length; i += 1) {
    noiseData[i] = (Math.random() * 2 - 1) * 0.32
  }

  const noise = ctx.createBufferSource()
  noise.buffer = noiseBuffer
  noise.loop = true
  const noiseFilter = ctx.createBiquadFilter()
  noiseFilter.type = 'bandpass'
  noiseFilter.frequency.value = 480
  noiseFilter.Q.value = 0.55
  const noiseGain = ctx.createGain()
  noiseGain.gain.value = 0.12

  oscA.connect(lowpass)
  oscB.connect(lowpass)
  oscC.connect(gainC)
  gainC.connect(lowpass)
  lowpass.connect(output)

  noise.connect(noiseFilter)
  noiseFilter.connect(noiseGain)
  noiseGain.connect(output)

  oscA.start()
  oscB.start()
  oscC.start()
  lfo.start()
  noise.start()

  return output
}

export const ambient = {
  async start(): Promise<boolean> {
    try {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return false

      if (!context) context = new Ctor()
      if (!master) master = build(context)

      window.clearTimeout(suspendTimer)
      await context.resume()

      const now = context.currentTime
      master.gain.cancelScheduledValues(now)
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now)
      master.gain.exponentialRampToValueAtTime(0.07, now + 3.2)
      running = true
      return true
    } catch {
      running = false
      return false
    }
  },

  stop(): void {
    if (!context || !master) {
      running = false
      return
    }
    const now = context.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now)
    master.gain.exponentialRampToValueAtTime(0.0001, now + 0.7)
    running = false

    const ctx = context
    window.clearTimeout(suspendTimer)
    suspendTimer = window.setTimeout(() => {
      if (!running) void ctx.suspend().catch(() => undefined)
    }, 900)
  },

  isRunning(): boolean {
    return running
  },
}
