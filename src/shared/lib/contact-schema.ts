import { z } from 'zod'
import { SERVICE_OPTIONS } from '@/shared/constants/site'

/**
 * Versión del texto de consentimiento SMS.
 * Bumpea cuando cambie el wording del checkbox.
 * Cada lead almacena la versión que aceptó — crítico para auditoría TCR.
 */
export const CONSENT_TEXT_VERSION = '1.0.0'

export const contactSchema = z
  .object({
    name: z.string().min(2).max(100),
    email: z.string().email(),
    phone: z
      .string()
      .regex(/^[+\d\s()-]{7,20}$/)
      .optional()
      .or(z.literal('')),
    company: z.string().max(120).optional().or(z.literal('')),
    service: z
      .enum(['', ...SERVICE_OPTIONS] as [string, ...string[]])
      .optional(),
    message: z.string().min(10).max(2000),
    locale: z.enum(['en', 'es']).optional(),
    smsConsent: z.boolean().optional(),
    consentText: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    // Si el usuario llena el teléfono, smsConsent debe ser true (TCR compliance).
    if (data.phone && data.phone.trim() !== '' && !data.smsConsent) {
      ctx.addIssue({
        code: 'custom',
        path: ['smsConsent'],
        message: 'consentRequired',
      })
    }
  })

export type ContactInput = z.infer<typeof contactSchema>

/**
 * Etiquetas canónicas (en español) para cada ID de servicio.
 * Se usan al enviar el lead a Airtable / n8n para mantener consistencia
 * con las opciones del singleSelect que ya existen en la tabla.
 */
export const SERVICE_LABELS: Record<string, string> = {
  'ai-agents': 'Agente de IA',
  automation: 'Automatización de Procesos',
  'custom-software': 'Software a Medida',
  'ai-consulting': 'Consultoría de IA',
}
