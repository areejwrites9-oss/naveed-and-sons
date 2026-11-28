import { Suspense, useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Center, Float, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

/**
 * Optional GLB overrides per product category (`plastafit`, `sanitary`, `safety`).
 * Replace `null` with `${import.meta.env.BASE_URL}models/your-file.glb` to swap any model.
 */
export const SHOWCASE_MODEL_URLS = {
  plastafit: null,
  sanitary: null,
  safety: null,
}

function GLBShowcase({ url }) {
  const { scene } = useGLTF(url, true)
  const copy = useMemo(() => scene.clone(true), [scene])
  return (
    <Center>
      <primitive object={copy} scale={1.35} />
    </Center>
  )
}

function FittingsModel({ segments = 36 }) {
  const mats = useMemo(
    () => ({
      upvc: new THREE.MeshPhysicalMaterial({ color: '#E4EDFF', roughness: 0.25, metalness: 0.08, clearcoat: 0.6 }),
      navy: new THREE.MeshPhysicalMaterial({ color: '#1F5CC4', roughness: 0.22, metalness: 0.35, clearcoat: 0.7 }),
      gold: new THREE.MeshStandardMaterial({ color: '#FFC857', roughness: 0.24, metalness: 0.85 }),
    }),
    []
  )
  useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats])

  return (
    <group scale={0.95} rotation={[0.15, 0.35, 0]}>
      {/* 90-degree Elbow bend */}
      <mesh position={[-0.45, -0.15, 0]} material={mats.navy} castShadow>
        <torusGeometry args={[0.72, 0.28, 24, segments, Math.PI / 2]} />
      </mesh>
      {/* Vertical sleeve */}
      <mesh position={[0.27, 0.35, 0]} material={mats.upvc} castShadow>
        <cylinderGeometry args={[0.31, 0.31, 0.9, segments]} />
      </mesh>
      {/* Brass threaded collar */}
      <mesh position={[0.27, 0.82, 0]} material={mats.gold} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.16, segments]} />
      </mesh>
      {/* Horizontal sleeve */}
      <mesh position={[-0.9, -0.15, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.upvc} castShadow>
        <cylinderGeometry args={[0.31, 0.31, 0.85, segments]} />
      </mesh>
      <mesh position={[-1.32, -0.15, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.gold} castShadow>
        <cylinderGeometry args={[0.35, 0.35, 0.16, segments]} />
      </mesh>
    </group>
  )
}

function SanitaryModel({ segments = 36 }) {
  const mats = useMemo(
    () => ({
      chrome: new THREE.MeshPhysicalMaterial({ color: '#EEF3FC', roughness: 0.12, metalness: 0.94, clearcoat: 0.8 }),
      gold: new THREE.MeshStandardMaterial({ color: '#FFC857', roughness: 0.2, metalness: 0.9 }),
      ceramic: new THREE.MeshPhysicalMaterial({ color: '#FFFFFF', roughness: 0.15, clearcoat: 0.9 }),
    }),
    []
  )
  useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats])

  return (
    <group scale={0.9} position={[0, -0.25, 0]}>
      {/* Basin deck plate */}
      <mesh position={[0, -0.55, 0]} material={mats.ceramic} castShadow receiveShadow>
        <cylinderGeometry args={[1.05, 1.15, 0.18, segments]} />
      </mesh>
      {/* Faucet base collar */}
      <mesh position={[0, -0.35, -0.2]} material={mats.gold} castShadow>
        <cylinderGeometry args={[0.28, 0.32, 0.24, segments]} />
      </mesh>
      {/* Mixer body column */}
      <mesh position={[0, 0.2, -0.2]} material={mats.chrome} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 0.95, segments]} />
      </mesh>
      {/* Curved spout */}
      <mesh position={[0, 0.65, 0.25]} rotation={[0, Math.PI / 2, 0]} material={mats.chrome} castShadow>
        <torusGeometry args={[0.45, 0.095, 18, segments, Math.PI]} />
      </mesh>
      {/* Aerator gold tip */}
      <mesh position={[0, 0.62, 0.7]} material={mats.gold} castShadow>
        <cylinderGeometry args={[0.11, 0.11, 0.12, 24]} />
      </mesh>
      {/* Lever handle */}
      <mesh position={[0, 0.78, -0.1]} rotation={[0.25, 0, 0]} material={mats.gold} castShadow>
        <boxGeometry args={[0.14, 0.08, 0.58]} />
      </mesh>
    </group>
  )
}

