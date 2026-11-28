import { useState } from 'react'
import PageHero from '../components/sections/PageHero.jsx'
import Icon from '../components/ui/Icon.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { company, whatsappLink, mapEmbedUrl, mapOpenUrl } from '../data/company.js'
import './Contact.css'


const info = [
  { icon: 'phone', label: 'Phone', value: company.phone, href: company.phoneHref },
  { icon: 'whatsapp', label: 'WhatsApp', value: company.whatsapp, href: whatsappLink() },
  { icon: 'gmail', label: 'Email', value: company.email, href: `mailto:${company.email}` },
  { icon: 'pin', label: 'Location', value: company.address, href: mapOpenUrl },
  { icon: 'clock', label: 'Hours', value: company.hours },
]

export default function Contact() {
  usePageTitle('Contact')
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.message.trim()) next.message = 'Please write a short message.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const text = () =>
    `Hello Naveed Sons, I'm ${form.name.trim()}${form.phone.trim() ? ` (${form.phone.trim()})` : ''}.\n\n${form.message.trim()}`

  // No server needed: the message opens in WhatsApp or the email app, ready to send.
  const sendWhatsApp = (e) => {
    e.preventDefault()
    if (validate()) window.open(whatsappLink(text()), '_blank', 'noopener')
  }
  const sendEmail = () => {
  if (validate()) {
    const subject = encodeURIComponent(`Enquiry from ${form.name.trim()}`)
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${company.email}&su=${subject}&body=${encodeURIComponent(text())}`,
      '_blank',
      'noopener,noreferrer'
    )
  }
}
  return (
    <>
      <PageHero
  title="Contact Us"
  text="Available 24/7. Call, message on WhatsApp or write to us and we will get back to you."
  image="contactus.jpeg"
/>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2 className="serif">Get in touch</h2>
            <p className="contact-people">{company.owners.map((o) => o.name).join(' & ')}</p>
            <ul>
              {info.map((i, n) => (
                <Reveal as="li" delay={n * 70} key={i.label}>
                  <span className="contact-icon"><Icon name={i.icon} size={22} /></span>
                  <div>
                    <span className="contact-label">{i.label}</span>
                    {i.href ? (
                      <a href={i.href} {...(i.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{i.value}</a>
                    ) : (
                      <span>{i.value}</span>
                    )}
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal as="form" className="contact-form" onSubmit={sendWhatsApp} noValidate>
            <h2 className="serif">Send a message</h2>

            <div className="field">
              <label htmlFor="c-name">Your name</label>
              <input id="c-name" value={form.name} onChange={set('name')} autoComplete="name"
                aria-invalid={!!errors.name} aria-describedby={errors.name ? 'c-name-err' : undefined} />
              {errors.name && <span id="c-name-err" className="error" role="alert">{errors.name}</span>}
            </div>

            <div className="field">
              <label htmlFor="c-phone">Phone (optional)</label>
              <input id="c-phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" />
            </div>

            <div className="field">
              <label htmlFor="c-msg">Message</label>
              <textarea id="c-msg" rows="5" value={form.message} onChange={set('message')}
                placeholder="What do you need? Item, size and quantity help us reply faster."
                aria-invalid={!!errors.message} aria-describedby={errors.message ? 'c-msg-err' : undefined} />
              {errors.message && <span id="c-msg-err" className="error" role="alert">{errors.message}</span>}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary"><Icon name="whatsapp" size={18} strokeWidth={2} />Send on WhatsApp</button>
              <button type="button" className="btn btn-outline" onClick={sendEmail}><Icon name="mail" size={18} strokeWidth={2} />Send by email</button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="map">
        <iframe title="Naveed Sons Enterprises location on Google Maps" src={mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  )
}
