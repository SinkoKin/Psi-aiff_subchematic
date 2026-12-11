import { useCallback, useEffect, useRef, useState } from 'react'
import { PsiMark } from './icons'

type Props = {
  onReveal: () => void
}

const STATUS = [
  'CALIBRATING FREQUENCY',
  'MAPPING SUBTERRANEAN LAYERS',
  'RESOLVING SIGNAL',
  'SURVEY READY',
]

export default function Loader({ onReveal }: Props) {
  const [progress, setProgress] = useState(0)
  const [exiting, setExiting] = useState(false)
  const [hidden, setHidden] = useState(false)
  const started = useRef(false)
  const exitTimer = useRef(0)
  const revealRef = useRef(onReveal)

  useEffect(() => {
    revealRef.current = onReveal
  }, [onReveal])

  const beginExit = useCallback(() => {
    if (started.current) return
    started.current = true
    setProgress(100)
    setExiting(true)
    revealRef.current()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    exitTimer.current = window.setTimeout(() => setHidden(true), reduced ? 260 : 1250)
  }, [])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let value = 0
    const interval = window.setInterval(
      () => {
        value = Math.min(100, value + (reduced ? 25 : 2.5 + Math.random() * 6))
        setProgress(Math.round(value))
        if (value >= 100) {
          window.clearInterval(interval)
          window.setTimeout(beginExit, reduced ? 80 : 280)
        }
      },
      reduced ? 70 : 95,
    )

    return () => {
      window.clearInterval(interval)
    }
  }, [beginExit])

  useEffect(() => {
    return () => window.clearTimeout(exitTimer.current)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') beginExit()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [beginExit])

  if (hidden) return null

  const status = STATUS[Math.min(STATUS.length - 1, Math.floor(progress / 26))]

  return (
    <div className={`loader ${exiting ? 'loader--exit' : ''}`} aria-hidden={exiting}>
      <div className="loader__bands" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => (
          <span key={index} className="loader__band" />
        ))}
      </div>

      <div className="loader__content">
        <div className="loader__top">
          <div className="loader__brand">
            <PsiMark className="loader__mark" />
            <span className="mono">PSI.AIFF / UNDERGROUND FREQUENCY SURVEY</span>
          </div>
          <button type="button" className="loader__skip mono" onClick={beginExit}>
            SKIP CALIBRATION
          </button>
        </div>

        <div className="loader__center">
          <p className="loader__status mono" aria-live="polite">
            <span className="loader__dot" /> {status}
          </p>
          <p className="loader__pct display">
            {String(progress).padStart(3, '0')}
            <span>%</span>
          </p>
          <p className="loader__note mono">
            HEADPHONES OPTIONAL — NO AUDIO STARTS WITHOUT PERMISSION
          </p>
        </div>

        <div className="loader__foot">
          <span className="mono">SURVEY DEPTH / 0000—1200 M</span>
          <span className="mono">31.6295° N / 7.9811° W</span>
          <span className="mono">MARRAKECH, MA</span>
        </div>
      </div>

      <div className="loader__rail" aria-hidden="true">
        <span style={{ transform: `scaleY(${progress / 100})` }} />
      </div>
    </div>
  )
}
