import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { Footer } from '@/shared/components/footer'
import { Navbar } from '@/shared/components/navbar'
import { PageHero } from '@/shared/components/page-hero'
import { RevealOnScroll } from '@/shared/components/reveal-on-scroll'
import { PrivacyEn } from './privacy-en'
import { PrivacyEs } from './privacy-es'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'legal' })
  const tMeta = await getTranslations({ locale, namespace: 'meta' })
  return {
    title: `${t('privacyTitle')} ${t('privacyTitleHighlight')} — ${tMeta('name')}`,
    description:
      locale === 'en'
        ? 'How we collect, use, and protect your personal information at Top Level Agency.'
        : 'Cómo recopilamos, usamos y protegemos tu información personal en Top Level Agency.',
  }
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)
  const t = await getTranslations('legal')

  return (
    <>
      <Navbar />
      <RevealOnScroll />

      <PageHero
        tag={t('tag')}
        title={
          <>
            {t('privacyTitle')} <span>{t('privacyTitleHighlight')}</span>
          </>
        }
        subtitle={t('lastUpdated')}
      />

      <section className="legal-section">
        {locale === 'en' ? <PrivacyEn /> : <PrivacyEs />}
      </section>

      <Footer />
    </>
  )
}
