import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Icon from '../ui/Icon.jsx'
import Button from '../ui/Button.jsx'
import useScrolled from '../../hooks/useScrolled.js'
import { company, navLinks, whatsappLink } from '../../data/company.js'
import './Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const { pathname } = useLocation()

  // close the mobile menu when the page changes
  useEffect(() => setOpen(false), [pathname])

  // close with the Escape key
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`navbar${scrolled || open ? ' is-solid' : ''}`}>
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand" aria-label={`${company.fullName} home`}>
          <img
            src={`${import.meta.env.BASE_URL}images/logo.png`}
            alt={company.name}
            width={34}
            height={34}
            style={{ objectFit: 'contain' }}
          />
          <span>{company.name}</span>
        </Link>

        <button
          className="navbar-toggle"
          aria-expanded={open}
          aria-controls="main-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? 'close' : 'menu'} size={26} strokeWidth={2} />
        </button>

        <nav id="main-menu" className={`navbar-menu${open ? ' is-open' : ''}`} aria-label="Main">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {l.label}
            </NavLink>
          ))}
          <Button
            href={whatsappLink('Hello Naveed Sons Enterprises, I would like to ask about your products.')}
            icon="whatsapp"
          >
            WhatsApp us
          </Button>
        </nav>
      </div>
    </header>
  )
}