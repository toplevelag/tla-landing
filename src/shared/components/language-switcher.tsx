'use client'

import { useLocale, useTranslations } from 'next-intl'
import { useTransition } from 'react'
import { usePathname, useRouter } from '@/i18n/navigation'
import type { Locale } from '@/i18n/routing'

export function LanguageSwitcher() {
  const locale = useLocale() as Locale
  const router = useRouter()
  const pathname = usePathname()
  const [isPending, startTransition] = useTransition()
  const t = useTranslations('languageSwitcher')

  const switchTo = (next: Locale) => {
    if (next === locale) return
    startTransition(() => {
      router.replace(pathname, { locale: next })
    })
  }

  return (
    <div
      className="lang-switcher"
      role="group"
      aria-label={t('label')}
      data-pending={isPending || undefined}
    >
      <button
        type="button"
        className={locale === 'en' ? 'active' : ''}
        onClick={() => switchTo('en')}
        aria-pressed={locale === 'en'}
      >
        {t('en')}
      </button>
      <span className="lang-switcher-divider" aria-hidden="true">
        |
      </span>
      <button
        type="button"
        className={locale === 'es' ? 'active' : ''}
        onClick={() => switchTo('es')}
        aria-pressed={locale === 'es'}
      >
        {t('es')}
      </button>
    </div>
  )
}
