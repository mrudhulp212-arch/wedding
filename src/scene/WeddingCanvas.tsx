import { useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import CameraRig from './CameraRig'
import GoldSparkles from './GoldSparkles'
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
  entranceActive: boolean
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
  entranceActive,
  onReady,
}: WeddingCanvasProps) {
  useEffect(() => {
    ensureDracoConfigured()
  }, [])

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0.0, 0.16, isMobile ? 7.0 : 5.45], fov: 40, near: 0.1, far: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0)
        gl.setClearAlpha(0)
      }}
      frameloop={reducedMotion ? 'demand' : 'always'}
      style={{ pointerEvents: 'none' }}
    >
      <SceneReadyNotifier onReady={onReady} />

      <ambientLight intensity={0.75} color="#fff7e6" />
      <directionalLight position={[4, 5, 5]} intensity={2.4} color="#fff4dc" />
      <directionalLight position={[-4, 2, 4]} intensity={1.35} color="#f5e3be" />
      <directionalLight position={[0, -4, 3]} intensity={0.85} color="#8ba386" />
      <pointLight position={[1.2, 1.8, 3.2]} intensity={2.0} color="#ffe7b5" distance={12} />

      {/* Procedural studio reflections so beveled gold rings catch warm highlights on all sides */}
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#fff7e3"
          position={[3, 4, 4]}
          scale={[7, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#f7dfb0"
          position={[-4, 1, 3]}
          scale={[6, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.8}
          color="#ead3a7"
          position={[-3, 3, -3]}
          scale={5}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color="#9cb398"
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
        entranceActive={entranceActive}
      />

      {!reducedMotion && (
        <GoldSparkles count={isMobile ? 28 : 64} reducedMotion={reducedMotion} />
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
