<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAdminAuth } from '../../composables/useAdminAuth'

const route = useRoute()
const router = useRouter()
const { signIn, authLoading } = useAdminAuth()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const errorMessage = ref('')

async function handleLogin() {
  errorMessage.value = ''
  const result = await signIn(email.value, password.value)
  if (!result.ok) {
    errorMessage.value = result.error || 'Identifiants invalides.'
    return
  }

  const target = typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/admin')
    ? route.query.redirect
    : '/admin'
  router.replace(target)
}
</script>

<template>
  <div class="min-h-screen bg-surface flex flex-col items-center justify-center p-4 sm:p-6">
    <div class="w-full max-w-md space-y-6">
      <div class="text-center space-y-2">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-code-metric text-code-metric font-semibold">
          <span class="w-2 h-2 rounded-full bg-secondary"></span>
          CONSOLE D'ADMINISTRATION SÉCURISÉE
        </div>
        <h1 class="font-headline-lg text-headline-lg text-primary tracking-tight">
          Portfolio Jean Yves Diomandé
        </h1>
        <p class="font-body-sm text-body-sm text-on-surface-variant">
          Connexion réservée à l'administrateur autorisé via Supabase Auth.
        </p>
      </div>

      <div class="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-xl border border-outline-variant/40 space-y-5">
        <div
          v-if="errorMessage"
          role="alert"
          class="p-3.5 rounded-xl bg-error-container text-on-error-container font-body-sm text-body-sm flex items-start gap-2.5 border border-error/20"
        >
          <span class="material-symbols-outlined text-[20px] shrink-0">gpp_bad</span>
          <span>{{ errorMessage }}</span>
        </div>

        <form class="space-y-4" @submit.prevent="handleLogin">
          <div class="space-y-1.5">
            <label class="block font-label-md text-label-md text-primary font-semibold" for="admin-email">
              Adresse email administrateur
            </label>
            <input
              id="admin-email"
              v-model="email"
              type="email"
              required
              autocomplete="email"
              :disabled="authLoading"
              placeholder="admin@exemple.com"
              class="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-primary font-body-sm text-body-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-secondary disabled:opacity-60"
            />
          </div>

          <div class="space-y-1.5">
            <label class="block font-label-md text-label-md text-primary font-semibold" for="admin-password">
              Mot de passe
            </label>
            <div class="relative">
              <input
                id="admin-password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                required
                autocomplete="current-password"
                :disabled="authLoading"
                placeholder="••••••••••••"
                class="w-full px-4 py-2.5 pr-11 rounded-xl bg-surface-container-low text-primary font-body-sm text-body-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-secondary disabled:opacity-60"
              />
              <button
                type="button"
                class="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant hover:text-primary"
                @click="showPassword = !showPassword"
              >
                <span class="material-symbols-outlined text-[20px]">
                  {{ showPassword ? 'visibility_off' : 'visibility' }}
                </span>
              </button>
            </div>
          </div>

          <button
            type="submit"
            :disabled="authLoading"
            class="w-full py-3 bg-primary hover:bg-primary-container text-on-primary rounded-xl font-label-lg text-label-lg transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-60"
          >
            <span class="material-symbols-outlined text-[18px]">
              {{ authLoading ? 'progress_activity' : 'lock_open' }}
            </span>
            <span>{{ authLoading ? 'Vérification en cours...' : 'Se connecter à l’administration' }}</span>
          </button>
        </form>

        <div class="pt-3 border-t border-surface-container flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
          <span class="flex items-center gap-1">
            <span class="material-symbols-outlined text-[15px] text-secondary">verified_user</span>
            RLS &amp; Rôle Admin requis
          </span>
          <RouterLink to="/" class="text-secondary font-semibold hover:underline flex items-center gap-1">
            <span class="material-symbols-outlined text-[15px]">arrow_back</span>
            Retour au site
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
