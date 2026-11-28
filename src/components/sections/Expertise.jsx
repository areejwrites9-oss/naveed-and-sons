import Icon from '../ui/Icon.jsx'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import { expertise } from '../../data/content.js'
import './Expertise.css'

// "Our Expertise" grid. Pass showButton={false} to hide the catalogue button.
export default function Expertise({ showButton = true }) {
  return (
    <div className="expertise">
      <Reveal as="h2" className="serif">Our Expertise</Reveal>
      <ul className="expertise-grid">
        {expertise.map((e, i) => (
          <Reveal as="li" delay={i * 70} key={e.title}>
            <span className="expertise-icon"><Icon name={e.icon} size={28} /></span>
            <strong>{e.title}</strong>
            <span className="expertise-text">{e.text}</span>
          </Reveal>
        ))}
      </ul>
      {showButton && <Button to="/products" variant="blue" icon="arrow">View full catalogue</Button>}
    </div>
  )
}
