/**
 * Top Level Agency — Structural site data
 *
 * Este archivo contiene SOLO los datos estructurales (IDs, iconos, paths,
 * slugs externos). Todo el copy traducible vive en `messages/{en,es}.json`.
 *
 * Para iterar por servicios/proyectos/procesos/valores en las páginas,
 * usa los arrays META exportados aquí y lee los textos por ID via
 * useTranslations() en cliente o getTranslations() en servidor.
 */

export const SITE = {
  email: 'hola@toplevelagency.com',
  whatsapp: 'https://wa.me/13521234567',
  // Cal.com user/event slug — formato: usuario/evento
  calLink: 'toplevelagency/diagnostico',
} as const

export const NAV_LINKS = [
  { href: '/services', key: 'services' },
  { href: '/projects', key: 'projects' },
  { href: '/process', key: 'process' },
  { href: '/about', key: 'about' },
  { href: '/contact', key: 'contact' },
] as const

export const LEGAL_LINKS = [
  { href: '/privacy', key: 'privacy' },
  { href: '/terms', key: 'terms' },
  { href: '/opt-in', key: 'optIn' },
] as const

/**
 * SERVICES — orden y metadatos estructurales.
 * Los textos (title, short, long, deliverables, useCases) se leen de
 * `messages/*.json` bajo `services.items.{id}.{field}`.
 */
export const SERVICES_META = [
  { id: 'ai-agents', icon: '🤖', deliverables: 6, useCases: 4 },
  { id: 'automation', icon: '⚡', deliverables: 6, useCases: 4 },
  { id: 'custom-software', icon: '💻', deliverables: 6, useCases: 4 },
  { id: 'ai-consulting', icon: '🧭', deliverables: 6, useCases: 4 },
] as const

export type ServiceId = (typeof SERVICES_META)[number]['id']

/**
 * PROJECTS — orden y metadatos estructurales.
 * Los textos (name, tagline, description, long, tags, kpis) se leen de
 * `messages/*.json` bajo `projects.items.{slug}.{field}`.
 */
export const PROJECTS_META = [
  { slug: 'blitzsend', emoji: '⚡', tags: 3, kpis: 2 },
  { slug: 'propmanager-ai', emoji: '🏠', tags: 3, kpis: 2 },
  { slug: 'silvia-spa', emoji: '🎙️', tags: 3, kpis: 2 },
] as const

export type ProjectSlug = (typeof PROJECTS_META)[number]['slug']

/**
 * PROCESS — las 4 fases en orden.
 * Los textos (title, short, long, deliverables) se leen de
 * `messages/*.json` bajo `process.steps.{num}.{field}`.
 */
export const PROCESS_META = [
  { num: '01', deliverables: 4 },
  { num: '02', deliverables: 5 },
  { num: '03', deliverables: 5 },
  { num: '04', deliverables: 5 },
] as const

/**
 * WHY_US — razones para elegirnos (bloque "Por qué elegirnos").
 * Los textos (title, description) se leen de
 * `messages/*.json` bajo `whyUs.items.{id}.{field}`.
 */
export const WHY_US_META = [
  { id: 'fast', icon: '🚀' },
  { id: 'stack', icon: '🛠️' },
  { id: 'bilingual', icon: '🌎' },
  { id: 'factory', icon: '🏭' },
  { id: 'measurable', icon: '📊' },
  { id: 'flexible', icon: '🤝' },
] as const

/**
 * Stack visible en el marquee y en /about.
 */
export const STACK = [
  'n8n',
  'VAPI',
  'OpenAI',
  'Anthropic Claude',
  'Stripe',
  'Twilio',
  'Next.js',
  'Make.com',
  'Go High Level',
  'Cloudflare',
  'Supabase',
  'DocuSign',
] as const

/**
 * Opciones del <select> de servicio en el formulario de contacto.
 * El VALUE enviado al API es el ID estable; el LABEL se traduce via
 * `contact.serviceOptions.{id}` en messages/*.json.
 */
export const SERVICE_OPTIONS = [
  'ai-agents',
  'automation',
  'custom-software',
  'ai-consulting',
] as const

export type ServiceOption = (typeof SERVICE_OPTIONS)[number]
