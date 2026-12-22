import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import Header from './components/Header'
import LoadingScreen from './components/LoadingScreen'
import WeddingMusic from './components/WeddingMusic'
import { useMediaPreferences } from './hooks/useMediaPreferences'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import CelebrationSection from './sections/CelebrationSection'
import DateBandSection from './sections/DateBandSection'
import FamiliesSection from './sections/FamiliesSection'
import HeroSection from './sections/HeroSection'
import VenueFooterSection from './sections/VenueFooterSection'
import type { EventId } from './types/wedding'

const WeddingCanvas = lazy(() => import('./scene/WeddingCanvas'))

export default function App() {
  const { reducedMotion, isMobile, webglSupported } = useMediaPreferences()
  const scrollProgressRef = useRef(0)
  const pointerRef = useRef({ x: 0, y: 0 })

  const [activeEvent, setActiveEvent] = useState<EventId | null>(null)
  const [sceneReady, setSceneReady] = useState(!webglSupported)
  const [loaderDone, setLoaderDone] = useState(false)

  useSmoothScroll({
    scrollProgressRef,
    reducedMotion,
    locked: !loaderDone,
  })

  useEffect(() => {
    if (reducedMotion || isMobile) return
    const onPointerMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -((event.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', onPointerMove)
  }, [reducedMotion, isMobile])

  const handleSceneReady = useCallback(() => {
    setSceneReady(true)
  }, [])

  const handleLoaderFinished = useCallback(() => {
    setLoaderDone(true)
  }, [])

  return (
    <div className="relative min-h-screen bg-[#f8f6f1] text-[#30382e]">
      {!loaderDone && (
        <LoadingScreen
          sceneReady={sceneReady}
          reducedMotion={reducedMotion}
          onFinished={handleLoaderFinished}
        />
      )}

      <WeddingMusic />

      {/* Hero dark forest & photographic backdrop placed behind the 3D WebGL stage */}
      {webglSupported && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[105svh] overflow-hidden bg-[#17271f]"
        >
          <div
            className="absolute inset-0 bg-cover bg-[58%_center] opacity-35 mix-blend-luminosity sm:bg-[center_45%]"
            style={{ backgroundImage: "url('/wedding-hero.jpg')" }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(16,29,22,0.84) 0%, rgba(16,29,22,0.45) 55%, rgba(16,29,22,0.22) 100%), linear-gradient(0deg, rgba(16,29,22,0.72), transparent 55%)',
            }}
          />
        </div>
      )}

      {/* Fixed 3D WebGL backdrop driving scroll-synchronized camera motion */}
      {webglSupported && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[5]"
        >
          <Suspense fallback={null}>
            <WeddingCanvas
              scrollProgressRef={scrollProgressRef}
              pointerRef={pointerRef}
              activeEvent={activeEvent}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
              entranceActive={loaderDone}
              onReady={handleSceneReady}
            />
          </Suspense>
        </div>
      )}

      <div className="relative z-10">
        <Header />

        <main>
          <HeroSection has3D={webglSupported} />
          <FamiliesSection />
          <DateBandSection />
          <CelebrationSection
            reducedMotion={reducedMotion}
            onHoverEvent={setActiveEvent}
          />
          <VenueFooterSection />
        </main>
      </div>
    </div>
  )
}
