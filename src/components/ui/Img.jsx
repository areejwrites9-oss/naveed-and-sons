import { useState } from 'react'

// Picture from public/images. If the file is missing the image hides itself and
// the gradient behind it shows, so an empty slot never looks broken.
export default function Img({ name, alt, className = '' }) {
  const [missing, setMissing] = useState(false)
  if (missing) return null
  return (
    <img
      className={className}
      src={`${import.meta.env.BASE_URL}images/${name}`}
      alt={alt}
      loading="lazy"
      onError={() => setMissing(true)}
    />
  )
}
