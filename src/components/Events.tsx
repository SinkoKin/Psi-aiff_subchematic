import { useEffect, useRef, type CSSProperties } from 'react'
import { ArrowUpRight } from './icons'
import { events, links } from '../data/site'
import { gsap } from '../lib/scroll'

type Props = {
  reduced: boolean
}

export default function Events({ reduced }: Props) {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reduced) return
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!section || !viewport || !track) return

    const media = gsap.matchMedia()

    media.add('(min-width: 980px)', () => {
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth)

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(distance(), 1) + window.innerHeight * 0.35}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progressRef.current?.style.setProperty('--p', self.progress.toFixed(4))
          },
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
      }
    })

    return () => media.revert()
  }, [reduced])

  return (
    <section
      className={`events${reduced ? ' is-static' : ''}`}
      id="events"
      ref={sectionRef}
      aria-labelledby="events-title"
    >
      <div className="events__pin">
        <header className="events__head page">
          <div>
            <p className="section-head__eyebrow mono">
              <span>04 / EVENTS</span>
            </p>
            <h2 className="events__title" id="events-title">
              NO RULES.
              <br />
              JUST <span className="acid">FREQUENCIES.</span>
            </h2>
          </div>
          <div className="events__head-meta mono">
            <span>PAST / VERIFIED</span>
            <span>03 ENTRIES</span>
            <span>STRATUM 04 / −0790 M</span>
          </div>
        </header>

        <div className="events__viewport" ref={viewportRef}>
          <div className="events__track" ref={trackRef}>
            <div className="events__intro">
              <span className="mono">FIELD RECORD / 2026</span>
              <p className="events__intro-title display">
                THE
                <br />
                ARCHIVE
              </p>
              <p className="events__intro-copy">
                Every entry is a publicly confirmed appearance. No invented lineups, no future
                dates without a source. Drag or scroll sideways.
              </p>
              <span className="mono events__hint">
                DRAG / SCROLL <span aria-hidden="true">→</span>
              </span>
            </div>

            {events.map((event, index) => (
              <article
                className="event-card"
                key={event.id}
                style={{ '--i': index } as CSSProperties}
              >
                <figure className="event-card__poster">
                  <img
                    src={event.poster}
                    alt={`Archive plate for ${event.title}, ${event.venue}, ${event.dateLong}.`}
                    width={1200}
                    height={1600}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption className="mono">SITE ARCHIVE PLATE / NOT AN OFFICIAL POSTER</figcaption>
                </figure>

                <div className="event-card__body">
                  <div className="event-card__meta mono">
                    <span>{event.date}</span>
                    <span>{event.status}</span>
                  </div>
                  <h3 className="event-card__title display">{event.title}</h3>
                  <p className="mono event-card__venue">
                    {event.venue} / {event.city}
                  </p>
                  <p className="mono event-card__time">
                    {event.time} / {event.role}
                  </p>
                  <p className="event-card__desc">{event.description}</p>
                  <a
                    className="event-card__source mono"
                    href={event.source}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {event.sourceLabel} <ArrowUpRight className="inline-icon" />
                  </a>
                  <span className="event-card__number display" aria-hidden="true">
                    {event.date.slice(0, 5)}
                  </span>
                </div>
              </article>
            ))}

            <div className="events__next">
              <span className="mono">NEXT / UNCONFIRMED</span>
              <p className="events__next-title display">
                NO UPCOMING
                <br />
                DATE IS PUBLIC.
              </p>
              <p>
                New dates are announced on Instagram first. This archive only moves when an
                appearance is confirmed.
              </p>
              <a
                className="btn btn--solid"
                href={links.instagramArtist}
                target="_blank"
                rel="noreferrer"
              >
                <span>WATCH INSTAGRAM</span>
                <ArrowUpRight className="btn__arrow" />
              </a>
            </div>
          </div>
        </div>

        <div className="events__foot page">
          <span className="mono">HORIZONTAL FIELD ARCHIVE / 03 CONFIRMED APPEARANCES</span>
          <div
            className="events__progress"
            ref={progressRef}
            style={{ '--p': reduced ? 1 : 0 } as CSSProperties}
            aria-hidden="true"
          >
            <span />
          </div>
          <span className="mono events__foot-hint">SCROLL →</span>
        </div>
      </div>
    </section>
  )
}
