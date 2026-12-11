import { type CSSProperties } from 'react'
import { ArrowUpRight, Pause, Play } from './icons'
import PlayerDeck from './PlayerDeck'
import { links, tracks, type Track } from '../data/site'
import { useSoundCloudPlayer } from '../hooks/useSoundCloudPlayer'

const delay = (value: string): CSSProperties => ({ '--d': value }) as CSSProperties

const WAVE = Array.from({ length: 56 }, (_, index) => {
  const value =
    Math.abs(Math.sin(index * 0.62 + 0.4) * Math.cos(index * 0.19 + 1.1)) * 78 +
    Math.abs(Math.sin(index * 1.71)) * 18 +
    10
  return Math.round(value)
})

type Props = {
  onAudioStart: () => void
}

export default function Music({ onAudioStart }: Props) {
  const player = useSoundCloudPlayer()
  const feature = tracks[0]
  const activeId = player.track?.id ?? null
  const featureActive = activeId === feature.id
  const featurePlaying = featureActive && player.playing
  const waveform = WAVE

  const handlePlay = (item: Track) => {
    onAudioStart()
    player.select(item)
  }

  return (
    <>
      <section className="section music" id="music" aria-labelledby="music-title">
        <div className="page">
          <header className="section-head">
            <div>
              <p className="section-head__eyebrow mono">
                <span>02 / MUSIC</span>
              </p>
              <h2 className="section-head__title" id="music-title">
                SOUND IS
                <br />
                THE <span className="acid">MESSAGE</span>
              </h2>
            </div>
            <div className="section-head__meta mono">
              <strong>04 PUBLIC TRANSMISSIONS</strong>
              <span>STRATUM 02 / −0380 M</span>
            </div>
          </header>

          <div className="music__console" data-reveal="mask">
            <div className="music__feature">
              <span className="music__watermark display" aria-hidden="true">
                Ψ
              </span>
              <div className="music__feature-top">
                <span className="mono">
                  <span className="acid">●</span> TRANSMISSION 01 / FEATURE
                </span>
                <span className="mono">{feature.date}</span>
              </div>

              <h3 className="music__feature-title display">APOPHENIA</h3>
              <p className="music__feature-sub display">MIND’S FALSE CONSTELLATION</p>
              <p className="music__feature-desc">{feature.description}</p>

              <div className="music__feature-tags">
                <span className="tag tag--acid">{feature.duration}</span>
                <span className="tag">{feature.genre}</span>
                <span className="tag">LONG-FORM</span>
                <span className="tag">29 TRACKS</span>
              </div>

              <div className="music__feature-actions">
                <button
                  type="button"
                  className={`music__play ${featurePlaying ? 'is-playing' : ''}`}
                  onClick={() => handlePlay(feature)}
                  aria-label={featurePlaying ? 'Pause APOPHENIA' : 'Play APOPHENIA'}
                  aria-pressed={featurePlaying}
                >
                  {featurePlaying ? (
                    <Pause className="music__play-icon" />
                  ) : (
                    <Play className="music__play-icon" />
                  )}
                  <span className="mono">
                    {featurePlaying ? 'PAUSE TRANSMISSION' : 'PLAY TRANSMISSION'}
                  </span>
                </button>
                <a
                  className="music__feature-link mono"
                  href={feature.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  OPEN ON SOUNDCLOUD <ArrowUpRight className="inline-icon" />
                </a>
              </div>
            </div>

            <div className="music__wave-panel">
              <div className="music__wave-meta mono">
                <span>WAVEFORM / STATIC SURVEY</span>
                <span>24.08.26</span>
              </div>

              <div className="music__wave" aria-hidden="true">
                {waveform.map((height, index) => (
                  <span
                    key={index}
                    className={index % 7 === 3 ? 'is-acid' : undefined}
                    style={{ '--h': height, '--i': index } as CSSProperties}
                  />
                ))}
              </div>

              <div className="music__wave-foot mono">
                <span>PSI Ψ / APOPHENIA</span>
                <span>1:53:24</span>
              </div>

              <div className="music__wave-note">
                <p className="mono">LISTENING NOTE</p>
                <p>
                  “This isn’t a set, it’s a possession.” Built for a room with low end, not a phone
                  speaker. Audio starts only when you ask it to.
                </p>
              </div>
            </div>
          </div>

          <div className="music__list-head mono" aria-hidden="true">
            <span>INDEX</span>
            <span>TRANSMISSION</span>
            <span>LENGTH</span>
            <span>DATE</span>
            <span />
          </div>

          <ul className="music__list">
            {tracks.map((item, index) => {
              const active = player.track?.id === item.id
              const isPlaying = active && player.playing
              return (
                <li
                  key={item.id}
                  className={`track ${active ? 'is-active' : ''}`}
                  data-reveal
                  style={delay(`${0.06 * index}s`)}
                >
                  <span className="track__index mono">{item.index}</span>

                  <button
                    type="button"
                    className={`track__play ${isPlaying ? 'is-playing' : ''}`}
                    onClick={() => handlePlay(item)}
                    aria-label={isPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
                    aria-pressed={isPlaying}
                  >
                    {isPlaying ? (
                      <Pause className="track__play-icon" />
                    ) : (
                      <Play className="track__play-icon" />
                    )}
                  </button>

                  <div className="track__main">
                    <div className="track__title-row">
                      <a
                        className="track__title"
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {item.displayTitle}
                      </a>
                      {item.note ? <span className="tag track__tag">{item.note}</span> : null}
                    </div>
                    <span className="mono track__type">
                      {item.type} / {item.genre}
                    </span>
                  </div>

                  <span className="mono track__duration">{item.duration}</span>
                  <span className="mono track__date">{item.date}</span>
                  <a
                    className="track__ext"
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${item.title} on SoundCloud`}
                  >
                    <ArrowUpRight className="track__ext-icon" />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="music__foot">
            <p className="mono music__disclaimer">
              TRANSMISSIONS 02–04 ARE SELF-PUBLISHED PRE-MASTERS, NOT RELEASED RECORDS. SOUNDCLOUD
              REMAINS THE SOURCE. IN-PAGE PLAYBACK IS STREAMED FROM SOUNDCLOUD AND STARTS ONLY ON
              REQUEST.
            </p>
            <a
              className="music__profile mono"
              href={links.soundcloud}
              target="_blank"
              rel="noreferrer"
            >
              FULL PROFILE / PSI Ψ <ArrowUpRight className="inline-icon" />
            </a>
          </div>
        </div>
      </section>

      <PlayerDeck player={player} />
    </>
  )
}
