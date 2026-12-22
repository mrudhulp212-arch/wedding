import { useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer, Sparkles } from '@react-three/drei'
import CameraRig from './CameraRig'
import SacredRingsSculpture from './SacredRingsSculpture'
import PostProcessingEffects from './PostProcessingEffects'
import { ensureDracoConfigured } from './gltfConfig'
import type { EventId } from '../types/wedding'

interface WeddingCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>
  pointerRef: React.MutableRefObject<{ x: number; y: number }>
  activeEvent: EventId | null
  reducedMotion: boolean
  isMobile: boolean
  onReady: () => void
}

function SceneReadyNotifier({ onReady }: { onReady: () => void }) {
  useEffect(() => {
    const id = window.requestAnimationFrame(() => onReady())
    return () => window.cancelAnimationFrame(id)
  }, [onReady])

  return null
}

export default function WeddingCanvas({
  scrollProgressRef,
  pointerRef,
  activeEvent,
  reducedMotion,
  isMobile,
  onReady,
}: WeddingCanvasProps) {
  useEffect(() => {
    ensureDracoConfigured()
  }, [])

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0.25, 0.18, isMobile ? 6.5 : 5.1], fov: 40, near: 0.1, far: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reducedMotion ? 'demand' : 'always'}
      style={{ pointerEvents: 'none' }}
    >
      <SceneReadyNotifier onReady={onReady} />

      <ambientLight intensity={0.45} color="#f8f2e4" />
      <directionalLight position={[4, 5, 5]} intensity={1.85} color="#fff4dc" />
      <directionalLight position={[-5, -2, 3]} intensity={0.75} color="#8ba386" />
      <pointLight position={[0.5, 1.8, 2.5]} intensity={1.4} color="#f5d9a6" distance={10} />

      {/* Procedural studio reflections without external network HDRI latency */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#fff4db"
          position={[3, 4, 4]}
          scale={[6, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#d7b67d"
          position={[-4, 2, -2]}
          scale={5}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#687a64"
          position={[0, -4, 2]}
          scale={[8, 4, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      <SacredRingsSculpture
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        activeEvent={activeEvent}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />

      {!reducedMotion && (
        <Sparkles
          count={isMobile ? 24 : 58}
          scale={[9, 6, 5]}
          size={isMobile ? 1.6 : 2.1}
          speed={0.25}
          opacity={0.55}
          color="#ead3a7"
        />
      )}

      <CameraRig
        scrollProgressRef={scrollProgressRef}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
        isMobile={isMobile}
      />

      <PostProcessingEffects enabled={!isMobile && !reducedMotion} />
    </Canvas>
  )
}
