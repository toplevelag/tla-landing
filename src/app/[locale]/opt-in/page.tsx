import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'
import { Footer } from '@/shared/components/footer'
import { Navbar } from '@/shared/components/navbar'
import { PageHero } from '@/shared/components/page-hero'
import { RevealOnScroll } from '@/shared/components/reveal-on-scroll'
import { SITE } from '@/shared/constants/site'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'optIn' })
  const tMeta = await getTranslations({ locale, namespace: 'meta' })
  return {
    title: `SMS & WhatsApp Opt-In — ${tMeta('name')}`,
    description: t('heroSubtitle'),
    // Make sure this page is indexable — Twilio reviewers need to find it
    robots: {
      index: true,
      follow: true,
    },
  }
}

export default async function OptInPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('optIn')
  const whatItems = t.raw('whatItems') as string[]
  const whatNotItems = t.raw('whatNotItems') as string[]

  return (
    <>
      <Navbar />
      <RevealOnScroll />

      <PageHero
        tag={t('tag')}
        title={
          <>
            {t('heroTitlePre')} <span>{t('heroTitleHighlight')}</span>{' '}
            {t('heroTitlePost')}
          </>
        }
        subtitle={t('heroSubtitle')}
      />

      <section className="legal-section">
        <article className="legal-content reveal">
          <p className="legal-intro">
            {t('introP1')}
            <br />
            <br />
            {t('introP2')}
          </p>

          <h2>{t('whatTitle')}</h2>
          <ul>
            {whatItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h2>{t('whatNotTitle')}</h2>
          <ul>
            {whatNotItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h2>{t('frequencyTitle')}</h2>
          <p>
            <strong>{t('frequencyText')}</strong>
          </p>

          <h2>{t('samplesTitle')}</h2>
          <p>{t('samplesSub')}</p>

          <div className="opt-in-sample">
            <div className="opt-in-sample-label">{t('sampleLabel1')}</div>
            <blockquote>{t('sample1')}</blockquote>
          </div>

          <div className="opt-in-sample">
            <div className="opt-in-sample-label">{t('sampleLabel2')}</div>
            <blockquote>{t('sample2')}</blockquote>
          </div>

          <h2>{t('howToOptInTitle')}</h2>
          <p>{t('howToOptIn')}</p>

          <h2>{t('stopTitle')}</h2>
          <p>{t('stopText')}</p>

          <h2>{t('helpTitle')}</h2>
          <p>{t('helpText')}</p>

          <h2>{t('ratesTitle')}</h2>
          <p>{t('ratesText')}</p>

          <p>
            <strong>Top Level Agency LLC</strong>
            <br />
            Ocala, Florida · USA
            <br />
            Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            <Link href="/privacy">Privacy Policy</Link> ·{' '}
            <Link href="/terms">Terms &amp; Conditions</Link>
          </p>
        </article>
      </section>

      <section id="cta">
        <div className="cta-box">
          <div
            className="section-tag reveal"
            style={{ justifyContent: 'center' }}
          >
            {t('readyTitle')}
          </div>
          <p className="reveal reveal-delay-2">{t('readySub')}</p>
          <div className="cta-buttons reveal reveal-delay-3">
            <Link href="/contact" className="btn-primary">
              {t('readyCta')}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
