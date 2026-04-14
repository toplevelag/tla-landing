import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'
import { Footer } from '@/shared/components/footer'
import { Navbar } from '@/shared/components/navbar'
import { PageHero } from '@/shared/components/page-hero'
import { RevealOnScroll } from '@/shared/components/reveal-on-scroll'
import { SERVICES_META } from '@/shared/constants/site'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'services' })
  const tMeta = await getTranslations({ locale, namespace: 'meta' })
  return {
    title: `${t('tag')} — ${tMeta('name')}`,
    description: t('heroSubtitle'),
  }
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('services')
  const tItems = await getTranslations('services.items')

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

      <section className="services-detail">
        {SERVICES_META.map((s, i) => {
          const deliverables = tItems.raw(`${s.id}.deliverables`) as string[]
          const useCases = tItems.raw(`${s.id}.useCases`) as string[]
          return (
            <article
              id={s.id}
              key={s.id}
              className={`service-detail-card reveal ${i % 2 === 1 ? 'reverse' : ''}`}
            >
              <div className="service-detail-visual">
                <div className="service-detail-icon">{s.icon}</div>
                <div className="service-detail-glow"></div>
              </div>
              <div className="service-detail-content">
                <div className="section-tag">
                  {t('sectionLabel')} 0{i + 1}
                </div>
                <h2>{tItems(`${s.id}.title`)}</h2>
                <p className="service-detail-long">
                  {tItems(`${s.id}.long`)}
                </p>

                <div className="service-detail-grid">
                  <div>
                    <h4>{t('deliverablesHeading')}</h4>
                    <ul className="service-detail-list">
                      {deliverables.map((d) => (
                        <li key={d}>
                          <span className="check">✓</span> {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>{t('useCasesHeading')}</h4>
                    <ul className="service-detail-list">
                      {useCases.map((u) => (
                        <li key={u}>
                          <span className="dot">•</span> {u}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="service-detail-cta">
                  <Link href="/contact" className="btn-primary">
                    {t('cardWant')}
                  </Link>
                  <Link href="/contact#agenda" className="btn-secondary">
                    {t('cardSchedule')}
                  </Link>
                </div>
              </div>
            </article>
          )
        })}
      </section>

      <section id="cta">
        <div className="cta-box">
          <div
            className="section-tag reveal"
            style={{ justifyContent: 'center' }}
          >
            {t('ctaTag')}
          </div>
          <h2 className="reveal reveal-delay-1">
            {t('ctaTitlePre')}{' '}
            <span style={{ color: 'var(--purple-neon)' }}>
              {t('ctaTitleHighlight')}
            </span>{' '}
            {t('ctaTitlePost')}
          </h2>
          <p className="reveal reveal-delay-2">{t('ctaSubtitle')}</p>
          <div className="cta-buttons reveal reveal-delay-3">
            <Link href="/contact#agenda" className="btn-primary">
              {t('ctaButton')}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
