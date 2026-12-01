import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim() || ''
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() ||
  ''

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey)

if (!isSupabaseConfigured) {
  console.warn(
    '[Supabase] Variables manquantes : renseignez VITE_SUPABASE_URL et VITE_SUPABASE_PUBLISHABLE_KEY dans .env.'
  )
}

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null

/**
 * Vérifie la connectivité en lecture seule avec Supabase.
 * @returns {Promise<{ ok: boolean, error: string | null }>}
 */
export async function checkSupabaseConnection() {
  if (!supabase) {
    return { ok: false, error: 'Client Supabase non configuré.' }
  }
  const { error } = await supabase.from('profiles').select('id').limit(1)
  if (error) {
    return { ok: false, error: error.message }
  }
  return { ok: true, error: null }
}
