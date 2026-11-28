import { Suspense, useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Center, Float, useGLTF } from '@react-three/drei'
import * as THREE from 'three'

/**
 * ============================================================================
 * HOW TO SWAP THE HERO 3D MODEL
 * ============================================================================
 * 1. Place your compressed `.glb` file in `public/models/` (e.g. `public/models/hero.glb`).
 *    (Tip: Compress with `npx gltf-transform optimize input.glb public/models/hero.glb --compress draco`)
 * 2. Set `HERO_MODEL_URL` below to `${import.meta.env.BASE_URL}models/hero.glb`.
 * 3. Leave `HERO_MODEL_URL = null` to use the built-in procedural PLASTAFIT
 *    UPVC/CPVC Industrial Valve & Pipe Manifold 3D assembly.
 * ============================================================================
 */
export const HERO_MODEL_URL = null

// Configure Draco decoder for compressed GLB models
useGLTF.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/')

function GLBAsset({ url, scale = 1 }) {
  const { scene } = useGLTF(url, true)
  const cloned = useMemo(() => {
    const copy = scene.clone(true)
    copy.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
    return copy
  }, [scene])

  useEffect(() => {
    return () => {
      cloned.traverse((child) => {
        if (child.isMesh) {
          child.geometry?.dispose()
        }
      })
    }
  }, [cloned])

  return (
    <Center>
      <primitive object={cloned} scale={scale} />
    </Center>
  )
}

/**
 * Bolt ring helper around pipe flanges.
 */
function FlangeBolts({ radius = 0.72, count = 8, xOffset = 0, rotationZ = 0, brassMat }) {
  const angles = useMemo(
    () => Array.from({ length: count }, (_, i) => (i / count) * Math.PI * 2),
    [count]
  )
  return (
    <group position={[xOffset, 0, 0]} rotation={[0, 0, rotationZ]}>
      {angles.map((a, idx) => (
        <mesh
          key={idx}
          position={[0, Math.cos(a) * radius, Math.sin(a) * radius]}
          rotation={[0, 0, Math.PI / 2]}
          material={brassMat}
          castShadow
        >
          <cylinderGeometry args={[0.055, 0.055, 0.14, 6]} />
        </mesh>
      ))}
    </group>
  )
}

/**
 * Procedural PLASTAFIT UPVC / CPVC Multi-Port Valve & Flanged Pipe Assembly.
 */
