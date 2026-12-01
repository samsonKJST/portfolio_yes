<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAdminAuth } from '../../composables/useAdminAuth'

const router = useRouter()
const { session, authReady, authLoading, updatePassword, ensureAuthReady } = useAdminAuth()

const newPassword = ref('')
const confirmPassword = ref('')
const showNewPassword = ref(false)
const showConfirmPassword = ref(false)
const errorMessage = ref('')
const successMessage = ref(false)
const checkingSession = ref(true)

const hasRecoverySession = computed(() => Boolean(session.value?.user))

onMounted(async () => {
  await ensureAuthReady()
  checkingSession.value = false
})

async function handleReset() {
  errorMessage.value = ''

  if (!hasRecoverySession.value) {
    errorMessage.value = "Cette page n'est plus active. Le lien de récupération a expiré ou est invalide."
    return
  }

  if (newPassword.value.length < 8) {
    errorMessage.value = 'Le mot de passe doit contenir au moins 8 caractères.'
    return
  }

  if (newPassword.value !== confirmPassword.value) {
    errorMessage.value = 'Les deux mots de passe ne correspondent pas.'
    return
  }

  const result = await updatePassword(newPassword.value)
  if (!result.ok) {
    errorMessage.value = result.error || 'Impossible de mettre à jour le mot de passe.'
    return
  }

  successMessage.value = true
}

function goToLogin() {
  router.replace('/admin/login')
}
</script>

<template>
  <div class="min-h-screen bg-surface flex flex-col items-center justify-center p-4 sm:p-6">
    <div class="w-full max-w-md space-y-6">
      <div class="text-center space-y-2">
        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-code-metric text-code-metric font-semibold">
          <span class="w-2 h-2 rounded-full bg-secondary"></span>
          RÉINITIALISATION SÉCURISÉE
        </div>
        <h1 class="font-headline-lg text-headline-lg text-primary tracking-tight">
          Nouveau mot de passe
        </h1>
        <p class="font-body-sm text-body-sm text-on-surface-variant">
          Choisissez un nouveau mot de passe pour le compte administrateur via Supabase Auth.
        </p>
      </div>

      <div class="bg-surface-container-lowest rounded-2xl p-6 sm:p-8 shadow-xl border border-outline-variant/40 space-y-5">
        <div
          v-if="checkingSession || authReady === false"
          class="p-4 rounded-xl bg-surface-container-low font-body-sm text-body-sm text-on-surface-variant flex items-center gap-2.5"
        >
          <span class="material-symbols-outlined text-[20px] animate-spin">progress_activity</span>
          Vérification du lien de récupération...
        </div>

        <template v-else>
          <div
            v-if="!hasRecoverySession"
            class="space-y-4"
          >
            <div
              role="alert"
              class="p-3.5 rounded-xl bg-error-container text-on-error-container font-body-sm text-body-sm flex items-start gap-2.5 border border-error/20"
            >
              <span class="material-symbols-outlined text-[20px] shrink-0">link_off</span>
              <span>Le lien de récupération a expiré ou est invalide. Veuillez refaire une demande depuis la page de connexion.</span>
            </div>
            <button
              type="button"
              class="w-full py-3 bg-primary hover:bg-primary-container text-on-primary rounded-xl font-label-lg text-label-lg transition-all shadow-md flex items-center justify-center gap-2"
              @click="goToLogin"
            >
              <span class="material-symbols-outlined text-[18px]">arrow_back</span>
              <span>Retour à la connexion</span>
            </button>
          </div>

          <div
            v-else-if="successMessage"
            class="space-y-4"
          >
            <div
              role="status"
              class="p-3.5 rounded-xl bg-secondary-fixed text-on-secondary-fixed font-body-sm text-body-sm flex items-start gap-2.5 border border-secondary/20"
            >
              <span class="material-symbols-outlined text-[20px] shrink-0">verified_user</span>
              <span>Votre mot de passe a été mis à jour avec succès. Vous pouvez désormais vous connecter avec vos nouveaux identifiants.</span>
            </div>
            <button
              type="button"
              class="w-full py-3 bg-primary hover:bg-primary-container text-on-primary rounded-xl font-label-lg text-label-lg transition-all shadow-md flex items-center justify-center gap-2"
              @click="goToLogin"
            >
              <span class="material-symbols-outlined text-[18px]">login</span>
              <span>Aller à la connexion</span>
            </button>
          </div>

          <form v-else class="space-y-4" @submit.prevent="handleReset">
            <div
              v-if="errorMessage"
              role="alert"
              class="p-3.5 rounded-xl bg-error-container text-on-error-container font-body-sm text-body-sm flex items-start gap-2.5 border border-error/20"
            >
              <span class="material-symbols-outlined text-[20px] shrink-0">gpp_bad</span>
              <span>{{ errorMessage }}</span>
            </div>

            <div class="space-y-1.5">
              <label class="block font-label-md text-label-md text-primary font-semibold" for="admin-new-password">
                Nouveau mot de passe
              </label>
              <div class="relative">
                <input
                  id="admin-new-password"
                  v-model="newPassword"
                  :type="showNewPassword ? 'text' : 'password'"
                  required
                  autocomplete="new-password"
                  :disabled="authLoading"
                  placeholder="••••••••••••"
                  class="w-full px-4 py-2.5 pr-11 rounded-xl bg-surface-container-low text-primary font-body-sm text-body-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-secondary disabled:opacity-60"
                />
                <button
                  type="button"
                  class="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant hover:text-primary"
                  @click="showNewPassword = !showNewPassword"
                >
                  <span class="material-symbols-outlined text-[20px]">
                    {{ showNewPassword ? 'visibility_off' : 'visibility' }}
                  </span>
                </button>
              </div>
            </div>

            <div class="space-y-1.5">
              <label class="block font-label-md text-label-md text-primary font-semibold" for="admin-confirm-password">
                Confirmer le mot de passe
              </label>
              <div class="relative">
                <input
                  id="admin-confirm-password"
                  v-model="confirmPassword"
                  :type="showConfirmPassword ? 'text' : 'password'"
                  required
                  autocomplete="new-password"
                  :disabled="authLoading"
                  placeholder="••••••••••••"
                  class="w-full px-4 py-2.5 pr-11 rounded-xl bg-surface-container-low text-primary font-body-sm text-body-sm border border-outline-variant/40 focus:outline-none focus:ring-2 focus:ring-secondary disabled:opacity-60"
                />
                <button
                  type="button"
                  class="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-on-surface-variant hover:text-primary"
                  @click="showConfirmPassword = !showConfirmPassword"
                >
                  <span class="material-symbols-outlined text-[20px]">
                    {{ showConfirmPassword ? 'visibility_off' : 'visibility' }}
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
              <span>{{ authLoading ? 'Mise à jour en cours...' : 'Enregistrer le nouveau mot de passe' }}</span>
            </button>
          </form>

          <div class="pt-3 border-t border-surface-container flex items-center justify-between text-on-surface-variant font-label-sm text-label-sm">
            <span class="flex items-center gap-1">
              <span class="material-symbols-outlined text-[15px] text-secondary">verified_user</span>
              RLS &amp; Rôle Admin requis
            </span>
            <button type="button" class="text-secondary font-semibold hover:underline flex items-center gap-1" @click="goToLogin">
              <span class="material-symbols-outlined text-[15px]">arrow_back</span>
              Retour au site
            </button>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>