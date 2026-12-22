import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

interface CameraRigProps {
  scrollProgressRef: React.MutableRefObject<number>
  pointerRef: React.MutableRefObject<{ x: number; y: number }>
  reducedMotion: boolean
  isMobile: boolean
}

interface Keyframe {
  at: number
  position: THREE.Vector3
  target: THREE.Vector3
}

export default function CameraRig({
  scrollProgressRef,
  pointerRef,
  reducedMotion,
  isMobile,
}: CameraRigProps) {
  const { camera } = useThree()

  const keyframes = useMemo<Keyframe[]>(() => {
    const zOffset = isMobile ? 1.4 : 0
    return [
      {
        at: 0.0,
        position: new THREE.Vector3(0.25, 0.18, 5.1 + zOffset),
        target: new THREE.Vector3(isMobile ? 0 : 0.25, 0.02, 0),
      },
      {
        at: 0.25,
        position: new THREE.Vector3(-2.15, 0.45, 4.35 + zOffset),
        target: new THREE.Vector3(0.1, 0.05, 0),
      },
      {
        at: 0.5,
        position: new THREE.Vector3(0.0, 2.05, 4.1 + zOffset),
        target: new THREE.Vector3(0.2, 0.05, 0),
      },
      {
        at: 0.75,
        position: new THREE.Vector3(2.2, -0.35, 4.75 + zOffset),
        target: new THREE.Vector3(0.2, 0.0, 0),
      },
      {
        at: 1.0,
        position: new THREE.Vector3(0.0, 0.35, 6.0 + zOffset),
        target: new THREE.Vector3(0.15, -0.08, 0),
      },
    ]
  }, [isMobile])

  const desiredPos = useMemo(() => new THREE.Vector3(), [])
  const desiredTarget = useMemo(() => new THREE.Vector3(), [])
  const currentTarget = useMemo(() => new THREE.Vector3(0.25, 0.02, 0), [])

  useFrame((_, delta) => {
    const t = THREE.MathUtils.clamp(scrollProgressRef.current, 0, 1)

    let prev = keyframes[0]
    let next = keyframes[keyframes.length - 1]
    for (let i = 0; i < keyframes.length - 1; i++) {
      if (t >= keyframes[i].at && t <= keyframes[i + 1].at) {
        prev = keyframes[i]
        next = keyframes[i + 1]
        break
      }
    }

    const span = Math.max(0.0001, next.at - prev.at)
    const localT = THREE.MathUtils.smoothstep((t - prev.at) / span, 0, 1)

    desiredPos.lerpVectors(prev.position, next.position, localT)
    desiredTarget.lerpVectors(prev.target, next.target, localT)

    if (!reducedMotion && !isMobile) {
      desiredPos.x += pointerRef.current.x * 0.28
      desiredPos.y += pointerRef.current.y * 0.18
    }

    const lerpRate = reducedMotion ? 1 : Math.min(1, delta * 4.5)
    camera.position.lerp(desiredPos, lerpRate)
    currentTarget.lerp(desiredTarget, lerpRate)
    camera.lookAt(currentTarget)
  })

  return null
}
