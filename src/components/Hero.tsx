import { lazy, Suspense, useEffect, useRef, type CSSProperties } from 'react'
import { ArrowDown, ArrowUpRight, PsiMark } from './icons'
import { links, tracks } from '../data/site'
import { gsap, scrollToId } from '../lib/scroll'

const HeroScene = lazy(() => import('./HeroScene'))

type Props = {
  booted: boolean
  reduced: boolean
}

const delay = (value: string): CSSProperties => ({ '--d': value }) as CSSProperties

export default function Hero({ booted, reduced }: Props) {
  const sectionRef = useRef<HTMLElement>(null)
  const latest = tracks[0]

  useEffect(() => {
    if (reduced) return
    const section = sectionRef.current
    if (!section) return

    const onMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      section.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`)
      section.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`)
    }

    section.addEventListener('pointermove', onMove, { passive: true })
    return () => section.removeEventListener('pointermove', onMove)
  }, [reduced])

  useEffect(() => {
    if (!booted || reduced) return
    const section = sectionRef.current
    if (!section) return

    const context = gsap.context(() => {
      gsap.to('.hero__inner', {
        yPercent: -7,
        opacity: 0.12,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      })
      gsap.to('.hero__foot', {
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: '55% top',
          end: 'bottom top',
          scrub: true,
        },
      })
      gsap.fromTo(
        '.hero__ghost',
        { xPercent: 2, yPercent: 0, opacity: 0.55 },
        {
          xPercent: -6,
          yPercent: -14,
          opacity: 0.14,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      )
      gsap.fromTo(
        '.hero__canvas',
        { scale: 1, opacity: 1 },
        {
          scale: 1.1,
          opacity: 0.34,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      )
    }, section)

    return () => context.revert()
  }, [booted, reduced])

  return (
    <section className="hero" id="hero" ref={sectionRef} aria-labelledby="hero-title">
      <Suspense fallback={null}>
        <HeroScene active={booted} reduced={reduced} />
      </Suspense>
      <div className="hero__scrim" aria-hidden="true" />
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__spotlight" aria-hidden="true" />
      <span className="hero__ghost display" aria-hidden="true">
        UNDERGROUND
      </span>

      <div className="hero__inner page">
        <div className="hero__topline" data-boot style={delay('0.05s')}>
          <span className="mono">UNDERGROUND FREQUENCY SURVEY / 001</span>
          <span className="mono hero__topline-right">MARRAKECH — 31.6295° N / 7.9811° W</span>
        </div>

        <div className="hero__main">
          <div className="hero__wordmark" data-boot style={delay('0.15s')}>
            <PsiMark className="hero__psi" />
            <span className="wordmark wordmark--hero" data-text="PSI.AIFF">
              PSI.AIFF
            </span>
            <span className="mono hero__role">DJ / SELECTOR / CO-FOUNDER</span>
          </div>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__line">
              <span style={delay('0.22s')}>BEYOND THE</span>
            </span>
            <span className="hero__line">
              <span style={delay('0.32s')}>
                FREQUENCY<span className="acid">.</span>
              </span>
            </span>
          </h1>

          <div className="hero__lower">
            <div className="hero__pitch" data-boot style={delay('0.52s')}>
              <p className="hero__lede">
                Electronic music. Independent expression.
                <br />
                A world beneath the surface.
              </p>
              <div className="hero__ctas">
                <a
                  className="btn btn--solid"
                  href="#artist"
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToId('artist')
                  }}
                >
                  <span>ENTER THE UNDERGROUND</span>
                  <ArrowDown className="btn__arrow" />
                </a>
                <a
                  className="btn"
                  href="#music"
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToId('music')
                  }}
                >
                  <span>EXPLORE THE SOUND</span>
                  <ArrowUpRight className="btn__arrow" />
                </a>
              </div>
            </div>

            <aside className="hero__latest" data-boot style={delay('0.64s')}>
              <span className="mono hero__latest-label">
                <span className="hero__pulse" aria-hidden="true" />
                CURRENT TRANSMISSION
              </span>
              <a
                className="hero__latest-title"
                href={latest.url}
                target="_blank"
                rel="noreferrer"
              >
                {latest.displayTitle}
                <ArrowUpRight className="inline-icon" />
              </a>
              <span className="mono hero__latest-meta">
                {latest.duration} / {latest.date} / {latest.genre}
              </span>
              <a
                className="hero__latest-link mono"
                href="#music"
                onClick={(event) => {
                  event.preventDefault()
                  scrollToId('music')
                }}
              >
                ALL TRANSMISSIONS
              </a>
            </aside>
          </div>
        </div>
      </div>

      <div className="hero__foot page">
        <a
          className="hero__scroll"
          href="#artist"
          onClick={(event) => {
            event.preventDefault()
            scrollToId('artist')
          }}
        >
          <span className="hero__scroll-line" aria-hidden="true">
            <i />
          </span>
          <span className="mono">SCROLL TO DESCEND</span>
        </a>
        <span className="mono hero__coords">SURFACE / −0000 M</span>
        <div className="hero__socials">
          <a className="mono" href={links.instagramArtist} target="_blank" rel="noreferrer">
            IG <ArrowUpRight className="inline-icon" />
          </a>
          <a className="mono" href={links.soundcloud} target="_blank" rel="noreferrer">
            SC <ArrowUpRight className="inline-icon" />
          </a>
          <a className="mono" href={links.threads} target="_blank" rel="noreferrer">
            THREADS <ArrowUpRight className="inline-icon" />
          </a>
        </div>
      </div>
    </section>
  )
}
