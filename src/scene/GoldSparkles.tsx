import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface GoldSparklesProps {
  count: number
  reducedMotion: boolean
}

export default function GoldSparkles({ count, reducedMotion }: GoldSparklesProps) {
  const pointsRef = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 * 3.7
      const radius = 1.6 + ((i * 19) % 100) * 0.032
      arr[i * 3] = Math.cos(angle) * radius
      arr[i * 3 + 1] = (((i * 37) % 100) / 100 - 0.5) * 4.8
      arr[i * 3 + 2] = Math.sin(angle) * radius * 0.7
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!pointsRef.current || reducedMotion) return
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.035
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#ead3a7"
        size={0.045}
        sizeAttenuation
        transparent
        opacity={0.62}
        depthWrite={false}
      />
    </points>
  )
}
