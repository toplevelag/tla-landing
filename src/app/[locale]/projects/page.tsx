import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { Link } from '@/i18n/navigation'
import { Footer } from '@/shared/components/footer'
import { Navbar } from '@/shared/components/navbar'
import { PageHero } from '@/shared/components/page-hero'
import { RevealOnScroll } from '@/shared/components/reveal-on-scroll'
import { PROJECTS_META } from '@/shared/constants/site'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'projects' })
  const tMeta = await getTranslations({ locale, namespace: 'meta' })
  return {
    title: `${t('tag')} — ${tMeta('name')}`,
    description: t('heroSubtitle'),
  }
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('projects')
  const tItems = await getTranslations('projects.items')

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

      <section className="projects-detail">
        {PROJECTS_META.map((p, i) => {
          const tags = tItems.raw(`${p.slug}.tags`) as string[]
          const kpis = tItems.raw(`${p.slug}.kpis`) as {
            num: string
            label: string
          }[]
          return (
            <article
              id={p.slug}
              key={p.slug}
              className={`project-detail reveal ${i % 2 === 1 ? 'reverse' : ''}`}
            >
              <div className="project-detail-visual">
                <span className="project-detail-emoji">{p.emoji}</span>
              </div>
              <div className="project-detail-content">
                <div className="project-tags">
                  {tags.map((tag) => (
                    <span className="ptag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                <h2>{tItems(`${p.slug}.name`)}</h2>
                <p className="project-detail-tagline">
                  {tItems(`${p.slug}.tagline`)}
                </p>
                <p className="project-detail-long">
                  {tItems(`${p.slug}.long`)}
                </p>
                <div className="project-detail-kpis">
                  {kpis.map((k, ki) => (
                    <div className="project-detail-kpi" key={ki}>
                      <span className="kpi-num">{k.num}</span>
                      <span className="kpi-label">{k.label}</span>
                    </div>
                  ))}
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
