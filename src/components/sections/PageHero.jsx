import { Link } from 'react-router-dom'
import './PageHero.css'

// Title banner at the top of inner pages (About, Products, Contact)
export default function PageHero({ title, text, image }) {
  const heroStyle = image
    ? {
        backgroundImage: `linear-gradient(rgba(11, 31, 68, 0.78), rgba(11, 31, 68, 0.85)), url(${import.meta.env.BASE_URL}images/${image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : undefined

  return (
    <section className="page-hero" style={heroStyle}>
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{title}</span>
        </nav>
        <h1 className="serif">{title}</h1>
        {text && <p>{text}</p>}
      </div>
    </section>
  )
}
