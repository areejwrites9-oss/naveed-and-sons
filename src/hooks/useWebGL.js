import { useEffect, useState } from 'react'

/**
 * Detects whether the browser can create a WebGL context.
 * Returns `true` if supported, `false` otherwise so the app can fall back cleanly to 2D.
 */
export default function useWebGL() {
  const [supported, setSupported] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      const canvas = document.createElement('canvas')
      return Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext('webgl2') ||
            canvas.getContext('webgl') ||
            canvas.getContext('experimental-webgl'))
      )
    } catch {
      return false
    }
  })

  useEffect(() => {
    // Re-verify on mount in case SSR/initial check differed
    try {
      const canvas = document.createElement('canvas')
      const ctx =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')
      setSupported(Boolean(ctx))
    } catch {
      setSupported(false)
    }
  }, [])

  return supported
}
