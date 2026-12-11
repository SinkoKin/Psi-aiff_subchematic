import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Close, Plus } from './icons'
import { archiveItems, links } from '../data/site'
import { lockScroll } from '../lib/scroll'

const delay = (value: string): CSSProperties => ({ '--d': value }) as CSSProperties

type LightboxProps = {
  index: number
  onClose: () => void
  onNavigate: (delta: number) => void
}

function Lightbox({ index, onClose, onNavigate }: LightboxProps) {
  const item = archiveItems[index]
  const closeRef = useRef<HTMLButtonElement>(null)
  const dialogRef = useRef<HTMLDivElement>(null)
  const fullSrc = item.src.includes('-800.webp')
    ? item.src.replace('-800.webp', '-full.webp')
    : item.src

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus({ preventScroll: true })
    lockScroll(true)

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNavigate(1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onNavigate(-1)
      } else if (event.key === 'Tab') {
        const nodes = dialogRef.current?.querySelectorAll<HTMLElement>('button[type="button"]')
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
    }

    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      lockScroll(false)
      previous?.focus({ preventScroll: true })
    }
  }, [onClose, onNavigate])

  return (
    <div
      className="lightbox"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-caption"
      onClick={onClose}
    >
      <div
        className="lightbox__stage"
        onClick={(event) => {
          event.stopPropagation()
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <img
          className="lightbox__image"
          src={fullSrc}
          alt={item.alt}
          width={item.width}
          height={item.height}
          decoding="async"
        />
      </div>

      <aside className="lightbox__panel" onClick={(event) => event.stopPropagation()}>
        <div className="lightbox__top">
          <span className="mono">
            {item.kind} / {String(index + 1).padStart(2, '0')}
          </span>
          <button
            ref={closeRef}
            type="button"
            className="lightbox__close"
            onClick={onClose}
            aria-label="Close lightbox"
          >
            <Close className="lightbox__icon" />
          </button>
        </div>

        <div className="lightbox__body">
          <span className="mono lightbox__label">{item.label}</span>
          <h3 className="lightbox__caption" id="lightbox-caption">
            {item.caption}
          </h3>
          <p className="mono lightbox__credit">{item.credit}</p>
        </div>

        <div className="lightbox__nav">
          <button
            type="button"
            className="lightbox__nav-btn"
            onClick={() => onNavigate(-1)}
            aria-label="Previous archive item"
          >
            <ChevronLeft className="lightbox__icon" />
            <span className="mono">PREV</span>
          </button>
          <span className="mono lightbox__count">
            {String(index + 1).padStart(2, '0')} / {String(archiveItems.length).padStart(2, '0')}
          </span>
          <button
            type="button"
            className="lightbox__nav-btn"
            onClick={() => onNavigate(1)}
            aria-label="Next archive item"
          >
            <span className="mono">NEXT</span>
            <ChevronRight className="lightbox__icon" />
          </button>
        </div>
      </aside>
    </div>
  )
}

export default function Archive() {
  const [active, setActive] = useState<number | null>(null)

  const close = useCallback(() => setActive(null), [])
  const navigate = useCallback((delta: number) => {
    setActive((current) => {
      if (current === null) return null
      return (current + delta + archiveItems.length) % archiveItems.length
    })
  }, [])

  return (
    <section className="section archive" id="archive" aria-labelledby="archive-title">
      <div className="page">
        <header className="section-head">
          <div>
            <p className="section-head__eyebrow mono">
              <span>05 / ARCHIVE</span>
            </p>
            <h2 className="section-head__title" id="archive-title">
              DOCUMENTS
              <br />
              FROM THE <span className="acid">UNDERGROUND</span>
            </h2>
          </div>
          <div className="section-head__meta mono">
            <strong>05 PHOTOGRAPHS / 03 PLATES</strong>
            <span>STRATUM 05 / −0910 M</span>
          </div>
        </header>

        <div className="archive__grid">
          {archiveItems.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`archive__item ${item.kind === 'PLATE' ? 'is-plate' : ''}`}
              onClick={() => setActive(index)}
              aria-label={`View ${item.label} — ${item.caption}`}
              data-reveal="mask"
              style={delay(`${(index % 3) * 0.08}s`)}
            >
              <span className="archive__media">
                <img
                  src={item.src}
                  srcSet={item.kind === 'PHOTOGRAPH' ? item.srcSet : undefined}
                  sizes="(max-width: 700px) 92vw, (max-width: 1000px) 46vw, 32vw"
                  width={item.width}
                  height={item.height}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="archive__scan" aria-hidden="true" />
              </span>

              <span className="archive__meta">
                <span className="mono archive__label">{item.label}</span>
                <span className="archive__open" aria-hidden="true">
                  <Plus className="archive__open-icon" />
                </span>
              </span>
              <span className="archive__caption mono">{item.caption}</span>
            </button>
          ))}
        </div>

        <div className="archive__foot">
          <p className="mono">
            PHOTOGRAPHS FROM THE PSI.AIFF ARCHIVE. PLATES ARE ORIGINAL SITE ARTEFACTS BUILT FROM
            PUBLIC EVENT DATA — NOT OFFICIAL POSTERS.
          </p>
          <a
            className="archive__link mono"
            href={links.instagramArtist}
            target="_blank"
            rel="noreferrer"
          >
            MORE ON INSTAGRAM <ArrowUpRight className="inline-icon" />
          </a>
        </div>
      </div>

      {active !== null ? (
        <Lightbox index={active} onClose={close} onNavigate={navigate} />
      ) : null}
    </section>
  )
}
