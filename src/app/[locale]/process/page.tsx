import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'
import { Footer } from '@/shared/components/footer'
import { Navbar } from '@/shared/components/navbar'
import { PageHero } from '@/shared/components/page-hero'
import { RevealOnScroll } from '@/shared/components/reveal-on-scroll'
import { PROCESS_META } from '@/shared/constants/site'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'process' })
  const tMeta = await getTranslations({ locale, namespace: 'meta' })
  return {
    title: `${t('tag')} — ${tMeta('name')}`,
    description: t('heroSubtitle'),
  }
}

export default async function ProcessPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('process')
  const tSteps = await getTranslations('process.steps')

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

      <section className="process-detail">
        <div className="process-timeline">
          {PROCESS_META.map((step, i) => {
            const deliverables = tSteps.raw(
              `${step.num}.deliverables`
            ) as string[]
            return (
              <article key={step.num} className="process-timeline-step reveal">
                <div className="process-timeline-num">
                  <span>{step.num}</span>
                </div>
                <div className="process-timeline-content">
                  <h2>{tSteps(`${step.num}.title`)}</h2>
                  <p className="process-timeline-long">
                    {tSteps(`${step.num}.long`)}
                  </p>
                  <div className="process-timeline-deliverables">
                    <h4>{t('deliverablesHeading')}</h4>
                    <ul>
                      {deliverables.map((d) => (
                        <li key={d}>
                          <span className="check">✓</span> {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                {i < PROCESS_META.length - 1 && (
                  <div className="process-timeline-connector"></div>
                )}
              </article>
            )
          })}
        </div>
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
