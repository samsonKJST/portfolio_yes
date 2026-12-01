<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAdminAuth } from '../../composables/useAdminAuth'

const route = useRoute()
const router = useRouter()
const { signIn, requestPasswordReset, authLoading } = useAdminAuth()

const email = ref('')
const password = ref('')
const showPassword = ref(false)
const errorMessage = ref('')

const showResetForm = ref(false)
const resetEmail = ref('')
const resetInfoMessage = ref('')
const resetErrorMessage = ref('')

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

function openResetForm() {
  showResetForm.value = true
  resetEmail.value = email.value
  resetInfoMessage.value = ''
  resetErrorMessage.value = ''
}

function closeResetForm() {
  showResetForm.value = false
  resetErrorMessage.value = ''
}

async function handleResetRequest() {
  resetErrorMessage.value = ''
  resetInfoMessage.value = ''
  const result = await requestPasswordReset(resetEmail.value)
  if (!result.ok) {
    resetErrorMessage.value = result.error || 'Une erreur est survenue.'
    return
  }
  resetInfoMessage.value =
    "Si un compte administrateur existe pour cette adresse, un e-mail de récupération vient d'être envoyé. Pensez à vérifier vos spams."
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
            <div class="pt-1 text-right">
              <button
                type="button"
                class="font-label-sm text-label-sm text-secondary font-semibold hover:underline"
                @click="openResetForm"
              >
                Mot de passe oublié ?
              </button>
            </div>
          </div>

          <div
            v-if="showResetForm"
            class="p-4 rounded-xl bg-surface-container-low border border-outline-variant/40 space-y-4"
          >
            <div class="flex items-center justify-between gap-2">
              <h2 class="font-label-lg text-label-lg text-primary font-semibold flex items-center gap-2">
                <span class="material-symbols-outlined text-[20px] text-secondary">lock_reset</span>
                Récupération du mot de passe
              </h2>
              <button
                type="button"
                class="p-1 text-on-surface-variant hover:text-primary"
                title="Fermer"
                @click="closeResetForm"
              >
                <span class="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <p class="font-body-sm text-body-sm text-on-surface-variant">
              Saisissez l'adresse e-mail du compte administrateur pour recevoir un lien sécurisé de réinitialisation.
            </p>

            <div
              v-if="resetInfoMessage"
              role="status"
              class="p-3.5 rounded-xl bg-secondary-fixed text-on-secondary-fixed font-body-sm text-body-sm flex items-start gap-2.5 border border-secondary/20"
            >
              <span class="material-symbols-outlined text-[20px] shrink-0">mark_email_read</span>
              <span>{{ resetInfoMessage }}</span>
            </div>

            <div
              v-if="resetErrorMessage"
              role="alert"
              class="p-3.5 rounded-xl bg-error-container text-on-error-container font-body-sm text-body-sm flex items-start gap-2.5 border border-error/20"
            >
              <span class="material-symbols-outlined text-[20px] shrink-0">gpp_bad</span>
              <span>{{ resetErrorMessage }}</span>
            </div>

            <form class="space-y-3" @submit.prevent="handleResetRequest">
              <div class="space-y-1.5">
                <label class="block font-label-md text-label-md text-primary font-semibold" for="admin-reset-email">
                  Adresse e-mail administrateur
                </label>
                <input
                  id="admin-reset-email"
                  v-model="resetEmail"
                  type="email"
                  required
                  autocomplete="email"
                  :disabled="authLoading"
                  placeholder="admin@exemple.com"
                  class="w-full px-4 py-2.5 rounded-xl bg-surface-container-low text-primary font-body-sm text-body-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-secondary disabled:opacity-60"
                />
              </div>

              <button
                type="submit"
                :disabled="authLoading"
                class="w-full py-3 bg-primary hover:bg-primary-container text-on-primary rounded-xl font-label-lg text-label-lg transition-all shadow-md flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <span class="material-symbols-outlined text-[18px]">
                  {{ authLoading ? 'progress_activity' : 'send' }}
                </span>
                <span>{{ authLoading ? 'Envoi en cours...' : 'Envoyer le lien de récupération' }}</span>
              </button>
            </form>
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
