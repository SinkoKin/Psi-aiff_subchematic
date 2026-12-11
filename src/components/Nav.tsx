import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, Close, PsiMark } from './icons'
import { links, navItems } from '../data/site'
import { scrollToId } from '../lib/scroll'

type Props = {
  active: string
  ambientOn: boolean
  onToggleAmbient: () => void
  menuOpen: boolean
  onMenuChange: (open: boolean) => void
}

export default function Nav({ active, ambientOn, onToggleAmbient, menuOpen, onMenuChange }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 24)
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`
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

  useEffect(() => {
    if (!menuOpen) return

    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus({ preventScroll: true })

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onMenuChange(false)
        return
      }
      if (event.key !== 'Tab') return

      const nodes = menuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      )
      if (!nodes || nodes.length === 0) return
      const first = nodes[0]
      const last = nodes[nodes.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      previous?.focus({ preventScroll: true })
    }
  }, [menuOpen, onMenuChange])

  const go = (id: string) => {
    if (menuOpen) {
      onMenuChange(false)
      window.setTimeout(() => scrollToId(id), 260)
    } else {
      scrollToId(id)
    }
  }

  return (
    <>
      <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nav__inner">
          <a
            className="nav__brand"
            href="#hero"
            aria-label="PSI.AIFF — back to the surface"
            onClick={(event) => {
              event.preventDefault()
              go('hero')
            }}
          >
            <PsiMark className="nav__mark" />
            <span className="nav__brand-text">
              <span className="wordmark wordmark--nav" data-text="PSI.AIFF">
                PSI.AIFF
              </span>
              <span className="mono nav__sub">SUBSCHEMATIC / MA</span>
            </span>
          </a>

          <nav className="nav__links" aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  go(item.id)
                }}
              >
                <sup>{item.index}</sup>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="nav__actions">
            <button
              type="button"
              className={`audio-toggle ${ambientOn ? 'is-on' : ''}`}
              aria-pressed={ambientOn}
              aria-label={ambientOn ? 'Turn ambient drone off' : 'Turn ambient drone on'}
              onClick={onToggleAmbient}
            >
              <span className="audio-toggle__bars" aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="audio-toggle__label mono">{ambientOn ? 'AMBIENT ON' : 'AMBIENT OFF'}</span>
            </button>

            <button
              ref={triggerRef}
              type="button"
              className="nav__menu-btn"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => onMenuChange(true)}
            >
              <span className="mono">MENU</span>
              <span className="nav__burger" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
        <span className="nav__progress" aria-hidden="true">
          <i ref={progressRef} />
        </span>
      </header>

      <div
        id="site-menu"
        ref={menuRef}
        className={`menu ${menuOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!menuOpen}
      >
        <div className="menu__top">
          <span className="mono">INDEX / PSI.AIFF</span>
          <button ref={closeRef} type="button" className="menu__close" onClick={() => onMenuChange(false)}>
            <span className="mono">CLOSE</span>
            <Close className="menu__close-icon" />
          </button>
        </div>

        <nav className="menu__links" aria-label="Mobile">
          {navItems.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              style={{ '--i': index } as CSSProperties}
              onClick={(event) => {
                event.preventDefault()
                go(item.id)
              }}
            >
              <span className="mono menu__index">{item.index}</span>
              <span className="menu__label">{item.label}</span>
              <span className="mono menu__depth">{item.depth} M</span>
            </a>
          ))}
        </nav>

        <div className="menu__foot">
          <div className="menu__meta">
            <p className="mono">MARRAKECH, MOROCCO / 31.6295° N</p>
            <p className="mono">CO-FOUNDER — SUBSCHEMATIC COLLECTIVE</p>
          </div>
          <div className="menu__socials">
            <a className="mono" href={links.instagramArtist} target="_blank" rel="noreferrer">
              INSTAGRAM <ArrowUpRight className="inline-icon" />
            </a>
            <a className="mono" href={links.soundcloud} target="_blank" rel="noreferrer">
              SOUNDCLOUD <ArrowUpRight className="inline-icon" />
            </a>
            <a className="mono" href={links.threads} target="_blank" rel="noreferrer">
              THREADS <ArrowUpRight className="inline-icon" />
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
