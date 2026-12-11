import { useCallback, useEffect, useRef, useState } from 'react'
import type { Track } from '../data/site'

type WidgetEvents = Record<string, string>

type SoundCloudWidget = {
  play: () => void
  pause: () => void
  seekTo: (milliseconds: number) => void
  setVolume: (volume: number) => void
  getDuration: (callback: (duration: number) => void) => void
  bind: (event: string, callback: (data?: unknown) => void) => void
}

type SoundCloudGlobal = {
  Widget: ((iframe: HTMLIFrameElement) => SoundCloudWidget) & { Events: WidgetEvents }
}

declare global {
  interface Window {
    SC?: SoundCloudGlobal
  }
}

let apiPromise: Promise<void> | null = null

function loadApi(): Promise<void> {
  if (window.SC?.Widget) return Promise.resolve()
  if (apiPromise) return apiPromise

  apiPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    const timeout = window.setTimeout(() => {
      apiPromise = null
      reject(new Error('SoundCloud API timed out'))
    }, 9000)

    script.src = 'https://w.soundcloud.com/player/api.js'
    script.async = true
    script.onload = () => {
      window.clearTimeout(timeout)
      resolve()
    }
    script.onerror = () => {
      window.clearTimeout(timeout)
      apiPromise = null
      reject(new Error('SoundCloud API failed to load'))
    }
    document.head.appendChild(script)
  })

  return apiPromise
}

function labelToMs(label: string): number {
  const parts = label.split(':').map((value) => Number.parseInt(value, 10))
  if (parts.some((value) => Number.isNaN(value))) return 0
  return parts.reduce((total, value) => total * 60 + value, 0) * 1000
}

export type SoundCloudPlayer = {
  track: Track | null
  playing: boolean
  loading: boolean
  error: string | null
  position: number
  duration: number
  select: (track: Track) => void
  toggle: () => void
  close: () => void
  seek: (milliseconds: number) => void
}

export function useSoundCloudPlayer(): SoundCloudPlayer {
  const [track, setTrack] = useState<Track | null>(null)
  const [playing, setPlaying] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [position, setPosition] = useState(0)
  const [duration, setDuration] = useState(0)

  const trackRef = useRef<Track | null>(null)
  const playingRef = useRef(false)
  const widgetRef = useRef<SoundCloudWidget | null>(null)
  const iframeRef = useRef<HTMLIFrameElement | null>(null)
  const requestRef = useRef(0)

  const destroy = useCallback(() => {
    try {
      widgetRef.current?.pause()
    } catch {
      // widget may already be detached
    }
    if (iframeRef.current) iframeRef.current.remove()
    widgetRef.current = null
    iframeRef.current = null
  }, [])

  const select = useCallback(
    async (next: Track) => {
      if (trackRef.current?.id === next.id) {
        const widget = widgetRef.current
        if (!widget) return
        if (playingRef.current) widget.pause()
        else widget.play()
        return
      }

      const request = requestRef.current + 1
      requestRef.current = request
      destroy()

      trackRef.current = next
      playingRef.current = false
      setTrack(next)
      setPlaying(false)
      setLoading(true)
      setError(null)
      setPosition(0)
      setDuration(labelToMs(next.duration))

      try {
        await loadApi()
      } catch {
        if (request === requestRef.current) {
          setLoading(false)
          setError('SOUNDCLOUD PLAYER COULD NOT LOAD. OPEN THE TRACK DIRECTLY.')
        }
        return
      }

      if (request !== requestRef.current || !window.SC) return

      const iframe = document.createElement('iframe')
      iframe.title = `${next.title} — SoundCloud player`
      iframe.allow = 'autoplay'
      iframe.src =
        'https://w.soundcloud.com/player/?url=' +
        encodeURIComponent(next.url) +
        '&color=%23d8575e&auto_play=true&hide_related=true&show_comments=false' +
        '&show_user=false&show_reposts=false&show_teaser=false&visual=false'
      iframe.style.cssText =
        'position:fixed;left:-9999px;bottom:0;width:1px;height:1px;opacity:0;border:0;pointer-events:none;'
      document.body.appendChild(iframe)
      iframeRef.current = iframe

      const widget = window.SC.Widget(iframe)
      widgetRef.current = widget
      const events = window.SC.Widget.Events

      widget.bind(events.READY, () => {
        if (request !== requestRef.current) return
        setLoading(false)
        widget.setVolume(78)
        widget.getDuration((value) => {
          if (typeof value === 'number' && value > 0) setDuration(value)
        })
        widget.play()
      })

      widget.bind(events.PLAY, () => {
        if (request !== requestRef.current) return
        playingRef.current = true
        setPlaying(true)
      })

      widget.bind(events.PAUSE, () => {
        if (request !== requestRef.current) return
        playingRef.current = false
        setPlaying(false)
      })

      widget.bind(events.FINISH, () => {
        if (request !== requestRef.current) return
        playingRef.current = false
        setPlaying(false)
        setPosition(0)
      })

      widget.bind(events.PLAY_PROGRESS, (data) => {
        if (request !== requestRef.current) return
        const payload = data as { currentPosition?: number } | undefined
        if (typeof payload?.currentPosition === 'number') setPosition(payload.currentPosition)
      })

      widget.bind(events.ERROR, () => {
        if (request !== requestRef.current) return
        playingRef.current = false
        setPlaying(false)
        setLoading(false)
        setError('STREAM UNAVAILABLE HERE. OPEN THE TRACK ON SOUNDCLOUD.')
      })
    },
    [destroy],
  )

  const toggle = useCallback(() => {
    const widget = widgetRef.current
    if (!widget) return
    if (playingRef.current) widget.pause()
    else widget.play()
  }, [])

  const close = useCallback(() => {
    requestRef.current += 1
    destroy()
    trackRef.current = null
    playingRef.current = false
    setTrack(null)
    setPlaying(false)
    setLoading(false)
    setError(null)
    setPosition(0)
    setDuration(0)
  }, [destroy])

  const seek = useCallback((milliseconds: number) => {
    widgetRef.current?.seekTo(milliseconds)
    setPosition(milliseconds)
  }, [])

  useEffect(() => {
    return () => {
      requestRef.current += 1
      destroy()
    }
  }, [destroy])

  return { track, playing, loading, error, position, duration, select, toggle, close, seek }
}
