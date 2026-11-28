import Img from '../ui/Img.jsx'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import { aboutText } from '../../data/content.js'
import './AboutIntro.css'

// Short "About Us" block for the home page (picture + paragraph)
export default function AboutIntro() {
  return (
    <Reveal className="about-intro">
      <h2 className="serif">About Us</h2>
      <div className="about-intro-img"><Img name="dokan.png" alt="Naveed Sons Enterprises workshop and warehouse" /></div>
      <p>{aboutText}</p>
      <Button to="/about" variant="outline-dark">Read our story</Button>
    </Reveal>
  )
}
