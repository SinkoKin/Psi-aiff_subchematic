import { type CSSProperties } from 'react'
import { ArrowUpRight } from './icons'
import { links } from '../data/site'

const MARQUEE =
  'CURATED EXPERIENCES ✳ BUILT FOR THE UNDERGROUND ✳ DRIVEN BY COMMUNITY ✳ MARRAKECH, MA ✳ '

export default function Collective() {
  return (
    <section className="collective" id="collective" aria-labelledby="collective-title">
      <div className="collective__stripe" aria-hidden="true" />

      <div className="page">
        <header className="collective__head">
          <p className="mono">
            <span className="collective__square" aria-hidden="true" />
            03 / THE COLLECTIVE
          </p>
          <div className="collective__marks mono">
            <span>MARRAKECH, MA</span>
            <span>PUBLIC LAUNCH / 04.08.2026</span>
          </div>
        </header>

        <div className="collective__title-wrap">
          <h2
            className="collective__title"
            id="collective-title"
            data-text="SUBSCHEMATIC"
          >
            SUBSCHEMATIC
          </h2>
          <p className="collective__subtitle mono">
            COLLECTIVE / CURATED EXPERIENCES / BUILT FOR THE UNDERGROUND
          </p>
        </div>

        <div className="collective__grid">
          <blockquote className="collective__quote" data-reveal>
            <span className="collective__quote-mark display" aria-hidden="true">
              “
            </span>
            <p>
              A space where music, art, ideas and people come together. Built for the underground.
              Driven by community. Created to connect.
            </p>
            <cite className="mono">LAUNCH STATEMENT / 04.08.2026</cite>
          </blockquote>

          <div className="collective__copy" data-reveal style={{ '--d': '0.1s' } as CSSProperties}>
            <p>
              SUBSCHEMATIC COLLECTIVE is an underground collective curating experiences in
              Marrakech. PSI.AIFF is a co-founder.
            </p>
            <p>
              Its first official collaboration brought VELASCO to L’Envers on 29 October 2026,
              with the collective on warm-up duties. The night is recorded in the archive below.
            </p>

            <div className="collective__ctas">
              <a className="btn btn--ink" href={links.whatsapp} target="_blank" rel="noreferrer">
                <span>JOIN THE COMMUNITY</span>
                <ArrowUpRight className="btn__arrow" />
              </a>
              <a
                className="collective__follow mono"
                href={links.instagramCollective}
                target="_blank"
                rel="noreferrer"
              >
                @SUBSCHEMATIC.COLLECTIVE <ArrowUpRight className="inline-icon" />
              </a>
            </div>

            <p className="collective__note mono">
              THE COMMUNITY LINK IS PUBLISHED BY THE COLLECTIVE. NO FURTHER MEMBER ROSTER IS
              PUBLICLY STATED.
            </p>
          </div>
        </div>

        <dl className="collective__ledger">
          <div>
            <dt className="mono">PUBLIC LAUNCH</dt>
            <dd>04.08.2026</dd>
          </div>
          <div>
            <dt className="mono">BASE</dt>
            <dd>Marrakech, MA</dd>
          </div>
          <div>
            <dt className="mono">FIRST OFFICIAL COLLAB</dt>
            <dd>VELASCO / 29.10.26</dd>
          </div>
          <div>
            <dt className="mono">STATUS</dt>
            <dd className="collective__active">ACTIVE</dd>
          </div>
        </dl>
      </div>

      <div className="collective__marquee" aria-hidden="true">
        <div className="collective__marquee-track">
          <span>{MARQUEE.repeat(3)}</span>
          <span>{MARQUEE.repeat(3)}</span>
        </div>
      </div>
    </section>
  )
}
