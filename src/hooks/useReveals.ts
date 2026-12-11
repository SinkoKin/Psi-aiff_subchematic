import { useEffect } from 'react'

export function useReveals(enabled: boolean): void {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!enabled) {
      elements.forEach((element) => element.classList.add('is-in'))
      return
    }

    let frame = 0

    const check = () => {
      frame = 0
      const viewport = window.innerHeight
      let pending = 0

      elements.forEach((element) => {
        if (element.classList.contains('is-in')) return
        const rect = element.getBoundingClientRect()
        if (rect.bottom > 0 && rect.top < viewport * 0.92) {
          element.classList.add('is-in')
        } else {
          pending += 1
        }
      })

      if (pending === 0) {
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', schedule)
      }
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(check)
    }

    check()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [enabled])
}
