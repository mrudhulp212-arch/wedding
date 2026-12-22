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
  entranceActive: boolean
}

const PETAL_COUNT_DESKTOP = 34
const PETAL_COUNT_MOBILE = 16

/**
 * Builds a sleek comfort-fit beveled wedding band geometry using LatheGeometry.
 */
function createBeveledBandGeometry(
  innerRadius: number,
  outerRadius: number,
  halfHeight: number,
  bevel: number,
  segments = 112,
): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(innerRadius, -halfHeight * 0.85),
    new THREE.Vector2(innerRadius + bevel * 0.45, -halfHeight),
    new THREE.Vector2(outerRadius - bevel, -halfHeight),
    new THREE.Vector2(outerRadius, -halfHeight + bevel),
    new THREE.Vector2(outerRadius + 0.008, 0), // subtle convex outer dome
    new THREE.Vector2(outerRadius, halfHeight - bevel),
    new THREE.Vector2(outerRadius - bevel, halfHeight),
    new THREE.Vector2(innerRadius + bevel * 0.45, halfHeight),
    new THREE.Vector2(innerRadius, halfHeight * 0.85),
    new THREE.Vector2(innerRadius - 0.004, 0),
    new THREE.Vector2(innerRadius, -halfHeight * 0.85),
  ]
  const geo = new THREE.LatheGeometry(pts, segments)
  geo.computeVertexNormals()
  return geo
}

