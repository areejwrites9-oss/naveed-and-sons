import { useEffect, useState } from 'react'

/**
 * Computes responsive 3D rendering quality settings.
 * Scales down DPR, shadows, reflections, and post-processing on mobile or low-core devices.
 */
export default function useDeviceQuality() {
  const getQuality = () => {
    if (typeof window === 'undefined') {
      return { isMobile: false, dpr: [1, 2], enableBloom: true, reflectorRes: 512, shadowSize: 1024 }
    }
    const isNarrow = window.innerWidth < 820
    const isCoarse = window.matchMedia?.('(pointer: coarse)').matches ?? false
    const lowCores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4
    const isMobile = isNarrow || isCoarse
    const lowPower = isMobile || lowCores

    return {
      isMobile,
      lowPower,
      dpr: isMobile ? [1, 1.25] : [1, 2],
      enableBloom: !isMobile,
      enableReflector: !isMobile,
      reflectorRes: lowPower ? 256 : 512,
      shadowSize: isMobile ? 512 : 1024,
      segments: isMobile ? 24 : 48,
    }
  }

  const [quality, setQuality] = useState(getQuality)

  useEffect(() => {
    const onResize = () => setQuality(getQuality())
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return quality
}
