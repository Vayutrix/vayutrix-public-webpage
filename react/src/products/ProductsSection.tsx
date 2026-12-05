import { useCallback, useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import type { Product } from './types'
import { getAllProducts } from './registry'

function liveLinkProps(url: string) {
  if (/^https?:\/\//i.test(url)) {
    return { target: '_blank' as const, rel: 'noreferrer' as const }
  }
  return { rel: 'noreferrer' as const }
}

function ProductSlide({ product: p }: { product: Product }) {
  const logoSize = p.logo?.size ?? 38
  const logoVars = {
    ['--product-logo-size' as string]: `${logoSize}px`,
  } as CSSProperties

  return (
    <div className={`product-card reveal${p.cardTone === 'alt' ? ' alt' : ''}`} style={logoVars}>
      <div className="product-info">
        <div className="product-card-header">
          <div className={`product-card-identity${logoSize >= 72 ? ' product-card-identity--large' : ''}`}>
            {p.logoEmoji ? (
              <div className="product-card-emoji" aria-hidden="true">
                {p.logoEmoji}
              </div>
            ) : p.logo?.kind === 'image' ? (
              <img className="product-card-logo" src={p.logo.src} alt="" />
            ) : null}
            <h3 className="product-card-name">{p.name}</h3>
          </div>

          {p.status?.label ? (
            <span className={`product-card-status${p.status.tone === 'soon' ? ' is-soon' : ' is-live'}`}>
              <span className="product-card-status-dot" aria-hidden="true" />
              <span className="product-card-status-label">{p.status.label}</span>
            </span>
          ) : null}
        </div>

        <p className="product-card-desc">{p.description}</p>

        <details className="product-card-arch">
          <summary>Architecture</summary>
          <div className="product-card-arch-list">
            {p.architectureLayers.map((l) => (
              <div key={l.label + l.value} className="product-card-arch-row">
                <span className="product-card-arch-label">{l.label}</span>
                <span className="product-card-arch-value">{l.value}</span>
              </div>
            ))}
          </div>
        </details>

        <div className="product-card-tags">
          {p.stackTags.map((t) => (
            <span key={t} className="product-card-tag">
              {t}
            </span>
          ))}
        </div>

        <div className="product-card-cta">
          <a className="btn btn-primary" href={p.liveUrl} {...liveLinkProps(p.liveUrl)}>
            {p.liveLabel}
          </a>
        </div>
      </div>
    </div>
  )
}

export function ProductsSection() {
  const products = useMemo(() => getAllProducts(), [])
  const [active, setActive] = useState(0)
  const n = products.length

  const go = useCallback(
    (dir: -1 | 1) => {
      if (n <= 1) return
      setActive((i) => (i + dir + n) % n)
    },
    [n],
  )

  const current = products[active]

  return (
    <section id="product" className="section product-section">
      <div className="section-inner">
        <div className="section-header centered">
          <p className="section-label">Products</p>
          <h2 className="section-title">Production-Grade Edge Products</h2>
          <p className="section-sub">
            Cloudflare edge is our default reference stack — but we are not limited to it. These products can be
            adapted to run on AWS, GCP, Azure, or on‑premises infrastructure to match your deployment and compliance
            requirements.
          </p>
        </div>

        {n === 0 ? null : (
          <div className="product-rotator">
            {n > 1 ? (
              <div className="product-rotator-controls">
                <button type="button" className="btn btn-outline product-rotator-btn" aria-label="Previous product" onClick={() => go(-1)}>
                  ‹
                </button>
                <span className="product-rotator-counter">
                  {active + 1} / {n}
                </span>
                <button type="button" className="btn btn-outline product-rotator-btn" aria-label="Next product" onClick={() => go(1)}>
                  ›
                </button>
              </div>
            ) : null}

            <div className="product-rotator-frame">
              {current ? (
                <div key={current.id} className="product-rotator-slide">
                  <ProductSlide product={current} />
                </div>
              ) : null}
            </div>

            {n > 1 ? (
              <div className="product-rotator-dots" role="tablist" aria-label="Products">
                {products.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`Show ${p.name}`}
                    className={`product-rotator-dot${i === active ? ' active' : ''}`}
                    onClick={() => setActive(i)}
                  />
                ))}
              </div>
            ) : null}
          </div>
        )}
      </div>
    </section>
  )
}