function SafetyToolsModel({ segments = 36 }) {
  const mats = useMemo(
    () => ({
      blade: new THREE.MeshPhysicalMaterial({ color: '#C9D9F5', roughness: 0.2, metalness: 0.9 }),
      carbide: new THREE.MeshStandardMaterial({ color: '#FFC857', roughness: 0.25, metalness: 0.85, emissive: '#FFC857', emissiveIntensity: 0.25 }),
      hub: new THREE.MeshStandardMaterial({ color: '#14397F', roughness: 0.35, metalness: 0.7 }),
      helmet: new THREE.MeshPhysicalMaterial({ color: '#FFC857', roughness: 0.22, metalness: 0.15, clearcoat: 0.8 }),
    }),
    []
  )
  useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats])

  const teeth = useMemo(() => Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2), [])

  return (
    <group scale={0.92}>
      {/* Diamond cutting disc */}
      <group position={[0.25, -0.05, 0]} rotation={[0.2, -0.3, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.blade} castShadow>
          <cylinderGeometry args={[0.92, 0.92, 0.05, segments]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={mats.hub} castShadow>
          <cylinderGeometry args={[0.32, 0.32, 0.09, 24]} />
        </mesh>
        {teeth.map((a, idx) => (
          <mesh
            key={idx}
            position={[Math.cos(a) * 0.94, Math.sin(a) * 0.94, 0]}
            rotation={[0, 0, a]}
            material={mats.carbide}
          >
            <boxGeometry args={[0.14, 0.09, 0.06]} />
          </mesh>
        ))}
      </group>

      {/* Safety helmet crown */}
      <group position={[-0.5, 0.15, 0.35]} rotation={[0.15, 0.45, -0.1]}>
        <mesh material={mats.helmet} castShadow>
          <sphereGeometry args={[0.52, segments, 24, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
        </mesh>
        <mesh position={[0, 0.02, 0.1]} rotation={[0.08, 0, 0]} material={mats.helmet} castShadow>
          <cylinderGeometry args={[0.55, 0.62, 0.05, segments]} />
        </mesh>
        <mesh position={[0, 0.48, 0]} material={mats.hub} castShadow>
          <boxGeometry args={[0.12, 0.12, 0.68]} />
        </mesh>
      </group>
    </group>
  )
}

/**
 * Interactive 3D model switcher for the Product Showcase.
 */
export default function ShowcaseModels({ activeCategory = 'plastafit', reducedMotion = false, segments = 36 }) {
  const ref = useRef()

  useFrame((_, delta) => {
    if (!ref.current || reducedMotion) return
    ref.current.rotation.y += delta * 0.42
  })

  const customUrl = SHOWCASE_MODEL_URLS[activeCategory]

  const content = customUrl ? (
    <Suspense fallback={<FittingsModel segments={segments} />}>
      <GLBShowcase url={customUrl} />
    </Suspense>
  ) : activeCategory === 'sanitary' ? (
    <SanitaryModel segments={segments} />
  ) : activeCategory === 'safety' ? (
    <SafetyToolsModel segments={segments} />
  ) : (
    <FittingsModel segments={segments} />
  )

  return (
    <group ref={ref}>
      {reducedMotion ? (
        content
      ) : (
        <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.22}>
          {content}
        </Float>
      )}
    </group>
  )
}