function ProceduralPlastafitAssembly({ segments = 40 }) {
  const materials = useMemo(() => {
    const upvcBody = new THREE.MeshPhysicalMaterial({
      color: '#174299',
      roughness: 0.24,
      metalness: 0.25,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18,
    })
    const cpvcPipe = new THREE.MeshPhysicalMaterial({
      color: '#DCE7FA',
      roughness: 0.28,
      metalness: 0.08,
      clearcoat: 0.45,
      clearcoatRoughness: 0.22,
    })
    const brass = new THREE.MeshStandardMaterial({
      color: '#FFC857',
      roughness: 0.22,
      metalness: 0.88,
    })
    const darkSteel = new THREE.MeshStandardMaterial({
      color: '#0B1F4D',
      roughness: 0.35,
      metalness: 0.75,
    })
    const glowAccent = new THREE.MeshStandardMaterial({
      color: '#FFC857',
      emissive: '#FFC857',
      emissiveIntensity: 1.5,
      roughness: 0.2,
    })
    const glowBlue = new THREE.MeshStandardMaterial({
      color: '#4C86EA',
      emissive: '#2A6FDB',
      emissiveIntensity: 1.4,
      roughness: 0.2,
    })
    return { upvcBody, cpvcPipe, brass, darkSteel, glowAccent, glowBlue }
  }, [])

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((m) => m.dispose())
    }
  }, [materials])

  const spokeAngles = [0, Math.PI / 3, (Math.PI * 2) / 3]

  return (
    <group scale={0.95} position={[0, 0.05, 0]}>
      {/* Main horizontal UPVC manifold pipe */}
      <mesh rotation={[0, 0, Math.PI / 2]} material={materials.upvcBody} castShadow receiveShadow>
        <cylinderGeometry args={[0.52, 0.52, 2.9, segments]} />
      </mesh>

      {/* Inner CPVC pipe extensions */}
      <mesh rotation={[0, 0, Math.PI / 2]} material={materials.cpvcPipe} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.38, 3.45, segments]} />
      </mesh>

      {/* Central reinforced valve chamber */}
      <mesh material={materials.upvcBody} castShadow receiveShadow>
        <sphereGeometry args={[0.72, segments, segments]} />
      </mesh>

      {/* Left & Right heavy collars / flanges */}
      {[-1.12, 1.12].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]} material={materials.darkSteel} castShadow receiveShadow>
            <cylinderGeometry args={[0.84, 0.84, 0.16, segments]} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} position={[x > 0 ? 0.14 : -0.14, 0, 0]} material={materials.brass} castShadow>
            <cylinderGeometry args={[0.58, 0.58, 0.12, segments]} />
          </mesh>
          <FlangeBolts radius={0.7} count={8} brassMat={materials.brass} />
        </group>
      ))}

      {/* Glowing precision telemetry collar rings */}
      {[-0.68, 0.68].map((x) => (
        <mesh key={x} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={materials.glowBlue}>
          <torusGeometry args={[0.54, 0.022, 12, segments]} />
        </mesh>
      ))}

      {/* Vertical Tee Branch & Bonnet */}
      <mesh position={[0, 0.65, 0]} material={materials.upvcBody} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.48, 1.05, segments]} />
      </mesh>
      <mesh position={[0, 1.12, 0]} material={materials.brass} castShadow>
        <cylinderGeometry args={[0.5, 0.5, 0.14, segments]} />
      </mesh>
      <mesh position={[0, 1.38, 0]} material={materials.darkSteel} castShadow>
        <cylinderGeometry args={[0.14, 0.18, 0.45, 24]} />
      </mesh>

      {/* Top Precision Handwheel */}
      <group position={[0, 1.62, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.brass} castShadow>
          <torusGeometry args={[0.62, 0.075, 18, segments]} />
        </mesh>
        <mesh material={materials.glowAccent}>
          <cylinderGeometry args={[0.16, 0.16, 0.12, 24]} />
        </mesh>
        {spokeAngles.map((a, idx) => (
          <mesh key={idx} rotation={[0, a, Math.PI / 2]} material={materials.brass} castShadow>
            <cylinderGeometry args={[0.045, 0.045, 1.22, 12]} />
          </mesh>
        ))}
      </group>

      {/* Bottom vertical Tee outlet + base flange */}
      <mesh position={[0, -0.68, 0]} material={materials.cpvcPipe} castShadow receiveShadow>
        <cylinderGeometry args={[0.38, 0.42, 0.95, segments]} />
      </mesh>
      <mesh position={[0, -1.14, 0]} material={materials.darkSteel} castShadow>
        <cylinderGeometry args={[0.66, 0.66, 0.14, segments]} />
      </mesh>
      <mesh position={[0, -1.21, 0]} rotation={[Math.PI / 2, 0, 0]} material={materials.glowAccent}>
        <torusGeometry args={[0.56, 0.018, 12, segments]} />
      </mesh>

      {/* Side Industrial Pressure Gauge */}
      <group position={[0.48, 0.68, 0.42]} rotation={[0.2, 0.65, -0.25]}>
        <mesh rotation={[Math.PI / 2, 0, 0]} material={materials.brass} castShadow>
          <cylinderGeometry args={[0.07, 0.07, 0.35, 16]} />
        </mesh>
        <mesh position={[0, 0, 0.2]} rotation={[Math.PI / 2, 0, 0]} material={materials.darkSteel} castShadow>
          <cylinderGeometry args={[0.28, 0.28, 0.12, 28]} />
        </mesh>
        <mesh position={[0, 0, 0.265]} rotation={[Math.PI / 2, 0, 0]} material={materials.cpvcPipe}>
          <cylinderGeometry args={[0.23, 0.23, 0.02, 28]} />
        </mesh>
        <mesh position={[0.04, 0.05, 0.28]} rotation={[0, 0, -0.7]} material={materials.glowAccent}>
          <boxGeometry args={[0.025, 0.16, 0.015]} />
        </mesh>
      </group>
    </group>
  )
}

/**
 * Main Hero 3D Model wrapper with auto-rotation, optional GLB loading, and Float motion.
 */
export default function Model({
  modelUrl = HERO_MODEL_URL,
  autoRotate = true,
  reducedMotion = false,
  segments = 40,
  isInteracting = false,
  position = [0, 0, 0],
}) {
  const groupRef = useRef()

  useFrame((_, delta) => {
    if (!groupRef.current || reducedMotion || !autoRotate || isInteracting) return
    groupRef.current.rotation.y += delta * 0.32
  })

  const inner = modelUrl ? (
    <Suspense fallback={<ProceduralPlastafitAssembly segments={segments} />}>
      <GLBAsset url={modelUrl} scale={1.4} />
    </Suspense>
  ) : (
    <ProceduralPlastafitAssembly segments={segments} />
  )

  return (
    <group ref={groupRef} position={position}>
      {reducedMotion ? (
        inner
      ) : (
        <Float speed={1.5} rotationIntensity={0.14} floatIntensity={0.28}>
          {inner}
        </Float>
      )}
    </group>
  )
}
