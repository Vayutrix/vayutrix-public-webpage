export const CONTACT_EMAIL = 'hello@vayutrix.com'
export const LOCAL_CONTACT_ENDPOINT = 'http://127.0.0.1:8787/api/contact'
export const PROD_CONTACT_ENDPOINT = 'https://vayutrix.com/api/contact'

export const CONTACT_ENDPOINT = import.meta.env.DEV ? LOCAL_CONTACT_ENDPOINT : PROD_CONTACT_ENDPOINT

export type FieldName = 'firstName' | 'lastName' | 'email' | 'mobile' | 'message'

export type ContactFormValues = Record<FieldName, string>

export type ContactFormErrors = Partial<Record<FieldName | 'contact', string>>

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function isValidMobile(value: string) {
  return /^\d{10}$/.test(value)
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {}
  const firstName = values.firstName.trim()
  const lastName = values.lastName.trim()
  const email = values.email.trim()
  const mobile = values.mobile.trim()
  const message = values.message.trim()

  if (!firstName) errors.firstName = 'First name is required.'
  if (!lastName) errors.lastName = 'Last name is required.'
  if (!message) errors.message = 'Message is required.'
  else if (message.length < 50) errors.message = 'Message must be at least 50 characters.'

  if (!email && !mobile) {
    errors.contact = 'Enter an email or a mobile number.'
  }
  if (email && !isValidEmail(email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (mobile && !isValidMobile(mobile)) {
    errors.mobile = 'Enter a 10-digit mobile number.'
  }

  return errors
}

