import { computed, ref } from 'vue'
import { isSupabaseConfigured, supabase } from '../lib/supabase'

const session = ref(null)
const user = ref(null)
const authLoading = ref(false)
const authReady = ref(false)

let initPromise = null
let authSubscription = null

export const isAdmin = computed(() => {
  return Boolean(user.value && user.value.app_metadata?.role === 'admin')
})

export async function ensureAuthReady() {
  if (!isSupabaseConfigured || !supabase) {
    authReady.value = true
    return
  }

  if (authReady.value) {
    return
  }

  if (!initPromise) {
    initPromise = (async () => {
      try {
        const { data } = await supabase.auth.getSession()
        session.value = data?.session || null
        user.value = data?.session?.user || null

        if (!authSubscription) {
          const { data: listenerData } = supabase.auth.onAuthStateChange((_event, nextSession) => {
            session.value = nextSession || null
            user.value = nextSession?.user || null
          })
          authSubscription = listenerData?.subscription || null
        }
      } finally {
        authReady.value = true
      }
    })()
  }

  return initPromise
}

export function useAdminAuth() {
  if (!authReady.value && !initPromise) {
    ensureAuthReady()
  }

  async function signIn(email, password) {
    if (!isSupabaseConfigured || !supabase) {
      return { ok: false, error: 'Client Supabase non configuré (.env).' }
    }

    const cleanEmail = String(email || '').trim()
    if (!cleanEmail || !password) {
      return { ok: false, error: 'Veuillez renseigner votre email et votre mot de passe.' }
    }

    authLoading.value = true
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password
      })

      if (error) {
        return { ok: false, error: error.message }
      }

      const signedUser = data?.user || null
      if (signedUser?.app_metadata?.role !== 'admin') {
        await supabase.auth.signOut()
        session.value = null
        user.value = null
        return {
          ok: false,
          error: "Accès refusé : ce compte n'est pas autorisé en tant qu'administrateur."
        }
      }

      session.value = data.session
      user.value = signedUser
      return { ok: true, error: null }
    } catch (err) {
      return { ok: false, error: err?.message || 'Erreur lors de la connexion.' }
    } finally {
      authLoading.value = false
    }
  }

  async function signOut() {
    if (!supabase) return
    authLoading.value = true
    try {
      await supabase.auth.signOut()
      session.value = null
      user.value = null
    } finally {
      authLoading.value = false
    }
  }

  return {
    session,
    user,
    isAdmin,
    authLoading,
    authReady,
    signIn,
    signOut,
    ensureAuthReady
  }
}
