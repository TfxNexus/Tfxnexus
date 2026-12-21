import { useState } from 'react'
import { Mail } from 'lucide-react'
import { AnimatedPage } from '../components/AnimatedPage'
import profile from '../data/profile.json'
import { API_BASE } from '../lib/apiBase'
import { ERROR_LIMITS, LIMITS, validateContact } from '../lib/contactValidation'
import { trackEvent } from '../lib/track'
import { useLanguage } from '../i18n/context'

const inputClass = 'w-full border px-3 py-2.5 text-sm'
const inputStyle = { background: 'var(--bg-raised)', borderColor: 'var(--border-hairline-strong)', color: 'var(--text-primary)' }

function Field({ id, label, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="block font-mono-label text-xs mb-2" style={{ color: 'var(--text-secondary)' }}>{label}</label>
      {children}
      {hint && !error && <p id={`${id}-hint`} className="text-xs mt-1.5" style={{ color: 'var(--text-muted)' }}>{hint}</p>}
      {error && <p id={`${id}-error`} className="text-sm mt-1.5" style={{ color: 'var(--accent-game)' }}>{error}</p>}
    </div>
  )
}

export function ContactPage() {
  const [values, setValues] = useState({ name: '', email: '', message: '', website: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', key: null })
  const { t } = useLanguage()
  const errorText = code => (code ? t(`contact.err.${code}`, { n: ERROR_LIMITS[code] }) : '')

  const set = key => e => setValues(v => ({ ...v, [key]: e.target.value }))
  const describe = key => (errors[key] ? `${key}-error` : undefined)

  async function onSubmit(e) {
    e.preventDefault()
    if (status.state === 'sending') return
    const found = validateContact(values)
    setErrors(found)
    if (Object.keys(found).length) {
      setStatus({ state: 'error', key: 'contact.statusFix' })
      document.getElementById(Object.keys(found)[0])?.focus()
      return
    }

    setStatus({ state: 'sending', key: 'contact.statusSending' })
    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(15000),
      })
      if (res.ok) {
        setValues({ name: '', email: '', message: '', website: '' })
        setErrors({})
        trackEvent('contact_sent')
        setStatus({ state: 'sent', key: 'contact.statusSent' })
        return
      }
      if (res.status === 400) setErrors(validateContact(values))
      const key = { 400: 'contact.statusFix', 429: 'contact.statusBusy', 503: 'contact.statusDown' }[res.status] || 'contact.statusFail'
      setStatus({ state: 'error', key })
    } catch {
      setStatus({ state: 'error', key: 'contact.statusOffline' })
    }
  }

  return (
    <AnimatedPage>
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-16">
        <p className="font-mono-label text-xs mb-2" style={{ color: 'var(--accent-dev)' }}>{t('contact.label')}</p>
        <h1 className="text-4xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>{t('contact.title')}</h1>
        <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>
          {t('contact.introBefore')}
          <a href={`mailto:${profile.contact.email}`} className="underline underline-offset-4" style={{ color: 'var(--accent-dev)' }}>{profile.contact.email}</a>{t('contact.introAfter')}
        </p>

        <form onSubmit={onSubmit} noValidate className="space-y-5">
          <Field id="name" label={t('contact.name')} error={errorText(errors.name)}>
            <input id="name" name="name" type="text" autoComplete="name" maxLength={LIMITS.name} value={values.name} onChange={set('name')}
              aria-invalid={Boolean(errors.name)} aria-describedby={describe('name')} className={inputClass} style={inputStyle} />
          </Field>
          <Field id="email" label={t('contact.email')} error={errorText(errors.email)} hint={t('contact.emailHint')}>
            <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={set('email')}
              aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : 'email-hint'} className={inputClass} style={inputStyle} />
          </Field>
          <Field id="message" label={t('contact.message')} error={errorText(errors.message)}>
            <textarea id="message" name="message" rows={6} maxLength={LIMITS.messageMax} value={values.message} onChange={set('message')}
              aria-invalid={Boolean(errors.message)} aria-describedby={describe('message')} className={inputClass} style={inputStyle} />
          </Field>

          {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
          <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
            <label htmlFor="website">{t('contact.honeypot')}</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={set('website')} />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status.state === 'sending'}
              className="inline-flex items-center gap-2 px-6 py-3 font-mono-label text-xs disabled:opacity-60"
              style={{ background: 'var(--accent-dev)', color: 'var(--on-accent)' }}
            >
              <Mail size={14} strokeWidth={1.75} aria-hidden="true" /> {status.state === 'sending' ? t('contact.sending') : t('contact.send')}
            </button>
            <p
              role={status.state === 'error' ? 'alert' : 'status'}
              className="text-sm"
              style={{ color: status.state === 'error' ? 'var(--accent-game)' : 'var(--text-secondary)' }}
            >
              {status.key ? t(status.key) : ''}
            </p>
          </div>
        </form>
      </div>
    </AnimatedPage>
  )
}