export default function SacredRingsSculpture({
  pointerRef,
  scrollProgressRef,
  activeEvent,
  reducedMotion,
  isMobile,
  entranceActive,
}: SacredRingsSculptureProps) {
  const rootRef = useRef<THREE.Group>(null)
  const groomRingRef = useRef<THREE.Group>(null)
  const brideRingRef = useRef<THREE.Group>(null)
  const diamondRef = useRef<THREE.Group>(null)
  const glintRef = useRef<THREE.Mesh>(null)
  const petalsRef = useRef<THREE.InstancedMesh>(null)

  const entranceProgress = useRef(0)
  const petalCount = isMobile ? PETAL_COUNT_MOBILE : PETAL_COUNT_DESKTOP
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const groomBandGeo = useMemo(
    () => createBeveledBandGeometry(0.58, 0.655, 0.072, 0.018),
    [],
  )
  const brideBandGeo = useMemo(
    () => createBeveledBandGeometry(0.56, 0.63, 0.062, 0.016),
    [],
  )

  const petalData = useMemo(() => {
    const items: Array<{
      radius: number
      angle: number
      y: number
      speed: number
      bobSpeed: number
      scale: number
      tilt: number
    }> = []
    for (let i = 0; i < petalCount; i++) {
      const ratio = i / petalCount
      items.push({
        radius: 1.35 + (i % 6) * 0.28,
        angle: ratio * Math.PI * 2,
        y: ((i % 9) - 4) * 0.34,
        speed: 0.16 + (i % 5) * 0.045,
        bobSpeed: 0.8 + (i % 4) * 0.35,
        scale: 0.032 + (i % 3) * 0.014,
        tilt: (i % 7) * 0.45,
      })
    }
    return items
  }, [petalCount])

  const champagneGoldMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#efd39c'),
        metalness: 0.94,
        roughness: 0.14,
        envMapIntensity: 1.9,
        emissive: new THREE.Color('#6b4f21'),
        emissiveIntensity: 0.14,
      }),
    [],
  )

  const roseGoldMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#e3b892'),
        metalness: 0.92,
        roughness: 0.16,
        envMapIntensity: 1.85,
        emissive: new THREE.Color('#623d28'),
        emissiveIntensity: 0.14,
      }),
    [],
  )

  const diamondMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#ffffff'),
        metalness: 0.05,
        roughness: 0.02,
        transmission: 0.92,
        thickness: 0.45,
        ior: 2.4,
        reflectivity: 1,
        clearcoat: 1,
        envMapIntensity: 2.4,
        emissive: new THREE.Color('#fff5dc'),
        emissiveIntensity: 0.42,
      }),
    [],
  )

  const petalMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#f4dca8'),
        metalness: 0.55,
        roughness: 0.28,
        emissive: new THREE.Color('#8e6c38'),
        emissiveIntensity: 0.26,
      }),
    [],
  )

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const elapsed = state.clock.elapsedTime
    const scroll = scrollProgressRef.current

    if (entranceActive) {
      entranceProgress.current = THREE.MathUtils.lerp(
        entranceProgress.current,
        1,
        reducedMotion ? 1 : dt * 2.2,
      )
    }
    const union = entranceProgress.current

    // Root mouse parallax + scroll rotation + gentle breathing tilt
    if (rootRef.current) {
      if (reducedMotion) {
        rootRef.current.rotation.set(0.16, -0.28, 0)
      } else {
        const targetX =
          pointerRef.current.y * 0.24 + Math.sin(elapsed * 0.55) * 0.09 + 0.14
        const targetY =
          pointerRef.current.x * 0.38 +
          elapsed * 0.22 +
          scroll * Math.PI * 1.45 -
          (1 - union) * 0.8
        const targetZ = Math.cos(elapsed * 0.4) * 0.06
        rootRef.current.rotation.x = THREE.MathUtils.lerp(
          rootRef.current.rotation.x,
          targetX,
          dt * 3.4,
        )
        rootRef.current.rotation.y = THREE.MathUtils.lerp(
          rootRef.current.rotation.y,
          targetY,
          dt * 3.4,
        )
        rootRef.current.rotation.z = THREE.MathUtils.lerp(
          rootRef.current.rotation.z,
          targetZ,
          dt * 2.8,
        )
      }
    }

    // Groom & Bride rings glide together during entrance and dance gracefully
    const hoverRingBoost =
      activeEvent === 'muhurtham' ? 1.09 : activeEvent ? 1.05 : 1.0
    const spread = (1 - union) * 0.45

    if (groomRingRef.current) {
      groomRingRef.current.position.x = THREE.MathUtils.lerp(
        groomRingRef.current.position.x,
        -0.31 - spread,
        dt * 4,
      )
      groomRingRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groomRingRef.current.scale.x, hoverRingBoost, dt * 4.5),
      )
      if (!reducedMotion) {
        groomRingRef.current.rotation.x = 0.62 + Math.sin(elapsed * 0.8) * 0.11
        groomRingRef.current.rotation.z = -0.35 + Math.cos(elapsed * 0.65) * 0.08
      }
    }

    if (brideRingRef.current) {
      brideRingRef.current.position.x = THREE.MathUtils.lerp(
        brideRingRef.current.position.x,
        0.31 + spread,
        dt * 4,
      )
      brideRingRef.current.scale.setScalar(
        THREE.MathUtils.lerp(brideRingRef.current.scale.x, hoverRingBoost, dt * 4.5),
      )
      if (!reducedMotion) {
        brideRingRef.current.rotation.x = -0.58 + Math.cos(elapsed * 0.75) * 0.11
        brideRingRef.current.rotation.z = 0.36 + Math.sin(elapsed * 0.6) * 0.08
      }
    }

    // Solitaire diamond continuous sparkle spin + rhythmic glint pulse
    if (diamondRef.current && !reducedMotion) {
      diamondRef.current.rotation.y = elapsed * 0.9
    }
    if (glintRef.current && !reducedMotion) {
      const pulse = 0.75 + Math.pow(Math.max(0, Math.sin(elapsed * 2.2)), 4) * 0.75
      glintRef.current.scale.setScalar(pulse)
      glintRef.current.rotation.z = elapsed * 0.7
    }

    // Floating golden petals with spiral ascent & flutter
    if (petalsRef.current) {
      for (let i = 0; i < petalCount; i++) {
        const item = petalData[i]
        const theta = reducedMotion ? item.angle : item.angle + elapsed * item.speed
        const cycleY = reducedMotion
          ? item.y
          : ((item.y + elapsed * 0.18 + 1.6) % 3.2) - 1.6
        const bobX = reducedMotion ? 0 : Math.sin(elapsed * item.bobSpeed + i) * 0.08
        dummy.position.set(
          Math.cos(theta) * item.radius + bobX,
          cycleY,
          Math.sin(theta) * item.radius,
        )
        dummy.rotation.set(
          item.tilt + (reducedMotion ? 0 : elapsed * 0.65),
          theta + (reducedMotion ? 0 : elapsed * 0.35),
          item.tilt * 0.5,
        )
        dummy.scale.set(item.scale, item.scale * 1.75, item.scale * 0.28)
        dummy.updateMatrix()
        petalsRef.current.setMatrixAt(i, dummy.matrix)
      }
      petalsRef.current.instanceMatrix.needsUpdate = true
    }
  })

  const sculptureScale = isMobile ? 0.58 : 0.84
  const sculpturePos: [number, number, number] = isMobile
    ? [0.22, 0.42, -0.35]
    : [1.08, -0.02, 0]

  const ringGroup = (
    <group ref={rootRef} position={sculpturePos} scale={sculptureScale}>
      {/* Groom's Beveled Champagne-Gold Band */}
      <group
        ref={groomRingRef}
        position={[-0.31, -0.04, 0.07]}
        rotation={[0.62, 0.28, -0.35]}
      >
        <mesh geometry={groomBandGeo} material={champagneGoldMat} />
        {/* Inner fine polished rim */}
        <mesh rotation={[Math.PI / 2, 0, 0]} material={roseGoldMat}>
          <torusGeometry args={[0.652, 0.008, 12, 96]} />
        </mesh>
      </group>

      {/* Bride's Rose-Gold Band with Brilliant-Cut Solitaire Crown */}
      <group
        ref={brideRingRef}
        position={[0.31, 0.05, -0.07]}
        rotation={[-0.58, -0.25, 0.36]}
      >
        <mesh geometry={brideBandGeo} material={roseGoldMat} />

        {/* Solitaire Setting & Crown Diamond on the outer rim */}
        <group position={[0, 0, 0.66]}>
          {/* Gold gallery collar */}
          <mesh rotation={[Math.PI / 2, 0, 0]} material={champagneGoldMat}>
            <torusGeometry args={[0.078, 0.016, 14, 36]} />
          </mesh>

          {/* 4 delicate prongs */}
          {[0.78, 2.35, 3.92, 5.5].map((a) => (
            <mesh
              key={a}
              position={[Math.cos(a) * 0.075, Math.sin(a) * 0.075, 0.048]}
              material={champagneGoldMat}
            >
              <cylinderGeometry args={[0.01, 0.014, 0.095, 8]} />
            </mesh>
          ))}

          {/* Multi-facet Diamond Crown + Pavilion */}
          <group ref={diamondRef} position={[0, 0, 0.075]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} material={diamondMat}>
              <cylinderGeometry args={[0.068, 0.115, 0.055, 8]} />
            </mesh>
            <mesh position={[0, 0, -0.062]} rotation={[-Math.PI / 2, 0, 0]} material={diamondMat}>
              <coneGeometry args={[0.115, 0.08, 8]} />
            </mesh>

            {/* Starburst light-glint diamond halo */}
            <mesh ref={glintRef} position={[0, 0, 0.04]} material={petalMat}>
              <octahedronGeometry args={[0.028, 0]} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Instanced Floating Botanical Gold Petals */}
      <instancedMesh
        ref={petalsRef}
        args={[undefined, undefined, petalCount]}
        material={petalMat}
      >
        <sphereGeometry args={[1, 10, 8]} />
      </instancedMesh>
    </group>
  )

  if (reducedMotion) {
    return ringGroup
  }

  return (
    <Float speed={1.65} rotationIntensity={0.24} floatIntensity={0.42}>
      {ringGroup}
    </Float>
  )
}
