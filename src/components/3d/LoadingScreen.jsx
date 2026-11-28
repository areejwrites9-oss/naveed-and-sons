import { useEffect, useState } from 'react'
import { company } from '../../data/company.js'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import './LoadingScreen.css'

/**
 * Cinematic loading screen with animated progress bar driven by 3D asset progress
 * and scene readiness, without eagerly bundling Three.js into the initial chunk.
 */
export default function LoadingScreen({ sceneReady, progress = 0, webglSupported }) {
  const reduced = useReducedMotion()
  const [displayProgress, setDisplayProgress] = useState(webglSupported ? 12 : 100)
  const [dismissed, setDismissed] = useState(!webglSupported)

  useEffect(() => {
    if (!webglSupported) {
      setDismissed(true)
      return
    }

    const target = sceneReady ? 100 : Math.max(18, Math.min(92, progress || 45))

    if (reduced) {
      setDisplayProgress(target)
      if (target >= 100) setDismissed(true)
      return
    }

    const timer = window.setInterval(() => {
      setDisplayProgress((prev) => {
        if (prev >= target) return prev
        const step = Math.max(2.5, (target - prev) * 0.28)
        return Math.min(100, prev + step)
      })
    }, 28)

    return () => window.clearInterval(timer)
  }, [progress, sceneReady, webglSupported, reduced])

  useEffect(() => {
    if (displayProgress >= 99.5) {
      const t = window.setTimeout(() => setDismissed(true), reduced ? 0 : 380)
      return () => window.clearTimeout(t)
    }
  }, [displayProgress, reduced])

  // Safety timeout so loading overlay never blocks the site
  useEffect(() => {
    const fallback = window.setTimeout(() => {
      setDisplayProgress(100)
      setDismissed(true)
    }, 2400)
    return () => window.clearTimeout(fallback)
  }, [])

  if (dismissed) return null

  const pct = Math.round(displayProgress)

  return (
    <div
      className={`loader-screen${pct >= 100 ? ' is-done' : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${company.name} 3D experience`}
    >
      <div className="loader-card">
        <div className="loader-brand">
          <img
            src={`${import.meta.env.BASE_URL}images/logo.png`}
            alt={company.name}
            width={46}
            height={46}
          />
          <div>
            <span className="loader-name">{company.name}</span>
            <span className="loader-sub">{company.brand} ·  Industrial Showcase</span>
          </div>
        </div>

        <div className="loader-bar-wrap" aria-hidden="true">
          <div className="loader-bar-fill" style={{ width: `${pct}%` }} />
        </div>

        <div className="loader-meta">
          <span>Preparing precision 3D environment</span>
          <span className="loader-pct">{pct}%</span>
        </div>
      </div>
    </div>
  )
}
