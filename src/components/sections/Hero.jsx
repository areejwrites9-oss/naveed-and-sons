import Button from '../ui/Button.jsx'
import Icon from '../ui/Icon.jsx'
import Reveal from '../ui/Reveal.jsx'
import { company, whatsappLink } from '../../data/company.js'
import './Hero.css'

export default function Hero({ is3D = false, enableZoom = false, onToggleZoom }) {
  const heroImage = `url(${import.meta.env.BASE_URL}images/hero.jpeg)`

  return (
    <section
      className={`hero${is3D ? ' hero-3d' : ''}`}
      style={is3D ? undefined : { '--hero-img': heroImage }}
    >
      <div className="container hero-layout">
        <div className={`hero-inner${is3D ? ' hero-panel glass-card' : ''}`}>
          <Reveal as="p" className="hero-kicker">
            <span />
            {company.tagline}
          </Reveal>
          <Reveal as="h1" delay={80}>
            Quality pipes, fittings &amp; industrial supply.
          </Reveal>
          <Reveal as="p" delay={160} className="hero-text">
            Building projects with {company.brand} fittings, reliable supply and expert plumbing.
          </Reveal>
          <Reveal delay={240} className="hero-actions">
            <Button to="/products" icon="arrow">
              Explore products
            </Button>
            <Button
              href={whatsappLink('Hello Naveed Sons, I would like a quote.')}
              variant="outline"
              icon="whatsapp"
            >
              Get a quote
            </Button>
          </Reveal>
          <Reveal delay={320} as="ul" className="hero-badges" aria-label="Highlights">
            <li>
              <Icon name="pipe" size={20} />
              UPVC &amp; CPVC fittings
            </li>
            <li>
              <Icon name="clock" size={20} />
              {company.hours}
            </li>
            <li>
              <Icon name="pin" size={20} />
              Korangi, Karachi
            </li>
          </Reveal>
        </div>

        {is3D && (
          <div className="hero-orbit-controls" aria-label="3D view controls">
            <span className="orbit-badge">
              <span className="orbit-dot" aria-hidden="true" />
              Drag anywhere to orbit 3D {company.brand} valve
            </span>
            <button
              type="button"
              className={`orbit-zoom-btn${enableZoom ? ' is-active' : ''}`}
              onClick={onToggleZoom}
              aria-pressed={enableZoom}
            >
              {enableZoom ? 'Scroll Zoom: On' : 'Enable Scroll Zoom'}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
