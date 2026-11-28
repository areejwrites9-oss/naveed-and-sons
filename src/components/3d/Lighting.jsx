import { Environment, Lightformer, ContactShadows, MeshReflectorMaterial } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

/**
 * Studio HDRI lighting using procedural Lightformers (zero external HDRI network calls),
 * soft shadows, reflective industrial floor, and subtle bloom.
 */
export default function Lighting({ quality, reducedMotion, showReflectiveFloor = true }) {
  const { shadowSize, enableReflector, reflectorRes, enableBloom } = quality

  return (
    <>
      <color attach="background" args={['#07163A']} />
      <fog attach="fog" args={['#07163A', 9, 24]} />

      {/* Ambient & hemisphere base */}
      <ambientLight intensity={0.38} color="#9CC3FF" />
      <hemisphereLight args={['#4C86EA', '#07163A', 0.45]} />

      {/* Key directional light with soft shadows */}
      <directionalLight
        position={[5.5, 8.5, 5.5]}
        intensity={2.1}
        color="#F8FAFF"
        castShadow
        shadow-mapSize-width={shadowSize}
        shadow-mapSize-height={shadowSize}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
        shadow-bias={-0.0004}
      />

      {/* Brand gold rim light */}
      <spotLight
        position={[-6, 4.5, -4]}
        angle={0.55}
        penumbra={0.9}
        intensity={18}
        distance={22}
        color="#FFC857"
      />

      {/* Cool engineering blue fill */}
      <pointLight position={[4, -0.2, -4]} intensity={6} distance={14} color="#2A6FDB" />

      {/* Procedural Studio HDRI Environment */}
      <Environment resolution={256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0.6]}>
          <Lightformer
            form="rect"
            intensity={2.8}
            color="#FFFFFF"
            scale={[10, 4, 1]}
            position={[0, 6, -4]}
          />
          <Lightformer
            form="rect"
            intensity={1.9}
            color="#4C86EA"
            scale={[8, 3, 1]}
            position={[-6, 2, 2]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="ring"
            intensity={2.4}
            color="#FFC857"
            scale={3.5}
            position={[5, 3, -3]}
            target={[0, 0, 0]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#1F5CC4"
            scale={[14, 14, 1]}
            position={[0, -5, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
          />
        </group>
      </Environment>

      {/* Reflective industrial floor */}
      {showReflectiveFloor && (
        <>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.68, 0]} receiveShadow>
            <planeGeometry args={[40, 40]} />
            {enableReflector ? (
              <MeshReflectorMaterial
                blur={[260, 80]}
                resolution={reflectorRes}
                mixBlur={0.88}
                mixStrength={18}
                roughness={0.42}
                depthScale={1.1}
                minDepthThreshold={0.4}
                maxDepthThreshold={1.4}
                color="#08183D"
                metalness={0.65}
                mirror={0.38}
              />
            ) : (
              <meshStandardMaterial color="#08183D" roughness={0.35} metalness={0.6} />
            )}
          </mesh>

          <ContactShadows
            position={[0, -1.66, 0]}
            opacity={0.55}
            scale={10}
            blur={2.2}
            far={4}
            color="#030A1C"
            resolution={quality.isMobile ? 256 : 512}
          />
        </>
      )}

      {/* Subtle cinematic bloom on desktop */}
      {enableBloom && !reducedMotion && (
        <EffectComposer multisampling={0}>
          <Bloom
            mipmapBlur
            luminanceThreshold={0.92}
            luminanceSmoothing={0.28}
            intensity={0.38}
          />
        </EffectComposer>
      )}
    </>
  )
}
