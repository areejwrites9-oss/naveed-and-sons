import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from '../components/sections/Hero.jsx'
import Services from '../components/sections/Services.jsx'
import AboutIntro from '../components/sections/AboutIntro.jsx'
import Expertise from '../components/sections/Expertise.jsx'
import FeaturedProducts from '../components/sections/FeaturedProducts.jsx'
import Clients from '../components/sections/Clients.jsx'
import CallToAction from '../components/sections/CallToAction.jsx'
import WebGLErrorBoundary from '../components/3d/WebGLErrorBoundary.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import useReducedMotion from '../hooks/useReducedMotion.js'
import './Home.css'

gsap.registerPlugin(ScrollTrigger)

const Scene = lazy(() => import('../components/3d/Scene.jsx'))

export default function Home({ webglSupported = false, onSceneReady, onSceneProgress }) {
  usePageTitle()
  const homeRef = useRef(null)
  const scrollProgressRef = useRef(0)
  const reducedMotion = useReducedMotion()
  const [enableZoom, setEnableZoom] = useState(false)
  const [sceneFailed, setSceneFailed] = useState(false)

  const show3D = webglSupported && !sceneFailed

  useEffect(() => {
    if (!show3D || reducedMotion || !homeRef.current) return

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: homeRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress
        },
      })

      gsap.utils.toArray('.scroll-panel').forEach((panel) => {
        gsap.fromTo(
          panel,
          { opacity: 0.25, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: panel,
              start: 'top 84%',
              end: 'top 45%',
              scrub: 0.35,
            },
          }
        )
      })
    }, homeRef)

    return () => ctx.revert()
  }, [show3D, reducedMotion])

  return (
    <div ref={homeRef} className={`home-root${show3D ? ' is-3d' : ''}`}>
      {show3D && (
        <div className="home-3d-backdrop" data-cursor="drag">
          <WebGLErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <Scene
                scrollProgressRef={scrollProgressRef}
                interactive
                enableZoom={enableZoom}
                onProgress={onSceneProgress}
                onReady={() => {
                  onSceneReady?.()
                }}
              />
            </Suspense>
          </WebGLErrorBoundary>
          <div className="home-3d-vignette" aria-hidden="true" />
        </div>
      )}

      <div className="home-foreground">
        <Hero
          is3D={show3D}
          enableZoom={enableZoom}
          onToggleZoom={() => setEnableZoom((z) => !z)}
        />

        <Services />

        <section className="home-about-band" style={{ marginTop: 72 }}>
          <div className="container">
            <div className="band-light split home-about-glass scroll-panel">
              <AboutIntro />
              <Expertise />
            </div>
          </div>
        </section>

        <FeaturedProducts webglSupported={show3D} onWebGLError={() => setSceneFailed(true)} />
        <Clients />
        <CallToAction />
      </div>
    </div>
  )
}
