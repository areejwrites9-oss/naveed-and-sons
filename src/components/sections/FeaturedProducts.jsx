import { Suspense, lazy, useState } from 'react'
import { Link } from 'react-router-dom'
import Img from '../ui/Img.jsx'
import Icon from '../ui/Icon.jsx'
import Button from '../ui/Button.jsx'
import Reveal from '../ui/Reveal.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import WebGLErrorBoundary from '../3d/WebGLErrorBoundary.jsx'
import useTilt from '../../hooks/useTilt.js'
import { featuredProducts } from '../../data/content.js'
import './FeaturedProducts.css'

const ProductStage3D = lazy(() => import('../3d/ProductStage3D.jsx'))

function ProductTiltCard({ product, index, active, onSelect }) {
  const tilt = useTilt(7)

  return (
    <Reveal key={product.title} delay={index * 110}>
      <div
        ref={tilt.ref}
        onMouseMove={tilt.onMouseMove}
        onMouseLeave={tilt.onMouseLeave}
        onMouseEnter={() => onSelect(product.cat)}
        className={`featured-card glass-card tilt-card${active ? ' is-selected' : ''}`}
      >
        <Link
          to={`/products?cat=${product.cat}`}
          className="featured-card-link"
          onFocus={() => onSelect(product.cat)}
        >
          <div className="featured-img">
            <Img name={product.image} alt={product.alt} />
          </div>
          <div className="featured-body">
            <div>
              <span className="featured-tag">Interactive 3D</span>
              <h3>{product.title}</h3>
            </div>
            <Icon name="arrow" size={22} />
          </div>
        </Link>
      </div>
    </Reveal>
  )
}

export default function FeaturedProducts({ webglSupported = false }) {
  const [activeCat, setActiveCat] = useState(featuredProducts[0].cat)
  const activeProduct = featuredProducts.find((p) => p.cat === activeCat) || featuredProducts[0]

  return (
    <section className="section" aria-labelledby="featured-title">
      <div className="container featured-section-inner scroll-panel">
        <SectionHeading
          eyebrow="Catalogue"
          title="Featured Products"
          text="A few of the ranges our clients ask for most. The full list is on the Products page."
        />

        {webglSupported && (
          <div className="featured-stage glass-card">
            <div className="featured-stage-canvas">
              <WebGLErrorBoundary fallback={<Img name={activeProduct.image} alt={activeProduct.alt} />}>
                <Suspense fallback={<div className="stage-loading">Loading 3D preview…</div>}>
                  <ProductStage3D activeCategory={activeCat} />
                </Suspense>
              </WebGLErrorBoundary>
            </div>
            <div className="featured-stage-info">
              <span className="eyebrow">3D Product Showcase</span>
              <h3 className="serif">{activeProduct.title}</h3>
              <p>
                Hover any product card below or switch ranges to inspect the 3D assembly. Drag to rotate or scroll to zoom.
              </p>
              <div className="stage-pills" role="tablist" aria-label="3D product preview selector">
                {featuredProducts.map((p) => (
                  <button
                    key={p.cat}
                    type="button"
                    role="tab"
                    aria-selected={activeCat === p.cat}
                    className={`stage-pill${activeCat === p.cat ? ' is-active' : ''}`}
                    onClick={() => setActiveCat(p.cat)}
                  >
                    {p.title}
                  </button>
                ))}
              </div>
              <Button to={`/products?cat=${activeProduct.cat}`} icon="arrow">
                View in catalogue
              </Button>
            </div>
          </div>
        )}

        <div className="featured-grid">
          {featuredProducts.map((p, i) => (
            <ProductTiltCard
              key={p.title}
              product={p}
              index={i}
              active={activeCat === p.cat}
              onSelect={setActiveCat}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
