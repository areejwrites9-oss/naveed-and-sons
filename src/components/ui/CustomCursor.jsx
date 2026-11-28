import { useEffect, useRef, useState } from 'react'
import useReducedMotion from '../../hooks/useReducedMotion.js'
import './CustomCursor.css'

/**
 * Precision dual-ring custom cursor for fine-pointer desktop devices.
 * Disabled automatically on touch screens and when prefers-reduced-motion is active.
 */
export default function CustomCursor() {
  const reduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [mode, setMode] = useState('default') // 'default' | 'pointer' | 'drag' | 'hidden'
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (reduced || typeof window === 'undefined' || !window.matchMedia) {
      setEnabled(false)
      return
    }
    const fine = window.matchMedia('(pointer: fine)').matches
    setEnabled(fine)
  }, [reduced])

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-custom-cursor')

    let mouseX = -100
    let mouseY = -100
    let ringX = -100
    let ringY = -100
    let rafId = 0

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`
      }

      const target = e.target
      if (!target || typeof target.closest !== 'function') return
      if (target.closest('iframe, input, textarea, select')) {
        setMode('hidden')
      } else if (target.closest('[data-cursor="drag"]')) {
        setMode('drag')
      } else if (target.closest('a, button, .tilt-card, [role="button"]')) {
        setMode('pointer')
      } else {
        setMode('default')
      }
    }

    const onLeave = () => setMode('hidden')

    const loop = () => {
      ringX += (mouseX - ringX) * 0.18
      ringY += (mouseY - ringY) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`
      }
      rafId = window.requestAnimationFrame(loop)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = window.requestAnimationFrame(loop)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      window.cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <div className={`custom-cursor mode-${mode}`} aria-hidden="true">
      <div ref={ringRef} className="cursor-ring">
        {mode === 'drag' && <span className="cursor-tag">3D</span>}
      </div>
      <div ref={dotRef} className="cursor-dot" />
    </div>
  )
}
