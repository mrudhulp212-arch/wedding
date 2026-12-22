import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

interface UseSmoothScrollOptions {
  scrollProgressRef: React.MutableRefObject<number>
  reducedMotion: boolean
  locked: boolean
}

export function useSmoothScroll({
  scrollProgressRef,
  reducedMotion,
  locked,
}: UseSmoothScrollOptions): void {
  useEffect(() => {
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [locked])

  useEffect(() => {
    const lenis = reducedMotion
      ? null
      : new Lenis({
          duration: 1.25,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          touchMultiplier: 1.35,
        })

    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update)
    }

    const tick = (time: number) => {
      lenis?.raf(time * 1000)
    }
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: reducedMotion ? false : 0.6,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress
        },
      })

      if (!reducedMotion) {
        gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, y: 32 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 84%',
                once: true,
              },
            },
          )
        })
      }
    })

    const onAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest('a[href^="#"]')
      if (!target) return
      const href = target.getAttribute('href')
      if (!href || href === '#') return
      const section = document.querySelector(href)
      if (!section) return
      event.preventDefault()
      if (lenis) {
        lenis.scrollTo(section as HTMLElement, { offset: -16 })
      } else {
        section.scrollIntoView({ behavior: 'auto' })
      }
    }

    document.addEventListener('click', onAnchorClick)

    return () => {
      document.removeEventListener('click', onAnchorClick)
      ctx.revert()
      gsap.ticker.remove(tick)
      lenis?.destroy()
    }
  }, [reducedMotion, scrollProgressRef])
}
