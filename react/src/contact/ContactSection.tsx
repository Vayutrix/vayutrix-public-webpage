import { useRef, useState, type FormEvent } from 'react'
import {
  CONTACT_EMAIL,
  CONTACT_ENDPOINT,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
  type FieldName,
} from './contactValidation'

const EMPTY: ContactFormValues = {
  firstName: '',
  lastName: '',
  email: '',
  mobile: '',
  message: '',
}

const FIELD_IDS: Record<FieldName, string> = {
  firstName: 'contact-first-name',
  lastName: 'contact-last-name',
  email: 'contact-email',
  mobile: 'contact-mobile',
  message: 'contact-message',
}

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY)
  const [errors, setErrors] = useState<ContactFormErrors>({})
  const [status, setStatus] = useState('')
  const [statusError, setStatusError] = useState(false)
  const [sending, setSending] = useState(false)
  const sentDialogRef = useRef<HTMLDialogElement>(null)

  const setField = (name: FieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }))
    setStatus('')
    setStatusError(false)
    setErrors((current) => {
      if (!current[name] && !((name === 'email' || name === 'mobile') && current.contact)) {
        return current
      }
      const next = { ...current }
      delete next[name]
      if (name === 'email' || name === 'mobile') delete next.contact
      return next
    })
  }

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (sending) return

    const nextErrors = validateContactForm(values)
    setErrors(nextErrors)

    const firstInvalid =
      (['firstName', 'lastName', 'email', 'mobile', 'message'] as const).find((name) => nextErrors[name]) ??
      (nextErrors.contact ? 'email' : undefined)

    if (firstInvalid) {
      setStatus('')
      setStatusError(false)
      document.getElementById(FIELD_IDS[firstInvalid])?.focus()
      return
    }

    setSending(true)
    setStatus('')
    setStatusError(false)
    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          email: values.email.trim(),
          mobile: values.mobile.trim(),
          message: values.message.trim(),
        }),
      })
      const payload = await readJson(response)
      if (!response.ok) {
        setStatusError(true)
        setStatus(failureMessage(payload))
        return
      }

      setValues(EMPTY)
      setStatus('')
      setStatusError(false)
      sentDialogRef.current?.showModal()
    } catch {
      setStatusError(true)
      setStatus('We could not send your message. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const emailDescribedBy = [errors.email ? 'contact-email-error' : '', errors.contact ? 'contact-either-error' : '']
    .filter(Boolean)
    .join(' ')
  const mobileDescribedBy = [errors.mobile ? 'contact-mobile-error' : '', errors.contact ? 'contact-either-error' : '']
    .filter(Boolean)
    .join(' ')

  return (
    <section id="contact" className="section product-section">
      <div className="section-inner">
        <div className="section-header centered">
          <p className="section-label">Contact</p>
          <h2 className="section-title">Contact Us</h2>
          <p className="section-sub">
            Headquartered in Chicopee, MA, USA 01013
            <br />
            Tell us what you need. We reply at {CONTACT_EMAIL}.
          </p>
        </div>

        <form className="contact-card contact-form reveal" onSubmit={onSubmit} noValidate>
          <div className="contact-field">
            <label htmlFor={FIELD_IDS.firstName}>
              First Name<span className="req" aria-hidden="true">*</span>
            </label>
            <input
              id={FIELD_IDS.firstName}
              name="firstName"
              type="text"
              autoComplete="given-name"
              value={values.firstName}
              aria-required="true"
              aria-invalid={errors.firstName ? true : undefined}
              aria-describedby={errors.firstName ? 'contact-first-name-error' : undefined}
              onChange={(event) => setField('firstName', event.target.value)}
            />
            {errors.firstName ? (
              <p id="contact-first-name-error" className="contact-error" role="alert">
                {errors.firstName}
              </p>
            ) : null}
          </div>

          <div className="contact-field">
            <label htmlFor={FIELD_IDS.lastName}>
              Last Name<span className="req" aria-hidden="true">*</span>
            </label>
            <input
              id={FIELD_IDS.lastName}
              name="lastName"
              type="text"
              autoComplete="family-name"
              value={values.lastName}
              aria-required="true"
              aria-invalid={errors.lastName ? true : undefined}
              aria-describedby={errors.lastName ? 'contact-last-name-error' : undefined}
              onChange={(event) => setField('lastName', event.target.value)}
            />
            {errors.lastName ? (
              <p id="contact-last-name-error" className="contact-error" role="alert">
                {errors.lastName}
              </p>
            ) : null}
          </div>

          <div className="contact-field">
            <label htmlFor={FIELD_IDS.email}>Email</label>
            <input
              id={FIELD_IDS.email}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              value={values.email}
              aria-invalid={errors.email || errors.contact ? true : undefined}
              aria-describedby={emailDescribedBy || undefined}
              onChange={(event) => setField('email', event.target.value)}
            />
            {errors.email ? (
              <p id="contact-email-error" className="contact-error" role="alert">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className="contact-field">
            <label htmlFor={FIELD_IDS.mobile}>Mobile Number</label>
            <input
              id={FIELD_IDS.mobile}
              name="mobile"
              type="text"
              autoComplete="tel"
              inputMode="numeric"
              maxLength={10}
              pattern="\d{10}"
              value={values.mobile}
              aria-invalid={errors.mobile || errors.contact ? true : undefined}
              aria-describedby={mobileDescribedBy || undefined}
              onChange={(event) => setField('mobile', event.target.value.replace(/\D/g, '').slice(0, 10))}
            />
            {errors.mobile ? (
              <p id="contact-mobile-error" className="contact-error" role="alert">
                {errors.mobile}
              </p>
            ) : null}
          </div>

          {errors.contact ? (
            <p id="contact-either-error" className="contact-hint contact-error" role="alert">
              {errors.contact}
            </p>
          ) : (
            <p className="contact-hint">At least an email or a 10-digit mobile number is required.</p>
          )}

          <div className="contact-field full">
            <label htmlFor={FIELD_IDS.message}>
              Message<span className="req" aria-hidden="true">*</span>
            </label>
            <textarea
              id={FIELD_IDS.message}
              name="message"
              rows={5}
              minLength={50}
              value={values.message}
              aria-required="true"
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              onChange={(event) => setField('message', event.target.value)}
            />
            {errors.message ? (
              <p id="contact-message-error" className="contact-error" role="alert">
                {errors.message}
              </p>
            ) : null}
          </div>

          <div className="contact-actions">
            <button className="btn btn-primary" type="submit" disabled={sending}>
              {sending ? 'Sending…' : 'Send Message'}
            </button>
            {status ? (
              <p className={statusError ? 'contact-status is-error' : 'contact-status'} role={statusError ? 'alert' : 'status'}>
                {status}
              </p>
            ) : null}
          </div>
        </form>

        <dialog ref={sentDialogRef} className="contact-dialog" aria-labelledby="contact-sent-message">
          <p id="contact-sent-message">
            Your message was sent. We will reply from <strong>{`<Vayutrix Enquiry: ${CONTACT_EMAIL}>`}</strong>.
          </p>
          <button className="btn btn-primary" type="button" onClick={() => sentDialogRef.current?.close()}>
            OK
          </button>
        </dialog>
      </div>
    </section>
  )
}

async function readJson(response: Response): Promise<{ error?: unknown; spam?: unknown } | null> {
  try {
    return (await response.json()) as { error?: unknown; spam?: unknown }
  } catch {
    return null
  }
}

function failureMessage(payload: { error?: unknown; spam?: unknown } | null) {
  const error = typeof payload?.error === 'string' ? payload.error : 'We could not send your message. Please try again.'
  const reasons = Array.isArray(payload?.spam)
    ? payload.spam.filter((item): item is string => typeof item === 'string')
    : []
  return [error, ...reasons].join(' ')
}
