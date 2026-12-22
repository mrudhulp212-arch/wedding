import { Bloom, DepthOfField, EffectComposer, Vignette } from '@react-three/postprocessing'

interface PostProcessingEffectsProps {
  enabled: boolean
}

export default function PostProcessingEffects({ enabled }: PostProcessingEffectsProps) {
  if (!enabled) return null

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        mipmapBlur
        luminanceThreshold={0.78}
        luminanceSmoothing={0.35}
        intensity={0.45}
      />
      <DepthOfField
        focusDistance={0.015}
        focalLength={0.04}
        bokehScale={1.5}
        height={360}
      />
      <Vignette eskil={false} offset={0.22} darkness={0.42} />
    </EffectComposer>
  )
}
