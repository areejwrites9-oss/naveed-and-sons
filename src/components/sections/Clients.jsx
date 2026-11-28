import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import { clients } from '../../data/company.js'
import './Clients.css'

export default function Clients() {
  return (
    <section className="section clients" aria-labelledby="clients-title">
      <div className="container clients-inner scroll-panel">
        <SectionHeading
          center
          eyebrow="Our clients"
          title="We believe in long-term relationships"
          text="Customer satisfaction is our first priority."
        />
        <ul className="clients-grid">
          {clients.map((c, i) => (
            <Reveal as="li" delay={i * 100} key={c} className="glass-card">
              {c}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
