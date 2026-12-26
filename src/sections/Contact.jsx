import Socials from '../components/Socials.jsx'
import { useEffect, useRef, useState } from 'react'
import { contact, industries, services, studio } from '../content/site.js'
import { isVisible } from '../lib/pending.js'
import { submitEnquiry } from '../lib/submitEnquiry.js'
import { validateEnquiry } from '../lib/validateEnquiry.js'

const EMPTY = { name: '', phone: '', company: '', industry: '', service: '', package: '', budget: '', description: '' }
const REQUIRED = ['name', 'phone', 'service']

function Field({ id, label, required, error, wide, children }) {
  return (
    <div className={`field${wide ? ' wide' : ''}`}>
      <label htmlFor={`f-${id}`}>{label}{required && <> <span className="req" aria-hidden="true">*</span></>}</label>
      {children}
      {error && <p id={`f-${id}-err`} className="field-error">{error}</p>}
    </div>
  )
}

export default function Contact({ preset }) {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const form = useRef(null)

  // Pricing / service CTAs: prefill, scroll here and focus the first empty required field.
  useEffect(() => {
    if (!preset) return
    const next = { ...values, ...(preset.service && { service: preset.service }), ...(preset.package && { package: preset.package }), ...(preset.industry && { industry: preset.industry }) }
    setValues(next)
    document.getElementById('contact')?.scrollIntoView()
    const first = REQUIRED.find((k) => !next[k]?.trim())
    form.current?.elements[`f-${first ?? 'name'}`]?.focus({ preventScroll: true })
  }, [preset])

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: validateEnquiry({ ...values, [k]: e.target.value })[k] }))
  }
  const blur = (k) => () => setErrors((er) => ({ ...er, [k]: validateEnquiry(values)[k] }))

  async function onSubmit(e) {
    e.preventDefault()
    const found = validateEnquiry(values)
    setErrors(found)
    const firstBad = REQUIRED.find((k) => found[k])
    if (firstBad) { form.current.elements[`f-${firstBad}`].focus(); return }
    setStatus('sending')
    try {
      await submitEnquiry(values)
      setStatus('success')
      setValues(EMPTY)
    } catch {
      setStatus('error') // values are kept so nothing typed is lost
    }
  }

  const a11y = (k) => ({
    id: `f-${k}`, name: k, value: values[k], onChange: set(k), onBlur: REQUIRED.includes(k) ? blur(k) : undefined,
    required: REQUIRED.includes(k) || undefined, 'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `f-${k}-err` : undefined,
  })

  return (
    <section id="contact" className="yl" aria-labelledby="contact-title">
      <div className="wrap section contact">
        <div className="contact-info">
          <h2 id="contact-title" className="h2 xl">{contact.heading} <span className="serif">{contact.highlight}</span></h2>
          <p className="lede">{contact.closing}</p>
          <p className="serif contact-tag">{contact.tagline}</p>
          <dl className="contact-list">
            {isVisible(studio.phone) && <div><dt className="mono">Phone</dt><dd><a href={studio.phone.href}>{studio.phone.value}</a></dd></div>}
            {isVisible(studio.email) && <div><dt className="mono">Email</dt><dd><a href={`mailto:${studio.email.value}`}>{studio.email.value}</a></dd></div>}
            <div><dt className="mono">Studio</dt><dd>{studio.location}</dd></div>
            {isVisible(studio.socials) && <div><dt className="mono">Follow</dt><dd><Socials /></dd></div>}
          </dl>
        </div>

          <form ref={form} className="form" onSubmit={onSubmit} noValidate>
            <p className="form-title">{contact.formTitle} <span className="serif hi">— {contact.sub.toLowerCase()}</span></p>
            <Field id="name" label="Full name" required error={errors.name}>
              <input type="text" autoComplete="name" {...a11y('name')} />
            </Field>
            <Field id="phone" label="Phone" required error={errors.phone}>
              <input type="tel" autoComplete="tel" inputMode="tel" {...a11y('phone')} />
            </Field>
            <Field id="company" label="Company name (optional)" wide>
              <input type="text" autoComplete="organization" {...a11y('company')} />
            </Field>
            <Field id="industry" label="Industry (optional)" wide>
              <select {...a11y('industry')}>
                <option value="">Choose an industry</option>
                {industries.items.map((i) => <option key={i.name}>{i.name}</option>)}
                <option>Other</option>
              </select>
            </Field>
            <Field id="service" label="Service" required error={errors.service} wide>
              <select {...a11y('service')}>
                <option value="">Choose a service</option>
                {services.items.map((s) => <option key={s.id}>{s.name}</option>)}
                <option>Not sure yet</option>
              </select>
            </Field>
            <Field id="package" label="Package">
              <select {...a11y('package')}>
                <option value="">Not sure yet</option>
                {contact.packages.map((p) => <option key={p}>{p}</option>)}
              </select>
            </Field>
            <Field id="budget" label="Budget">
              <select {...a11y('budget')}>
                <option value="">Not sure yet</option>
                {contact.budgets.map((b) => <option key={b}>{b}</option>)}
              </select>
            </Field>
            <Field id="description" label="Project description (optional)" wide>
              <textarea rows={4} {...a11y('description')} />
            </Field>
            <div className="form-foot">
              <button type="submit" className="btn btn-hi" disabled={status === 'sending'}>
                {status === 'sending' ? contact.sending : `${contact.button} →`}
              </button>
              <span><span className="req" aria-hidden="true">*</span> Required</span>
            </div>
            <div aria-live="polite" className="form-foot" style={{ display: 'block' }}>
              {status === 'success' && <p className="form-status ok">{contact.success}</p>}
              {status === 'error' && <p className="form-status err" role="alert">{contact.error}</p>}
            </div>
          </form>
      </div>
    </section>
  )
}
