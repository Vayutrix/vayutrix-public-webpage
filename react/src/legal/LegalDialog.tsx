import { useEffect, useRef } from 'react'
import type { LegalDocId } from './legalContent'
import { LEGAL_DOCUMENTS } from './legalContent'

type Props = {
  docId: LegalDocId | null
  onClose: () => void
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

    html.classList.add('legal-dialog-open')
    body.classList.add('legal-dialog-open')
    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    if (scrollbarGap > 0) body.style.paddingRight = `${scrollbarGap}px`

    return () => {
      html.classList.remove('legal-dialog-open')
      body.classList.remove('legal-dialog-open')
      html.style.overflow = previous.htmlOverflow
      body.style.overflow = previous.bodyOverflow
      body.style.paddingRight = previous.bodyPaddingRight
    }
  }, [locked])
}

export function LegalDialog({ docId, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const doc = docId ? LEGAL_DOCUMENTS[docId] : null

  useBodyScrollLock(docId !== null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (docId) {
      if (!dialog.open) dialog.showModal()
      dialog.querySelector('.legal-dialog-scroll')?.scrollTo(0, 0)
      return
    }

    if (dialog.open) dialog.close()
  }, [docId])

  return (
    <dialog
      ref={dialogRef}
      className="legal-dialog"
      aria-labelledby={doc ? `legal-dialog-title-${doc.id}` : undefined}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) dialogRef.current.close()
      }}
    >
      {doc ? (
        <div className="legal-dialog-panel" onClick={(e) => e.stopPropagation()}>
          <button type="button" className="legal-dialog-close" aria-label={`Close ${doc.title}`} onClick={onClose}>
            ×
          </button>

          <header className="legal-dialog-header">
            <p className="legal-dialog-eyebrow">Vayutrix Legal</p>
            <h2 id={`legal-dialog-title-${doc.id}`} className="legal-dialog-title">
              {doc.title}
            </h2>
            <p className="legal-dialog-meta">Effective date: {doc.effectiveDate}</p>
          </header>

          <div className="legal-dialog-scroll">
            <p className="legal-dialog-intro">{doc.intro}</p>

            {doc.sections.map((section) => (
              <section key={section.heading} className="legal-dialog-section">
                <h3 className="legal-dialog-section-title">{section.heading}</h3>
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 48)} className="legal-dialog-p">
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="legal-dialog-list">
                    {section.bullets.map((item) => (
                      <li key={item.slice(0, 64)}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <p className="legal-dialog-contact">{doc.contactNote}</p>
          </div>

          <div className="legal-dialog-actions">
            <button type="button" className="btn btn-primary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
