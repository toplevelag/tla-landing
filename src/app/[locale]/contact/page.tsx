'use client'

import Cal, { getCalApi } from '@calcom/embed-react'
import { useLocale, useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { Link } from '@/i18n/navigation'
import { Footer } from '@/shared/components/footer'
import { Navbar } from '@/shared/components/navbar'
import { PageHero } from '@/shared/components/page-hero'
import { RevealOnScroll } from '@/shared/components/reveal-on-scroll'
import { SERVICE_OPTIONS, SITE } from '@/shared/constants/site'
import {
  CONSENT_TEXT_VERSION,
  contactSchema,
} from '@/shared/lib/contact-schema'

type FormState = 'idle' | 'submitting' | 'success' | 'error'

export default function ContactPage() {
  const locale = useLocale()
  const t = useTranslations('contact')
  const tForm = useTranslations('contact.form')
  const tErrors = useTranslations('contact.errors')
  const tOptions = useTranslations('contact.serviceOptions')
  const [state, setState] = useState<FormState>('idle')
  const [error, setError] = useState<string | null>(null)
  const [phone, setPhone] = useState('')
  const [smsConsent, setSmsConsent] = useState(false)

  useEffect(() => {
    ;(async function () {
      const cal = await getCalApi({ namespace: 'diagnostico' })
      const darkVars = {
        'cal-brand': '#9B5EFF',
        'cal-bg-emphasis': '#13131F',
        'cal-bg': '#0E0E1A',
        'cal-bg-subtle': '#13131F',
        'cal-text': '#FFFFFF',
        'cal-text-emphasis': '#FFFFFF',
        'cal-border': 'rgba(155,94,255,0.2)',
        'cal-border-subtle': 'rgba(255,255,255,0.08)',
      }
      cal('ui', {
        theme: 'dark',
        cssVarsPerTheme: { dark: darkVars, light: darkVars },
        hideEventTypeDetails: false,
        layout: 'month_view',
      })
    })()
  }, [])

  // Reconstruye el texto EXACTO del consentimiento (lo que el usuario ve y
  // acepta) para almacenarlo con el lead como evidencia de auditoría TCR.
  const buildConsentText = () =>
    [
      tForm('smsConsentPrefix'),
      tForm('smsConsentBusiness'),
      tForm('smsConsentBody'),
      tForm('smsConsentStop'),
      tForm('smsConsentToUnsubscribe'),
      tForm('smsConsentHelp'),
      tForm('smsConsentForHelp'),
      tForm('smsConsentAgreeTo'),
      tForm('smsConsentPrivacyLink'),
      tForm('smsConsentAnd'),
      tForm('smsConsentTermsLink'),
    ].join(' ') + `  [v${CONSENT_TEXT_VERSION}, locale=${locale}]`

  const phoneRequired = phone.trim().length > 0

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError(null)
    setState('submitting')

    const form = e.currentTarget
    const formData = new FormData(form)
    const payload = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      company: String(formData.get('company') || ''),
      service: String(formData.get('service') || ''),
      message: String(formData.get('message') || ''),
      locale,
      smsConsent,
      consentText: smsConsent ? buildConsentText() : undefined,
    }

    const parsed = contactSchema.safeParse(payload)
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]
      const path = firstIssue?.path[0]
      let message = tErrors('generic')
      if (firstIssue?.message === 'consentRequired') {
        message = tErrors('consentRequired')
      } else if (path === 'name') message = tErrors('nameShort')
      else if (path === 'email') message = tErrors('emailInvalid')
      else if (path === 'phone') message = tErrors('phoneInvalid')
      else if (path === 'message') message = tErrors('messageShort')
      setError(message)
      setState('error')
      return
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      })
      if (!res.ok) {
        throw new Error(tErrors('generic'))
      }
      setState('success')
      form.reset()
      setPhone('')
      setSmsConsent(false)
      setTimeout(() => setState('idle'), 6000)
    } catch (err) {
      setError(err instanceof Error ? err.message : tErrors('generic'))
      setState('error')
    }
  }

  return (
    <>
      <Navbar />
      <RevealOnScroll />

      <PageHero
        tag={t('tag')}
        title={
          <>
            {t('heroTitlePre')} <span>{t('heroTitleHighlight')}</span>
            {t('heroTitlePost')}
          </>
        }
        subtitle={t('heroSubtitle')}
      />

      <section className="contact-section">
        <div className="contact-grid">
          <div className="contact-form-wrap reveal">
            <h2>{t('formTitle')}</h2>
            <p className="contact-form-sub">{t('formSub')}</p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">{tForm('name')}</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder={tForm('namePlaceholder')}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">{tForm('email')}</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder={tForm('emailPlaceholder')}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="phone">
                  {tForm('phone')}{' '}
                  <span className="optional">{tForm('phoneOptional')}</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder={tForm('phonePlaceholder')}
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="company">{tForm('company')}</label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  placeholder={tForm('companyPlaceholder')}
                />
              </div>
              <div className="form-group">
                <label htmlFor="service">{tForm('service')}</label>
                <select id="service" name="service" defaultValue="">
                  <option value="">{tForm('servicePlaceholderSelect')}</option>
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {tOptions(s)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group full">
                <label htmlFor="message">{tForm('message')}</label>
                <textarea
                  id="message"
                  name="message"
                  placeholder={tForm('messagePlaceholder')}
                  required
                ></textarea>
              </div>

              <div className="form-consent full">
                <label className="consent-label" htmlFor="smsConsent">
                  <input
                    id="smsConsent"
                    name="smsConsent"
                    type="checkbox"
                    checked={smsConsent}
                    onChange={(e) => setSmsConsent(e.target.checked)}
                    required={phoneRequired}
                    aria-required={phoneRequired}
                    aria-describedby="smsConsentText"
                  />
                  <span id="smsConsentText" className="consent-text">
                    {tForm('smsConsentPrefix')}{' '}
                    <strong>{tForm('smsConsentBusiness')}</strong>{' '}
                    {tForm('smsConsentBody')}{' '}
                    <strong>{tForm('smsConsentStop')}</strong>{' '}
                    {tForm('smsConsentToUnsubscribe')}{' '}
                    <strong>{tForm('smsConsentHelp')}</strong>{' '}
                    {tForm('smsConsentForHelp')}{' '}
                    {tForm('smsConsentAgreeTo')}{' '}
                    <Link href="/privacy">{tForm('smsConsentPrivacyLink')}</Link>{' '}
                    {tForm('smsConsentAnd')}{' '}
                    <Link href="/terms">{tForm('smsConsentTermsLink')}</Link>
                    {tForm('smsConsentSuffix')}
                  </span>
                </label>
              </div>

              {state === 'error' && error && (
                <div className="form-alert error">{error}</div>
              )}
              {state === 'success' && (
                <div className="form-alert success">
                  {tForm('successMessage')}
                </div>
              )}

              <button
                type="submit"
                className="btn-submit"
                disabled={state === 'submitting'}
              >
                {state === 'submitting'
                  ? tForm('submitting')
                  : tForm('submit')}
              </button>
            </form>

            <div className="contact-direct">
              <h3>{t('directTitle')}</h3>
              <a href={`mailto:${SITE.email}`} className="contact-item">
                <div className="contact-icon">✉️</div>
                <span>{SITE.email}</span>
              </a>
              <a
                href={SITE.whatsapp}
                className="contact-item"
                target="_blank"
                rel="noreferrer"
              >
                <div className="contact-icon">💬</div>
                <span>WhatsApp</span>
              </a>
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <span>{t('locationLabel')}</span>
              </div>
            </div>
          </div>

          <div id="agenda" className="contact-agenda-wrap reveal reveal-delay-1">
            <h2>{t('agendaTitle')}</h2>
            <p className="contact-form-sub">{t('agendaSub')}</p>
            <div className="cal-embed">
              <Cal
                namespace="diagnostico"
                calLink={SITE.calLink}
                style={{ width: '100%', height: '100%', overflow: 'scroll' }}
                config={{ layout: 'month_view', theme: 'dark' }}
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
