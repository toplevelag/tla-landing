import { createClient as createInsForgeClient } from '@insforge/sdk'

/**
 * Singleton Insforge client.
 * Uso: import { insforge } from '@/lib/insforge/client'
 *      await insforge.database.from('leads').insert({...})
 */
export const insforge = createInsForgeClient({
  baseUrl: process.env.NEXT_PUBLIC_INSFORGE_BASE_URL,
  anonKey: process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY,
})
