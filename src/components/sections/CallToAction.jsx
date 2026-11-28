import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import { company, whatsappLink } from '../../data/company.js'
import './CallToAction.css'

export default function CallToAction({
  title = 'Need pipes, fittings or site supplies?',
  text = 'Call, message us on WhatsApp or send an email. We are available 24/7.',
}) {
  return (
    <section className="cta">
      <Reveal className="container cta-inner">
        <div>
          <h2 className="serif">{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-actions">
          <Button href={whatsappLink('Hello Naveed Sons, I would like a quote.')} icon="whatsapp">WhatsApp us</Button>
          <Button href={company.phoneHref} icon="phone" variant="outline">Call now</Button>
        </div>
      </Reveal>
    </section>
  )
}
