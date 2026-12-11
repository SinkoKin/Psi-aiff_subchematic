import { useEffect, useRef, type CSSProperties } from 'react'
import { navItems } from '../data/site'

type Props = {
  active: string
}

export default function Spine({ active }: Props) {
  const ref = useRef<HTMLElement>(null)
  const depthRef = useRef<HTMLSpanElement>(null)
  const current = navItems.find((item) => item.id === active)
  const label = current?.label ?? 'SURFACE'
  const index = current?.index ?? '00'

  useEffect(() => {
    let frame = 0
    let last = -1

    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      ref.current?.style.setProperty('--p', progress.toFixed(4))

      const depth = Math.round((progress * 1200) / 10) * 10
      if (depth !== last) {
        last = depth
        if (depthRef.current) depthRef.current.textContent = `−${String(depth).padStart(4, '0')}`
      }
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <aside className="spine" ref={ref} aria-hidden="true">
      <div className="spine__top">
        <span className="spine__label mono">DEPTH</span>
        <span className="spine__section mono">
          {index} / {label}
        </span>
      </div>

      <div className="spine__track">
        <span className="spine__fill" />
        <span className="spine__head" />
        <span className="spine__ticks" />
      </div>

      <div className="spine__wave">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} style={{ '--i': i } as CSSProperties} />
        ))}
      </div>

      <div className="spine__bottom">
        <span className="spine__depth mono" ref={depthRef}>
          −0000
        </span>
        <span className="spine__unit mono">M</span>
      </div>
    </aside>
  )
}
