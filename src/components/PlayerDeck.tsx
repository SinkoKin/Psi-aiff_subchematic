import { useEffect, type CSSProperties } from 'react'
import { ArrowUpRight, Close, Pause, Play } from './icons'
import type { SoundCloudPlayer } from '../hooks/useSoundCloudPlayer'

function formatTime(ms: number): string {
  if (!Number.isFinite(ms) || ms <= 0) return '0:00'
  const total = Math.floor(ms / 1000)
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const seconds = total % 60
  const padded = String(seconds).padStart(2, '0')
  return hours > 0 ? `${hours}:${String(minutes).padStart(2, '0')}:${padded}` : `${minutes}:${padded}`
}

type Props = {
  player: SoundCloudPlayer
}

export default function PlayerDeck({ player }: Props) {
  const { track, playing, loading, error, position, duration } = player

  useEffect(() => {
    document.body.classList.toggle('deck-open', Boolean(track))
    return () => document.body.classList.remove('deck-open')
  }, [track])

  if (!track) return null

  const progress = duration > 0 ? Math.min(100, (position / duration) * 100) : 0
  const state = error
    ? 'PLAYER ERROR'
    : loading
      ? 'BUFFERING'
      : playing
        ? 'NOW STREAMING'
        : 'READY / PRESS PLAY'

  return (
    <div
      className="deck"
      role="region"
      aria-label="SoundCloud transmission player"
    >
      <div className="deck__inner">
        <button
          type="button"
          className={`deck__toggle ${playing ? 'is-playing' : ''}`}
          onClick={player.toggle}
          aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
          aria-pressed={playing}
          disabled={loading || Boolean(error)}
        >
          {playing ? <Pause className="deck__icon" /> : <Play className="deck__icon" />}
        </button>

        <div className="deck__id">
          <span className="mono deck__state">
            <span className={`deck__dot ${loading ? 'is-loading' : ''} ${error ? 'is-error' : ''}`} />
            {state} / SOUNDCLOUD
          </span>
          <a className="deck__title" href={track.url} target="_blank" rel="noreferrer">
            {track.displayTitle}
          </a>
          {error ? (
            <span className="mono deck__error">{error}</span>
          ) : (
            <span className="mono deck__meta">
              {track.type} / {track.date}
            </span>
          )}
        </div>

        <div className="deck__timeline">
          <input
            className="deck__range"
            type="range"
            min={0}
            max={Math.max(duration, 1)}
            step={1000}
            value={Math.min(position, Math.max(duration, 1))}
            onChange={(event) => player.seek(Number(event.target.value))}
            aria-label={`Seek within ${track.title}`}
            disabled={Boolean(error) || duration <= 0}
            style={{ '--p': `${progress}%` } as CSSProperties}
          />
          <div className="deck__times mono">
            <span>{formatTime(position)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <a
          className="deck__ext"
          href={track.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${track.title} on SoundCloud`}
        >
          <ArrowUpRight className="deck__icon" />
        </a>

        <button
          type="button"
          className="deck__close"
          onClick={player.close}
          aria-label="Close the transmission player"
        >
          <Close className="deck__icon" />
        </button>
      </div>
    </div>
  )
}
