import { Suspense, lazy, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHero from '../components/sections/PageHero.jsx'
import CallToAction from '../components/sections/CallToAction.jsx'
import Icon from '../components/ui/Icon.jsx'
import Button from '../components/ui/Button.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import WebGLErrorBoundary from '../components/3d/WebGLErrorBoundary.jsx'
import usePageTitle from '../hooks/usePageTitle.js'
import { categories } from '../data/products.js'
import { featuredProducts } from '../data/content.js'
import { whatsappLink } from '../data/company.js'
import './Products.css'

const ProductStage3D = lazy(() => import('../components/3d/ProductStage3D.jsx'))

export default function Products({ webglSupported = false }) {
  usePageTitle('Products')
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState('')
  const active = params.get('cat') || 'all'
  const [previewCat, setPreviewCat] = useState('plastafit')

  const pick = (id) => {
    setParams(id === 'all' ? {} : { cat: id })
    if (featuredProducts.some((p) => p.cat === id)) {
      setPreviewCat(id)
    }
  }

  // categories (and their items) that match the chosen tab and the search box
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return categories
      .filter((c) => active === 'all' || c.id === active)
      .map((c) => ({
        ...c,
        items: q ? c.items.filter((i) => i.toLowerCase().includes(q) || c.title.toLowerCase().includes(q)) : c.items,
      }))
      .filter((c) => c.items.length > 0)
  }, [active, query])

  const activeStageCat = featuredProducts.some((p) => p.cat === active) ? active : previewCat

  return (
    <>
      <PageHero
        title="Our Products"
        text="Everything for building, plumbing and industry in one place. Search the catalogue or pick a category."
        image="bathroom2.jpeg"
      />

      <section className="section products">
        <div className="container">
          {webglSupported && (
            <div className="products-3d-banner glass-card">
              <div className="products-3d-viewport">
                <WebGLErrorBoundary fallback={null}>
                  <Suspense fallback={<div className="stage-loading">Loading 3D inspector…</div>}>
                    <ProductStage3D activeCategory={activeStageCat} />
                  </Suspense>
                </WebGLErrorBoundary>
              </div>
              <div className="products-3d-copy">
                <span className="eyebrow">3D Hardware Inspector</span>
                <h2 className="serif">Inspect signature product ranges</h2>
                <p>Rotate and zoom our flagship PLASTAFIT fittings, sanitary mixers, and safety cutting tools in real-time 3D.</p>
                <div className="stage-pills">
                  {featuredProducts.map((p) => (
                    <button
                      key={p.cat}
                      type="button"
                      className={`stage-pill${activeStageCat === p.cat ? ' is-active' : ''}`}
                      onClick={() => setPreviewCat(p.cat)}
                    >
                      {p.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="products-tools">
            <label className="search glass-card">
              <span className="sr-only">Search products</span>
              <Icon name="search" size={20} />
              <input
                type="search"
                placeholder="Search products, e.g. valve, helmet, drill"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <div className="tabs" role="group" aria-label="Product categories">
              <button className={active === 'all' ? 'is-active' : ''} aria-pressed={active === 'all'} onClick={() => pick('all')}>
                All
              </button>
              {categories.map((c) => (
                <button key={c.id} className={active === c.id ? 'is-active' : ''} aria-pressed={active === c.id} onClick={() => pick(c.id)}>
                  {c.title}
                </button>
              ))}
            </div>
          </div>

          <p className="products-count" aria-live="polite">
            {visible.reduce((n, c) => n + c.items.length, 0)} items in {visible.length} {visible.length === 1 ? 'category' : 'categories'}
          </p>

          {visible.length === 0 ? (
            <div className="empty glass-card">
              <p>No match for “{query}”. We may still have it.</p>
              <Button href={whatsappLink(`Hello Naveed Sons, do you have "${query}"?`)} icon="whatsapp">
                Ask on WhatsApp
              </Button>
            </div>
          ) : (
            <div className="category-list">
              {visible.map((c) => (
                <Reveal as="article" className="category glass-card" key={c.id} id={c.id}>
                  <header>
                    <span className="category-icon">
                      <Icon name={c.icon} size={26} />
                    </span>
                    <h2>{c.title}</h2>
                    <span className="category-count">{c.items.length}</span>
                  </header>
                  <ul className="chips">
                    {c.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <CallToAction title="Can't find what you need?" text="Tell us the item and quantity. We will confirm availability and price quickly." />
    </>
  )
}
