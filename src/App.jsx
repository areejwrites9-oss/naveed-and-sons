import { useCallback, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/layout/Navbar.jsx'
import Footer from './components/layout/Footer.jsx'
import ScrollToTop from './components/layout/ScrollToTop.jsx'
import LoadingScreen from './components/3d/LoadingScreen.jsx'
import CustomCursor from './components/ui/CustomCursor.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Products from './pages/Products.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import useLenis from './hooks/useLenis.js'
import useWebGL from './hooks/useWebGL.js'
import './App.css'

export default function App() {
  useLenis()
  const webglSupported = useWebGL()
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [sceneReady, setSceneReady] = useState(false)
  const [loadProgress, setLoadProgress] = useState(0)

  const handleSceneReady = useCallback(() => {
    setSceneReady(true)
  }, [])

  return (
    <>
      <LoadingScreen
        sceneReady={sceneReady || !isHome}
        progress={loadProgress}
        webglSupported={webglSupported}
      />
      <CustomCursor />
      <a className="skip-link" href="#content">Skip to content</a>
      <ScrollToTop />
      <Navbar />
      <main id="content">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                webglSupported={webglSupported}
                onSceneReady={handleSceneReady}
                onSceneProgress={setLoadProgress}
              />
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products webglSupported={webglSupported} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
