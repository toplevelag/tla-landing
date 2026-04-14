import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'
import { Footer } from '@/shared/components/footer'
import { Navbar } from '@/shared/components/navbar'
import { PageHero } from '@/shared/components/page-hero'
import { RevealOnScroll } from '@/shared/components/reveal-on-scroll'
import { STACK, WHY_US_META } from '@/shared/constants/site'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'about' })
  const tMeta = await getTranslations({ locale, namespace: 'meta' })
  return {
    title: `${t('tag')} — ${tMeta('name')}`,
    description: t('heroSubtitle'),
  }
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('about')
  const tWhy = await getTranslations('whyUs.items')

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

      <section className="about-mission">
        <div className="about-mission-inner reveal">
          <div className="section-tag">{t('missionTag')}</div>
          <h2>
            {t('missionTitlePre')}{' '}
            <span style={{ color: 'var(--purple-neon)' }}>
              {t('missionTitleHighlight')}
            </span>{' '}
            {t('missionTitlePost')}
          </h2>
          <p>{t('missionP1')}</p>
          <p>{t('missionP2')}</p>
        </div>
      </section>

      <section className="about-values">
        <div
          className="section-center"
          style={{ maxWidth: '600px', margin: '0 auto' }}
        >
          <div className="section-tag reveal">{t('valuesTag')}</div>
          <h2 className="section-title reveal reveal-delay-1">
            {t('valuesTitlePre')} <span>{t('valuesTitleHighlight')}</span>{' '}
            {t('valuesTitlePost')}
          </h2>
        </div>
        <div className="why-grid" style={{ marginTop: '60px' }}>
          {WHY_US_META.map((w, i) => (
            <div
              className={`why-item reveal reveal-delay-${(i % 4) + 1}`}
              key={w.id}
            >
              <div className="why-icon">{w.icon}</div>
              <div>
                <h4>{tWhy(`${w.id}.title`)}</h4>
                <p>{tWhy(`${w.id}.description`)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="about-stack">
        <div className="section-center reveal">
          <div className="section-tag" style={{ justifyContent: 'center' }}>
            {t('stackTag')}
          </div>
          <h2 className="section-title">
            {t('stackTitlePre')} <span>{t('stackTitleHighlight')}</span>{' '}
            {t('stackTitlePost')}
          </h2>
          <p className="section-sub">{t('stackSubtitle')}</p>
        </div>
        <div className="stack-grid reveal">
          {STACK.map((tool) => (
            <div className="stack-item" key={tool}>
              <span className="marquee-dot"></span>
              {tool}
            </div>
          ))}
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
            </span>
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
