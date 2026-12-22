import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import type { EventId } from '../types/wedding'

interface SacredRingsSculptureProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>
  scrollProgressRef: React.MutableRefObject<number>
  activeEvent: EventId | null
  reducedMotion: boolean
  isMobile: boolean
}

const PETAL_COUNT_DESKTOP = 26
const PETAL_COUNT_MOBILE = 10

export default function SacredRingsSculpture({
  pointerRef,
  scrollProgressRef,
  activeEvent,
  reducedMotion,
  isMobile,
}: SacredRingsSculptureProps) {
  const rootRef = useRef<THREE.Group>(null)
  const ringLeftRef = useRef<THREE.Mesh>(null)
  const ringRightRef = useRef<THREE.Mesh>(null)
  const haloRef = useRef<THREE.Mesh>(null)
  const gemRef = useRef<THREE.Mesh>(null)
  const petalsRef = useRef<THREE.InstancedMesh>(null)

  const petalCount = isMobile ? PETAL_COUNT_MOBILE : PETAL_COUNT_DESKTOP

  const petalData = useMemo(() => {
    const items: Array<{
      radius: number
      angle: number
      y: number
      speed: number
      scale: number
      tilt: number
    }> = []
    for (let i = 0; i < petalCount; i++) {
      const ratio = i / petalCount
      items.push({
        radius: 1.9 + (i % 5) * 0.48,
        angle: ratio * Math.PI * 2,
        y: ((i % 7) - 3) * 0.42,
        speed: 0.14 + (i % 4) * 0.05,
        scale: 0.045 + (i % 3) * 0.02,
        tilt: (i % 6) * 0.5,
      })
    }
    return items
  }, [petalCount])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  const goldMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#dfc088'),
        metalness: 0.92,
        roughness: 0.18,
        envMapIntensity: 1.45,
      }),
    [],
  )

  const roseGoldMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#c79f72'),
        metalness: 0.9,
        roughness: 0.22,
        envMapIntensity: 1.35,
      }),
    [],
  )

  const haloMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#a48869'),
        metalness: 0.85,
        roughness: 0.28,
        emissive: new THREE.Color('#4a3a22'),
        emissiveIntensity: 0.25,
      }),
    [],
  )

  const gemMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#fffaf0'),
        metalness: 0.05,
        roughness: 0.04,
        transmission: 0.88,
        thickness: 0.6,
        ior: 2.15,
        emissive: new THREE.Color('#f7e8c8'),
        emissiveIntensity: 0.35,
        clearcoat: 1,
      }),
    [],
  )

  const petalMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#ead3a7'),
        metalness: 0.45,
        roughness: 0.35,
        emissive: new THREE.Color('#7a5f38'),
        emissiveIntensity: 0.18,
      }),
    [],
  )

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const elapsed = state.clock.elapsedTime
    const scroll = scrollProgressRef.current

    if (rootRef.current) {
      if (reducedMotion) {
        rootRef.current.rotation.set(0.12, -0.25, 0)
      } else {
        const targetX = pointerRef.current.y * 0.22 + Math.sin(elapsed * 0.35) * 0.05
        const targetY =
          pointerRef.current.x * 0.35 + elapsed * 0.14 + scroll * Math.PI * 0.85
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          targetX,
          dt * 3.2,
        )
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          targetY,
          dt * 3.2,
        )
      }
    }

    const highlightScale = activeEvent === 'muhurtham' ? 1.07 : 1.0
    if (ringLeftRef.current && ringRightRef.current) {
      const s = THREE.MathUtils.lerp(ringLeftRef.current.scale.x, highlightScale, dt * 4)
      ringLeftRef.current.scale.setScalar(s)
      ringRightRef.current.scale.setScalar(s)
    }

    if (haloRef.current) {
      const haloTargetScale = activeEvent === 'reception' ? 1.1 : 1.0
      const hs = THREE.MathUtils.lerp(haloRef.current.scale.x, haloTargetScale, dt * 4)
      haloRef.current.scale.setScalar(hs)
      if (!reducedMotion) {
        haloRef.current.rotation.z = elapsed * 0.08
      }
    }

    if (gemRef.current && !reducedMotion) {
      gemRef.current.rotation.y = elapsed * 0.55
    }

    if (petalsRef.current) {
      for (let i = 0; i < petalCount; i++) {
        const item = petalData[i]
        const theta = reducedMotion ? item.angle : item.angle + elapsed * item.speed
        const bob = reducedMotion ? 0 : Math.sin(elapsed * 0.9 + i) * 0.16
        dummy.position.set(
          Math.cos(theta) * item.radius,
          item.y + bob,
          Math.sin(theta) * item.radius,
        )
        dummy.rotation.set(
          item.tilt + (reducedMotion ? 0 : elapsed * 0.4),
          theta,
          item.tilt * 0.6,
        )
        dummy.scale.set(item.scale, item.scale * 1.65, item.scale * 0.35)
        dummy.updateMatrix()
        petalsRef.current.setMatrixAt(i, dummy.matrix)
      }
      petalsRef.current.instanceMatrix.needsUpdate = true
    }
  })

  const ringGroup = (
    <group ref={rootRef} position={isMobile ? [0, 0.25, 0] : [0.55, 0.05, 0]}>
      {/* Groom's Ring */}
      <mesh
        ref={ringLeftRef}
        position={[-0.46, -0.05, 0.08]}
        rotation={[0.42, 0.35, -0.22]}
        material={goldMaterial}
        castShadow
      >
        <torusGeometry args={[0.78, 0.095, 36, 96]} />
      </mesh>

      {/* Bride's Ring */}
      <mesh
        ref={ringRightRef}
        position={[0.46, 0.06, -0.08]}
        rotation={[-0.38, -0.32, 0.28]}
        material={roseGoldMaterial}
        castShadow
      >
        <torusGeometry args={[0.78, 0.088, 36, 96]} />
      </mesh>

      {/* Crown Diamond Gem */}
      <mesh ref={gemRef} position={[0.48, 0.88, 0.08]} material={gemMaterial}>
        <octahedronGeometry args={[0.21, 0]} />
      </mesh>

      {/* Bezel Collar */}
      <mesh position={[0.48, 0.72, 0.05]} rotation={[Math.PI / 2, 0, 0]} material={goldMaterial}>
        <torusGeometry args={[0.13, 0.025, 16, 40]} />
      </mesh>

      {/* Sacred Mandap Halo Ring */}
      <mesh ref={haloRef} rotation={[0.24, 0, 0]} material={haloMaterial}>
        <torusGeometry args={[1.65, 0.018, 16, 120]} />
      </mesh>

      {/* Inner Fine Filigree Halo */}
      <mesh rotation={[-0.36, 0.45, 0]} material={haloMaterial}>
        <torusGeometry args={[1.38, 0.01, 12, 96]} />
      </mesh>

      {/* Instanced Floating Botanical Gold Petals */}
      <instancedMesh
        ref={petalsRef}
        args={[undefined, undefined, petalCount]}
        material={petalMaterial}
      >
        <sphereGeometry args={[1, 10, 8]} />
      </instancedMesh>
    </group>
  )

  if (reducedMotion) {
    return ringGroup
  }

  return (
    <Float speed={1.35} rotationIntensity={0.18} floatIntensity={0.32}>
      {ringGroup}
    </Float>
  )
}
