import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, MouseEvent, RefObject } from 'react'
import type { Product } from './types'
import { getAllProducts } from './registry'

function liveLinkProps(url: string) {
  if (/^https?:\/\//i.test(url)) {
    return { target: '_blank' as const, rel: 'noreferrer' as const }
  }
  return { rel: 'noreferrer' as const }
}

function scrollToHash(hash: string) {
  if (!hash || hash === '#') return
  const el = document.querySelector(hash)
  if (!el) return
  const navH = document.querySelector('nav')?.clientHeight ?? 0
  const top = el.getBoundingClientRect().top + window.scrollY - navH - 16
  window.scrollTo({ top, behavior: 'smooth' })
}

function productLogoVars(p: Product, fallback = 64, cap?: number): CSSProperties {
  let size = p.logo?.size ?? fallback
  if (cap != null) size = Math.min(size, cap)
  return { ['--product-logo-size' as string]: `${size}px` }
}

function ProductLogo({ product: p }: { product: Product }) {
  if (p.logoEmoji) {
    return (
      <div className="product-card-emoji" aria-hidden="true">
        {p.logoEmoji}
      </div>
    )
  }
  if (p.logo?.kind === 'image') {
    return <img className="product-card-logo" src={p.logo.src} alt="" />
  }
  return null
}

function statusToneClass(tone?: 'live' | 'soon' | 'dev') {
  if (tone === 'soon') return ' is-soon'
  if (tone === 'dev') return ' is-dev'
  return ' is-live'
}

function ProductStatus({ product: p }: { product: Product }) {
  if (!p.status?.label) return null
  return (
    <span className={`product-card-status${statusToneClass(p.status.tone)}`}>
      <span className="product-card-status-dot" aria-hidden="true" />
      <span className="product-card-status-label">{p.status.label}</span>
    </span>
  )
}

function ProductSummaryCard({
  product: p,
  onOpen,
}: {
  product: Product
  onOpen: (opener: HTMLElement) => void
}) {
  const blurb = p.shortDescription?.trim() || p.description
  const ref = useRef<HTMLElement | null>(null)

  const activate = () => {
    if (ref.current) onOpen(ref.current)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      activate()
    }
  }

  return (
    <article
      ref={ref}
      className={`product-card product-card--summary reveal${p.cardTone === 'alt' ? ' alt' : ''}`}
      style={productLogoVars(p, 72, 72)}
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-label={`${p.name}. ${p.status?.label ? p.status.label + '. ' : ''}Click for more details`}
      onClick={activate}
      onKeyDown={onKeyDown}
    >
      <div className="product-card-summary-top">
        <ProductLogo product={p} />
        <ProductStatus product={p} />
      </div>

      <h3 className="product-card-name">{p.name}</h3>
      <p className="product-card-desc product-card-desc--short">{blurb}</p>
      <span className="product-card-open-hint">Click for more details</span>
    </article>
  )
}

function ProductDetailDialog({
  product,
  dialogRef,
  onClose,
}: {
  product: Product | null
  dialogRef: RefObject<HTMLDialogElement | null>
  onClose: () => void
}) {
  const onCtaClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const href = product?.liveUrl ?? ''
    if (!href.startsWith('#')) return

    e.preventDefault()
    e.stopPropagation()
    onClose()

    // Wait for dialog close + body scroll unlock, then scroll to the section.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToHash(href)
      })
    })
  }

  return (
    <dialog
      ref={dialogRef}
      className="product-dialog"
      aria-labelledby={product ? `product-dialog-title-${product.id}` : undefined}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) dialogRef.current.close()
      }}
    >
      {product ? (
        <div className="product-dialog-panel" style={productLogoVars(product, 96, 96)} onClick={(e) => e.stopPropagation()}>
          <button type="button" className="product-dialog-close" aria-label="Close product details" onClick={onClose}>
            ×
          </button>

          <div className="product-dialog-top">
            <div className="product-card-summary-top">
              <ProductLogo product={product} />
              <ProductStatus product={product} />
            </div>
            <h3 id={`product-dialog-title-${product.id}`} className="product-card-name">
              {product.name}
            </h3>
          </div>

          <div className="product-dialog-scroll">
            <div className="product-dialog-body">
              <p className="product-card-desc">{product.description}</p>

              {product.highlights.length > 0 ? (
                <ul className="product-dialog-highlights">
                  {product.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              ) : null}

              <div className="product-card-arch product-card-arch--static">
                <p className="product-card-arch-heading">Architecture</p>
                <div className="product-card-arch-list">
                  {product.architectureLayers.map((l) => (
                    <div key={l.label + l.value} className="product-card-arch-row">
                      <span className="product-card-arch-label">{l.label}</span>
                      <span className="product-card-arch-value">{l.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="product-card-tags">
                {product.stackTags.map((t) => (
                  <span key={t} className="product-card-tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="product-dialog-actions">
              <a
                className="btn btn-primary"
                href={product.liveUrl}
                {...liveLinkProps(product.liveUrl)}
                onClick={onCtaClick}
              >
                {product.liveLabel}
              </a>
              <button type="button" className="btn btn-outline" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}

function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return

    const html = document.documentElement
    const { body } = document
    const previous = {
      htmlOverflow: html.style.overflow,
      bodyOverflow: body.style.overflow,
      bodyPaddingRight: body.style.paddingRight,
    }
    const scrollbarGap = window.innerWidth - html.clientWidth

    html.classList.add('product-dialog-open')
    body.classList.add('product-dialog-open')
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    if (scrollbarGap > 0) {
      body.style.paddingRight = `${scrollbarGap}px`
    }

    return () => {
      html.classList.remove('product-dialog-open')
      body.classList.remove('product-dialog-open')
      html.style.overflow = previous.htmlOverflow
      body.style.overflow = previous.bodyOverflow
      body.style.paddingRight = previous.bodyPaddingRight
    }
  }, [locked])
}

export function ProductsSection() {
  const products = useMemo(() => getAllProducts(), [])
  const [selected, setSelected] = useState<Product | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openerRef = useRef<HTMLElement | null>(null)

  useBodyScrollLock(selected !== null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (selected) {
      if (!dialog.open) dialog.showModal()
      return
    }

    if (dialog.open) {
      dialog.close()
    }

    const opener = openerRef.current
    openerRef.current = null
    if (opener) {
      requestAnimationFrame(() => {
        opener.focus({ preventScroll: true })
      })
    }
  }, [selected])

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

        {products.length === 0 ? null : (
          <div className="products-grid">
            {products.map((p) => (
              <ProductSummaryCard
                key={p.id}
                product={p}
                onOpen={(el) => {
                  openerRef.current = el
                  setSelected(p)
                }}
              />
            ))}
          </div>
        )}

        <ProductDetailDialog product={selected} dialogRef={dialogRef} onClose={() => setSelected(null)} />
      </div>
    </section>
  )
}
