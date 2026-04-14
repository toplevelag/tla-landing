import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en', 'es'],
  defaultLocale: 'en',
  // Prefijo en la URL siempre ('/' redirige a /en o /es según navegador)
  localePrefix: 'always',
})

export type Locale = (typeof routing.locales)[number]
