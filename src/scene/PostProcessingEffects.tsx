import { Bloom, EffectComposer } from '@react-three/postprocessing'

interface PostProcessingEffectsProps {
  enabled: boolean
}

export default function PostProcessingEffects({ enabled }: PostProcessingEffectsProps) {
  if (!enabled) return null

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        mipmapBlur
        luminanceThreshold={0.85}
        luminanceSmoothing={0.3}
        intensity={0.38}
      />
    </EffectComposer>
  )
}
