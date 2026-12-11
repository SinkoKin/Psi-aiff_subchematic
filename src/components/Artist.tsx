import { useRef, type CSSProperties } from 'react'
import { useParallax } from '../hooks/useParallax'

const delay = (value: string): CSSProperties => ({ '--d': value }) as CSSProperties

export default function Artist() {
  const portraitRef = useRef<HTMLImageElement>(null)
  useParallax(portraitRef, 0.055)

  return (
    <section className="section artist" id="artist" aria-labelledby="artist-title">
      <div className="page">
        <header className="section-head">
          <div>
            <p className="section-head__eyebrow mono">
              <span>01 / THE ARTIST</span>
            </p>
            <h2 className="section-head__title" id="artist-title">
              THE PERSON
              <br />
              BEHIND THE <span className="acid">SIGNAL</span>
            </h2>
          </div>
          <div className="section-head__meta mono">
            <strong>STRATUM 01</strong>
            <span>−0140 M</span>
          </div>
        </header>

        <div className="artist__grid">
          <figure className="artist__primary" data-reveal="static" style={delay('0.05s')}>
            <div className="artist__frame">
              <img
                ref={portraitRef}
                className="artist__image"
                src="/media/red-room-800.webp"
                srcSet="/media/red-room-480.webp 480w, /media/red-room-800.webp 800w, /media/red-room-full.webp 1111w"
                sizes="(max-width: 900px) 90vw, 34vw"
                width={1111}
                height={1416}
                alt="Mehdi Kassori in a black outfit against a deep red studio backdrop."
                loading="lazy"
                decoding="async"
              />
              <span className="artist__frame-label mono">PORTRAIT / RED ROOM</span>
              <span className="artist__frame-corner" aria-hidden="true" />
            </div>
            <figcaption className="mono artist__caption">
              <span>PSI.AIFF</span>
              <span>ARCHIVE / 2026</span>
            </figcaption>
          </figure>

          <div className="artist__copy">
            <p className="mono artist__kicker" data-reveal style={delay('0.1s')}>
              MEHDI KASSORI / PSI.AIFF
            </p>
            <h3 className="artist__heading" data-reveal style={delay('0.16s')}>
              SOUND AS A
              <br />
              LISTENING <span className="acid">EXPERIMENT</span>
            </h3>

            <div className="artist__text" data-reveal style={delay('0.22s')}>
              <p>
                Mehdi Kassori is a Marrakech-based DJ and selector, and a co-founder of
                SUBSCHEMATIC COLLECTIVE.
              </p>
              <p>
                He came to the decks after years behind a drum kit, playing heavy metal. The
                instinct carried over: rhythm first, space second, patience always. His influences
                run from 80s and 90s house to thrash metal, grunge and hip-hop.
              </p>
              <p>
                Sets move from deep dub, microhouse, ro-minimal and 90s minimal into early tech
                house and techno — often across four or five hours. In his own words:{' '}
                <em>“No ego, no expectations. Just music, love, and the groove.”</em>
              </p>
            </div>

            <dl className="artist__ledger" data-reveal style={delay('0.28s')}>
              <div>
                <dt className="mono">BASED</dt>
                <dd>Marrakech, MA</dd>
              </div>
              <div>
                <dt className="mono">ROLE</dt>
                <dd>DJ / selector / co-founder</dd>
              </div>
              <div>
                <dt className="mono">FOUNDATION</dt>
                <dd>Heavy metal drumming</dd>
              </div>
              <div>
                <dt className="mono">RANGE</dt>
                <dd>Deep dub → techno</dd>
              </div>
              <div>
                <dt className="mono">FORMAT</dt>
                <dd>Four to five hour sets</dd>
              </div>
              <div>
                <dt className="mono">STATUS</dt>
                <dd className="acid">Active / underground</dd>
              </div>
            </dl>

            <p className="artist__source mono" data-reveal style={delay('0.34s')}>
              BIOGRAPHY SOURCED FROM THE ARTIST’S PUBLIC STATEMENTS. NO EMBELLISHMENT.
            </p>
          </div>

          <span className="artist__stratum mono" aria-hidden="true">
            STRATUM 01 / −0140 M
          </span>
        </div>

        <div className="artist__lower">
          <figure className="artist__secondary" data-reveal="mask">
            <img
              src="/media/studio-blue-800.webp"
              srcSet="/media/studio-blue-480.webp 480w, /media/studio-blue-800.webp 800w, /media/studio-blue-1200.webp 1200w"
              sizes="(max-width: 900px) 90vw, 32vw"
              width={1254}
              height={1254}
              alt="Studio portrait of PSI.AIFF wearing sunglasses, blue motion trails behind him."
              loading="lazy"
              decoding="async"
            />
            <figcaption className="mono">STUDIO STUDY / FOUR EXPOSURES / ONE BODY</figcaption>
          </figure>

          <blockquote className="artist__quote" data-reveal>
            <span className="artist__quote-mark display" aria-hidden="true">
              “
            </span>
            <p>
              Maybe I arrived late, but I’m exactly where I want to be at the moment.
            </p>
            <cite className="mono">PSI.AIFF / 02.11.2026</cite>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
