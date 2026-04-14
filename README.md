# Top Level Agency — Landing

> Business Height Without Limits.

Landing bilingüe (EN / ES) de [Top Level Agency](https://toplevelagency.com) — agencia de IA en Ocala, Florida.
Agentes conversacionales, automatización de procesos y software a medida para el mercado bilingüe EN/ES.

## Stack

| Capa | Tecnología |
|---|---|
| Framework | Next.js 16 + React 19 + TypeScript |
| Estilos | Tailwind CSS 4 + CSS custom (dark/purple aesthetic) |
| i18n | next-intl (path-based `/en`, `/es`, auto-detect del browser) |
| Validación | Zod |
| Backend | [InsForge](https://insforge.dev) (Auth + Postgres + RLS) |
| Automatización | [n8n](https://n8n.io) self-hosted (Gmail + Twilio WhatsApp + Airtable) |
| Agenda | [Cal.com](https://cal.com) inline embed |
| Deploy | Vercel |

## Estructura de rutas

```
/                 → auto-redirect a /en o /es (según Accept-Language)
/en               /es              → Home
/en/services      /es/services     → Servicios
/en/projects      /es/projects     → Proyectos
/en/process       /es/process      → Proceso
/en/about         /es/about        → Nosotros
/en/contact       /es/contact      → Contacto (form + Cal.com)
/en/privacy       /es/privacy      → Privacy Policy
/en/terms         /es/terms        → Terms & Conditions
```

El navegador detecta tu idioma al entrar; el toggle **EN | ES** en la navbar permite cambiar manualmente en cualquier momento.

## Arquitectura del flujo de contacto

```
Formulario  →  /api/contact  →  ├─ InsForge `leads` table (storage)
                                └─ n8n webhook
                                       ↓
                                   Normalize Payload
                                       ├─→ Gmail (confirmación al lead)
                                       ├─→ Twilio WhatsApp (notificación al owner)
                                       └─→ Airtable (CRM con status tracking)
```

## Setup local

```bash
npm install
cp .env.local.example .env.local  # editar con tus credenciales
npm run dev
```

Variables en `.env.local`:

- `NEXT_PUBLIC_INSFORGE_BASE_URL` — `https://{appkey}.{region}.insforge.app`
- `NEXT_PUBLIC_INSFORGE_ANON_KEY` — `ik_...` del dashboard InsForge
- `N8N_WEBHOOK_URL` — URL production del webhook en n8n *(opcional — si está vacío el form sigue funcionando pero no dispara n8n)*

## i18n

- Todos los textos viven en [`messages/en.json`](messages/en.json) y [`messages/es.json`](messages/es.json).
- Los datos estructurales (IDs, iconos, emojis, stack) viven en [`src/shared/constants/site.ts`](src/shared/constants/site.ts).
- Las páginas iteran sobre arrays `*_META` y leen los textos por ID vía `useTranslations()` o `getTranslations()`.
- Las páginas legales (privacy, terms) tienen contenido en componentes `privacy-en.tsx` / `privacy-es.tsx` (prosa larga con JSX).

## n8n workflow

El workflow canónico está versionado en [`n8n/contact-lead-workflow.json`](n8n/contact-lead-workflow.json). Para importarlo:

1. n8n → Workflows → **+** → **Import from File**
2. Selecciona el JSON
3. Conecta credenciales: Gmail OAuth, Twilio API, Airtable Personal Access Token
4. Toggle **Active**

## Base de datos (InsForge)

Tabla `leads`:

| Campo | Tipo |
|---|---|
| `id` | UUID (PK, default `gen_random_uuid()`) |
| `name` | TEXT |
| `email` | TEXT |
| `phone` | TEXT (nullable) |
| `company` | TEXT (nullable) |
| `service` | TEXT (nullable) — etiqueta canónica del servicio |
| `message` | TEXT |
| `source` | TEXT (default `website`) |
| `locale` | TEXT (default `en`) |
| `created_at` | TIMESTAMPTZ |

RLS habilitado. Policy `anon_insert_leads` permite `INSERT` desde el cliente anónimo.

## Licencia

© 2026 Top Level Agency LLC — Ocala, Florida.
