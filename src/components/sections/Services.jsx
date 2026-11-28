import Img from '../ui/Img.jsx'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import useTilt from '../../hooks/useTilt.js'
import { services } from '../../data/content.js'
import './Services.css'

function ServiceCard({ s, i }) {
  const tilt = useTilt(6)

  return (
    <Reveal as="article" delay={i * 120} className="service-card glass-card tilt-card">
      <div
        className="service-card-inner"
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
      >
        <div className="service-img">
          <Img name={s.image} alt={s.alt} />
        </div>
        <div className="service-body">
          <h2>{s.title}</h2>
          <p>{s.text}</p>
          <Button to={s.to} variant="light">
            Discover more
          </Button>
        </div>
      </div>
    </Reveal>
  )
}

// Three glassmorphic tilt cards that overlap the bottom of the hero
export default function Services() {
  return (
    <section className="container services scroll-panel" aria-label="Our services">
      {services.map((s, i) => (
        <ServiceCard key={s.title} s={s} i={i} />
      ))}
    </section>
  )
}
