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
    const zOffset = isMobile ? 1.55 : 0
    return [
      {
        at: 0.0,
        position: new THREE.Vector3(0.0, 0.16, 5.6 + zOffset),
        target: new THREE.Vector3(isMobile ? 0.0 : 0.05, isMobile ? 0.15 : 0.02, 0),
      },
      {
        at: 0.25,
        position: new THREE.Vector3(-1.45, 0.42, 4.9 + zOffset),
        target: new THREE.Vector3(isMobile ? 0.0 : 0.45, 0.05, 0),
      },
      {
        at: 0.5,
        position: new THREE.Vector3(0.25, 1.95, 4.65 + zOffset),
        target: new THREE.Vector3(isMobile ? 0.0 : 0.55, 0.05, 0),
      },
      {
        at: 0.75,
        position: new THREE.Vector3(2.25, -0.28, 5.05 + zOffset),
        target: new THREE.Vector3(isMobile ? 0.0 : 0.55, 0.0, 0),
      },
      {
        at: 1.0,
        position: new THREE.Vector3(0.2, 0.35, 6.2 + zOffset),
        target: new THREE.Vector3(isMobile ? 0.0 : 0.45, -0.05, 0),
      },
    ]
  }, [isMobile])

  const desiredPos = useMemo(() => new THREE.Vector3(), [])
  const desiredTarget = useMemo(() => new THREE.Vector3(), [])
  const currentTarget = useMemo(
    () => new THREE.Vector3(isMobile ? 0.0 : 0.05, isMobile ? 0.15 : 0.02, 0),
    [isMobile],
  )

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
      desiredPos.x += pointerRef.current.x * 0.32
      desiredPos.y += pointerRef.current.y * 0.22
    }

    const lerpRate = reducedMotion ? 1 : Math.min(1, delta * 4.5)
    camera.position.lerp(desiredPos, lerpRate)
    currentTarget.lerp(desiredTarget, lerpRate)
    camera.lookAt(currentTarget)
  })

  return null
}
