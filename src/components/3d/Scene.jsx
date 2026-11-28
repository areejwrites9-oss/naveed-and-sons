import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, useProgress } from '@react-three/drei'
import * as THREE from 'three'
import Lighting from './Lighting.jsx'
import Model from './Model.jsx'
import useDeviceQuality from '../../hooks/useDeviceQuality.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'

function ProgressBridge({ onProgress }) {
  const { progress } = useProgress()
  useEffect(() => {
    onProgress?.(progress)
  }, [progress, onProgress])
  return null
}

// Keyframe camera waypoints along the Home page scroll journey
const DESKTOP_WAYPOINTS = [
  { pos: [0.3, 0.75, 6.2], target: [-1.15, 0.05, 0] }, // Hero: object shifted right of headline
  { pos: [-1.6, 1.15, 5.4], target: [0.25, 0.0, 0] }, // Services: sweeping around flange
  { pos: [2.2, 0.7, 5.1], target: [0.85, 0.05, 0] }, // About/Expertise: resting beside content
  { pos: [0.2, 1.5, 5.6], target: [-0.4, -0.05, 0] }, // Featured products: elevated angle
  { pos: [-0.8, 0.95, 6.7], target: [0.2, 0.1, 0] }, // Clients & CTA: wide closing shot
]

const MOBILE_WAYPOINTS = [
  { pos: [0, 0.9, 7.2], target: [0, -0.25, 0] },
  { pos: [-0.8, 1.1, 6.8], target: [0, 0, 0] },
  { pos: [1.0, 0.9, 6.8], target: [0, 0, 0] },
  { pos: [0, 1.3, 7.0], target: [0, 0, 0] },
  { pos: [0, 1.0, 7.4], target: [0, 0, 0] },
]

function sampleWaypoints(waypoints, t, outPos, outTarget) {
  const clamped = Math.max(0, Math.min(1, t))
  const total = waypoints.length - 1
  const scaled = clamped * total
  const idx = Math.min(total - 1, Math.floor(scaled))
  const localT = scaled - idx
  const smooth = localT * localT * (3 - 2 * localT)

  const a = waypoints[idx]
  const b = waypoints[idx + 1]
  outPos.set(
    THREE.MathUtils.lerp(a.pos[0], b.pos[0], smooth),
    THREE.MathUtils.lerp(a.pos[1], b.pos[1], smooth),
    THREE.MathUtils.lerp(a.pos[2], b.pos[2], smooth)
  )
  outTarget.set(
    THREE.MathUtils.lerp(a.target[0], b.target[0], smooth),
    THREE.MathUtils.lerp(a.target[1], b.target[1], smooth),
    THREE.MathUtils.lerp(a.target[2], b.target[2], smooth)
  )
}

function CameraRig({ scrollProgressRef, isMobile, reducedMotion, isInteracting, controlsRef }) {
  const { camera } = useThree()
  const desiredPos = useRef(new THREE.Vector3(0.3, 0.75, 6.2))
  const desiredTarget = useRef(new THREE.Vector3(-1.15, 0.05, 0))
  const lookVec = useRef(new THREE.Vector3(-1.15, 0.05, 0))

  useFrame((_, delta) => {
    const waypoints = isMobile ? MOBILE_WAYPOINTS : DESKTOP_WAYPOINTS
    const progress = reducedMotion ? 0 : scrollProgressRef?.current ?? 0
    sampleWaypoints(waypoints, progress, desiredPos.current, desiredTarget.current)

    // When user is actively dragging OrbitControls, let OrbitControls own the camera
    if (isInteracting) return

    const step = reducedMotion ? 1 : 1 - Math.exp(-delta * 4.5)
    camera.position.lerp(desiredPos.current, step)
    lookVec.current.lerp(desiredTarget.current, step)

    if (controlsRef.current) {
      controlsRef.current.target.copy(lookVec.current)
      controlsRef.current.update()
    } else {
      camera.lookAt(lookVec.current)
    }
  })

  return null
}

/**
 * Full-screen 3D Canvas scene with scroll-driven camera glide, limited OrbitControls,
 * studio HDRI lighting, reflective floor, and ready callback for the loading screen.
 */
export default function Scene({
  scrollProgressRef,
  interactive = true,
  enableZoom = false,
  onReady,
  onProgress,
  className = '',
}) {
  const quality = useDeviceQuality()
  const reducedMotion = useReducedMotion()
  const [isInteracting, setIsInteracting] = useState(false)
  const controlsRef = useRef()

  useEffect(() => {
    // Notify parent once canvas mounts cleanly
    const t = window.setTimeout(() => onReady?.(), 150)
    return () => window.clearTimeout(t)
  }, [onReady])

  return (
    <div className={`scene-canvas-wrap ${className}`.trim()} aria-hidden="true">
      <ProgressBridge onProgress={onProgress} />
      <Canvas
        shadows
        dpr={quality.dpr}
        camera={{ position: [0.3, 0.75, 6.2], fov: quality.isMobile ? 48 : 40, near: 0.1, far: 60 }}
        gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
        onCreated={() => onReady?.()}
      >
        <Suspense fallback={null}>
          <Lighting quality={quality} reducedMotion={reducedMotion} showReflectiveFloor />

          <Model
            autoRotate={!reducedMotion}
            reducedMotion={reducedMotion}
            segments={quality.segments}
            isInteracting={isInteracting}
            position={[0, 0.05, 0]}
          />

          <CameraRig
            scrollProgressRef={scrollProgressRef}
            isMobile={quality.isMobile}
            reducedMotion={reducedMotion}
            isInteracting={isInteracting}
            controlsRef={controlsRef}
          />

          {interactive && (
            <OrbitControls
              ref={controlsRef}
              makeDefault
              enablePan={false}
              enableZoom={enableZoom}
              enableDamping
              dampingFactor={0.07}
              minDistance={3.8}
              maxDistance={8.4}
              minPolarAngle={Math.PI * 0.2}
              maxPolarAngle={Math.PI * 0.48}
              onStart={() => setIsInteracting(true)}
              onEnd={() => setIsInteracting(false)}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  )
}
