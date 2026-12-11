import { useEffect, type RefObject } from 'react'
import { gsap } from '../lib/scroll'

/**
 * Moves an element inside its clipping parent as the page scrolls.
 * `speed` is a fraction of the element's height (0.08 = subtle, 0.2 = strong).
 */
export function useParallax(ref: RefObject<HTMLElement | null>, speed = 0.08, enabled = true): void {
  useEffect(() => {
    if (!ref.current || !enabled) return

    const element = ref.current
    const trigger = element.parentElement ?? element

    const tween = gsap.fromTo(
      element,
      { yPercent: -speed * 100 },
      {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: {
          trigger,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      },
    )

    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [ref, speed, enabled])
}
