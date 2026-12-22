import { useEffect, useState } from 'react'

export interface MediaPreferences {
  reducedMotion: boolean
  isMobile: boolean
  webglSupported: boolean
}

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

export function useMediaPreferences(): MediaPreferences {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  )
  const [webglSupported] = useState<boolean>(() => detectWebGL())

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotionChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    const onResize = () => setIsMobile(window.innerWidth < 768)

    motionQuery.addEventListener('change', onMotionChange)
    window.addEventListener('resize', onResize, { passive: true })

    return () => {
      motionQuery.removeEventListener('change', onMotionChange)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return { reducedMotion, isMobile, webglSupported }
}
