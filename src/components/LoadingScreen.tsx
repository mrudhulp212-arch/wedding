import { useEffect, useState } from 'react'
import * as THREE from 'three'

interface LoadingScreenProps {
  sceneReady: boolean
  reducedMotion: boolean
  onFinished: () => void
}

export default function LoadingScreen({
  sceneReady,
  reducedMotion,
  onFinished,
}: LoadingScreenProps) {
  const [managerProgress, setManagerProgress] = useState(18)
  const [displayProgress, setDisplayProgress] = useState(18)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const manager = THREE.DefaultLoadingManager
    const prevProgress = manager.onProgress
    const prevLoad = manager.onLoad

    manager.onProgress = (_url, loaded, total) => {
      if (total > 0) {
        setManagerProgress(Math.round((loaded / total) * 100))
      }
      prevProgress?.(_url, loaded, total)
    }

    manager.onLoad = () => {
      setManagerProgress(100)
      prevLoad?.()
    }

    return () => {
      manager.onProgress = prevProgress
      manager.onLoad = prevLoad
    }
  }, [])

  useEffect(() => {
    const target = sceneReady ? 100 : Math.max(24, managerProgress)
    const timer = window.setInterval(() => {
      setDisplayProgress((prev) => {
        if (prev >= target) {
          window.clearInterval(timer)
          return target
        }
        return Math.min(target, prev + (target === 100 ? 12 : 4))
      })
    }, 35)
    return () => window.clearInterval(timer)
  }, [sceneReady, managerProgress])

  useEffect(() => {
    if (displayProgress < 100 || !sceneReady) return
    const fadeDelay = reducedMotion ? 120 : 380
    const finishDelay = reducedMotion ? 220 : 880
    const t1 = window.setTimeout(() => setFading(true), fadeDelay)
    const t2 = window.setTimeout(() => onFinished(), finishDelay)
    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
    }
  }, [displayProgress, sceneReady, reducedMotion, onFinished])

  return (
    <div
      role="status"
      aria-label="Loading Sarang and Harishma’s wedding invitation"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1e3029] text-[#f8f6f1] transition-opacity duration-500 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 50% 45%, #3f5342 0%, #263b30 48%, #17271f 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full border border-[#ddc797]/20 shadow-[0_0_80px_rgba(222,196,138,0.08)] sm:h-80 sm:w-80"
      />
      <div className="relative flex items-baseline font-serif text-7xl tracking-tight sm:text-8xl">
        <span>S</span>
        <span className="mx-1.5 text-[0.68em] italic text-[#d7b67d]">&amp;</span>
        <span>H</span>
      </div>

      <p className="mt-4 text-[10px] font-medium tracking-[0.28em] text-[#ead8bc]/85 uppercase">
        Sarang P. &amp; Harishma Das M.
      </p>

      <div className="mt-7 flex w-48 flex-col items-center gap-2.5 sm:w-56">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-[#ead8bc]/20">
          <div
            className="h-full bg-gradient-to-r from-[#b49a79] via-[#ead3a7] to-[#b49a79] transition-[width] duration-150 ease-out"
            style={{ width: `${displayProgress}%` }}
          />
        </div>
        <span className="font-sans text-[10px] tracking-[0.22em] text-[#ead8bc]/75 tabular-nums">
          {displayProgress}%
        </span>
      </div>
    </div>
  )
}
