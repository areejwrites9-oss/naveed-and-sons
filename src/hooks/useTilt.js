import { useCallback, useRef } from 'react'
import useReducedMotion from './useReducedMotion.js'

/**
 * Provides smooth 3D perspective tilt and specular glare coordinates for cards.
 * Respects `prefers-reduced-motion` and touch devices.
 */
export default function useTilt(maxDeg = 7) {
  const ref = useRef(null)
  const reduced = useReducedMotion()

  const onMouseMove = useCallback(
    (e) => {
      if (reduced || !ref.current) return
      const rect = ref.current.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width
      const py = (e.clientY - rect.top) / rect.height
      const rx = (0.5 - py) * maxDeg * 2
      const ry = (px - 0.5) * maxDeg * 2
      ref.current.style.setProperty('--rx', `${rx.toFixed(2)}deg`)
      ref.current.style.setProperty('--ry', `${ry.toFixed(2)}deg`)
      ref.current.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
      ref.current.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
    },
    [maxDeg, reduced]
  )

  const onMouseLeave = useCallback(() => {
    if (!ref.current) return
    ref.current.style.setProperty('--rx', '0deg')
    ref.current.style.setProperty('--ry', '0deg')
    ref.current.style.setProperty('--mx', '50%')
    ref.current.style.setProperty('--my', '50%')
  }, [])

  return { ref, onMouseMove, onMouseLeave }
}
