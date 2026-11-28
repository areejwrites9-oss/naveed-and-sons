import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import Lighting from './Lighting.jsx'
import ShowcaseModels from './ShowcaseModels.jsx'
import useDeviceQuality from '../../hooks/useDeviceQuality.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'

/**
 * Interactive 3D product stage with limited-zoom OrbitControls for inspecting
 * PLASTAFIT fittings, sanitary mixers, and safety/cutting tools.
 */
export default function ProductStage3D({ activeCategory }) {
  const quality = useDeviceQuality()
  const reducedMotion = useReducedMotion()

  return (
    <div className="product-stage-3d" data-cursor="drag">
      <Canvas
        shadows
        dpr={quality.dpr}
        camera={{ position: [0.4, 0.9, 3.6], fov: 38, near: 0.1, far: 40 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <Lighting quality={{ ...quality, enableBloom: false }} reducedMotion={reducedMotion} showReflectiveFloor={false} />
          <ShowcaseModels
            activeCategory={activeCategory}
            reducedMotion={reducedMotion}
            segments={quality.segments}
          />
          <ContactShadows
            position={[0, -1.05, 0]}
            opacity={0.6}
            scale={5.5}
            blur={2.2}
            far={3}
            color="#030A1C"
            resolution={quality.isMobile ? 128 : 256}
          />
          <OrbitControls
            makeDefault
            enablePan={false}
            enableZoom
            enableDamping
            dampingFactor={0.08}
            minDistance={2.3}
            maxDistance={5.4}
            minPolarAngle={Math.PI * 0.15}
            maxPolarAngle={Math.PI * 0.56}
          />
        </Suspense>
      </Canvas>
      <div className="stage-hint" aria-hidden="true">
        <span>Drag to orbit · Scroll to zoom</span>
      </div>
    </div>
  )
}
