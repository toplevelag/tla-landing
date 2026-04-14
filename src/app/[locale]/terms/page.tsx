import { getTranslations, setRequestLocale } from 'next-intl/server'
import type { Metadata } from 'next'
import { Footer } from '@/shared/components/footer'
import { Navbar } from '@/shared/components/navbar'
import { PageHero } from '@/shared/components/page-hero'
import { RevealOnScroll } from '@/shared/components/reveal-on-scroll'
import { TermsEn } from './terms-en'
import { TermsEs } from './terms-es'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'legal' })
  const tMeta = await getTranslations({ locale, namespace: 'meta' })
  return {
    title: `${t('termsTitle')} ${t('termsTitleHighlight')} — ${tMeta('name')}`,
    description:
      locale === 'en'
        ? 'Website terms of use and general service conditions of Top Level Agency.'
        : 'Términos de uso del sitio web y condiciones generales de los servicios de Top Level Agency.',
  }
}

export default async function TermsPage({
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
            {t('termsTitle')} <span>{t('termsTitleHighlight')}</span>
          </>
        }
        subtitle={t('lastUpdated')}
      />

      <section className="legal-section">
        {locale === 'en' ? <TermsEn /> : <TermsEs />}
      </section>

      <Footer />
    </>
  )
}
