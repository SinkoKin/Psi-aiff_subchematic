import { ArrowUpRight } from './icons'
import { links, navItems } from '../data/site'
import { scrollToId } from '../lib/scroll'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="page">
        <div className="footer__top">
          <button
            type="button"
            className="footer__top-btn mono"
            onClick={() => scrollToId('hero')}
          >
            <span className="footer__top-icon" aria-hidden="true">
              ↑
            </span>
            BACK TO SURFACE
          </button>

          <nav className="footer__nav" aria-label="Footer">
            {navItems.map((item) => (
              <a
                key={item.id}
                className="mono"
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  scrollToId(item.id)
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a className="footer__insta mono" href={links.instagramArtist} target="_blank" rel="noreferrer">
            @PSI.AIFF <ArrowUpRight className="inline-icon" />
          </a>
        </div>

        <p className="footer__mark display" aria-hidden="true">
          PSI.AIFF
        </p>

        <div className="footer__bottom mono">
          <span>© 2026 PSI.AIFF / SUBSCHEMATIC COLLECTIVE</span>
          <span>MARRAKECH, MOROCCO / 31.6295° N / 7.9811° W</span>
          <span>NO ANALYTICS. SELF-HOSTED TYPE.</span>
        </div>
      </div>
    </footer>
  )
}
