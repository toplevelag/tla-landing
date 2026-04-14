import { NextResponse } from 'next/server'
import { insforge } from '@/lib/insforge/client'
import { SERVICE_LABELS, contactSchema } from '@/shared/lib/contact-schema'

/**
 * POST /api/contact
 *
 * 1. Valida el payload con Zod
 * 2. Guarda el lead en Insforge (tabla `leads`)
 * 3. Dispara el webhook de n8n para automatizar emails / Slack / etc.
 *
 * Si la env var `INSFORGE` o `N8N_WEBHOOK_URL` no están configuradas,
 * el handler degrada con gracia: loguea y devuelve éxito (modo dev).
 */
export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json(
      { error: 'JSON inválido' },
      { status: 400 }
    )
  }

  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Datos inválidos' },
      { status: 400 }
    )
  }

  // Map service ID → canonical Spanish label (what Airtable and n8n expect)
  const serviceLabel = parsed.data.service
    ? SERVICE_LABELS[parsed.data.service] ?? null
    : null

  const lead = {
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone || null,
    company: parsed.data.company || null,
    service: serviceLabel,
    message: parsed.data.message,
    source: 'website',
    locale: parsed.data.locale || 'en',
    created_at: new Date().toISOString(),
  }

  // ── Save to Insforge ──
  const insforgeConfigured =
    !!process.env.NEXT_PUBLIC_INSFORGE_BASE_URL &&
    !!process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY &&
    process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY !== 'tu_anon_key_aqui'

  if (insforgeConfigured) {
    try {
      const { error } = await insforge.database.from('leads').insert(lead)
      if (error) {
        console.error('[contact] Insforge insert error:', error)
        return NextResponse.json(
          { error: 'No se pudo guardar el lead' },
          { status: 500 }
        )
      }
    } catch (err) {
      console.error('[contact] Insforge exception:', err)
      return NextResponse.json(
        { error: 'No se pudo guardar el lead' },
        { status: 500 }
      )
    }
  } else {
    console.warn('[contact] Insforge no configurado — skip insert. Lead:', lead)
  }

  // ── Trigger n8n webhook ──
  const n8nUrl = process.env.N8N_WEBHOOK_URL
  if (n8nUrl) {
    try {
      // Fire-and-forget: no bloqueamos la respuesta al usuario
      fetch(n8nUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
      }).catch((err) => console.error('[contact] n8n webhook error:', err))
    } catch (err) {
      console.error('[contact] n8n trigger exception:', err)
    }
  } else {
    console.warn('[contact] N8N_WEBHOOK_URL no configurado — skip webhook')
  }

  return NextResponse.json({ ok: true })
}
