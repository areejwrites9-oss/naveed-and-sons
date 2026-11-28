import { Link } from 'react-router-dom'
import Icon from '../ui/Icon.jsx'
import Button from '../ui/Button.jsx'
import { company, navLinks, whatsappLink } from '../../data/company.js'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <span className="footer-brand">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.png`}
              alt={company.name}
              width={34}
              height={34}
              style={{ objectFit: 'contain' }}
            />
            {company.name}
          </span>
          <p>{company.tagline}. Makers of {company.brand} UPVC and CPVC fittings.</p>
<div className="footer-social">
  <Button href={whatsappLink()} icon="whatsapp" variant="outline">WhatsApp</Button>
  <Button href={`https://mail.google.com/mail/?view=cm&fs=1&to=${company.email}`} icon="gmail" variant="outline">Gmail</Button>
       </div>
        </div>
        <nav aria-label="Footer">
          <h3>Pages</h3>
          <ul>
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>

        <address>
          <h3>Contact</h3>
          <ul>
            <li><Icon name="phone" size={18} /><a href={company.phoneHref}>{company.phone}</a></li>
            <li><Icon name="whatsapp" size={18} /><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">{company.whatsapp}</a></li>      
           <li><Icon name="whatsapp" size={18} /><a href="https://wa.me/923122930901" target="_blank" rel="noopener noreferrer">+923122930901</a></li>
            <li><Icon name="gmail" size={18} /><a href={`mailto:${company.email}`}>{company.email}</a></li>
            <li><Icon name="pin" size={18} /><span>{company.address}</span></li>
            <li><Icon name="clock" size={18} /><span>{company.hours}</span></li>
          </ul>
        </address>
      </div>
      <div className="container footer-bottom">
        &copy; {new Date().getFullYear()} {company.fullName}. {company.brand} is our brand.
      </div>
    </footer>
  )
}