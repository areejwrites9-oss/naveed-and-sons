import Reveal from './Reveal.jsx'
import './SectionHeading.css'

export default function SectionHeading({ eyebrow, title, text, center = false, light = false }) {
  return (
    <Reveal className={`section-heading${center ? ' is-center' : ''}${light ? ' on-light' : ''}`}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="serif">{title}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  )
}
