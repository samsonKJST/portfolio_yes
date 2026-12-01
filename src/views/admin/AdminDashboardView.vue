<script setup>
import { computed } from 'vue'
import { useAdminStore } from '../../composables/useAdminStore'

const { profile, stats, recentMessages, loading } = useAdminStore()

const kpiCards = computed(() => [
  {
    label: 'Expériences',
    value: stats.value.experiences,
    icon: 'work',
    to: { name: 'admin-experiences' },
    accent: 'text-primary'
  },
  {
    label: 'Formations',
    value: stats.value.educations,
    icon: 'school',
    to: { name: 'admin-educations' },
    accent: 'text-primary'
  },
  {
    label: 'Certifications',
    value: stats.value.certifications,
    icon: 'workspace_premium',
    to: { name: 'admin-certifications' },
    accent: 'text-secondary'
  },
  {
    label: 'Compétences & Labo',
    value: stats.value.skills,
    icon: 'science',
    to: { name: 'admin-skills' },
    accent: 'text-secondary'
  },
  {
    label: 'Projets',
    value: stats.value.projects,
    icon: 'rocket_launch',
    to: { name: 'admin-projects' },
    accent: 'text-primary'
  },
  {
    label: 'Messages reçus',
    value: stats.value.messages,
    icon: 'mail',
    to: { name: 'admin-messages' },
    accent: 'text-primary'
  },
  {
    label: 'Messages non lus',
    value: stats.value.unreadMessages,
    icon: 'mark_email_unread',
    to: { name: 'admin-messages' },
    accent: stats.value.unreadMessages > 0 ? 'text-error' : 'text-secondary'
  }
])

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const statusLabel = {
  new: 'Nouveau',
  read: 'Lu',
  archived: 'Archivé'
}
</script>

<template>
  <div class="space-y-6">
    <!-- Welcome Banner -->
    <section class="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="space-y-1">
        <span class="font-code-metric text-code-metric text-secondary font-semibold uppercase">
          SYNTHÈSE SYSTÈME PORTFOLIO
        </span>
        <h2 class="font-headline-md text-headline-md text-primary">
          Bienvenue, {{ profile?.short_name || 'Administrateur' }}
        </h2>
        <p class="font-body-sm text-body-sm text-on-surface-variant">
          Pilotez vos contenus publics, médias Supabase Storage et sollicitations entrantes depuis cette console.
        </p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <RouterLink
          :to="{ name: 'admin-profile' }"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary hover:bg-primary-container text-on-primary font-label-md text-label-md font-semibold transition-colors"
        >
          <span class="material-symbols-outlined text-[18px]">edit</span>
          <span>Éditer le profil</span>
        </RouterLink>
        <RouterLink
          :to="{ name: 'admin-messages' }"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-container-high hover:bg-surface-container text-primary font-label-md text-label-md font-semibold transition-colors"
        >
          <span class="material-symbols-outlined text-[18px]">inbox</span>
          <span>Boîte de réception</span>
        </RouterLink>
      </div>
    </section>

    <!-- 7 KPI Indicators -->
    <section class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
      <RouterLink
        v-for="card in kpiCards"
        :key="card.label"
        :to="card.to"
        class="bg-surface-container-lowest rounded-xl p-4 shadow-sm hover:shadow-md transition-all border border-outline-variant/30 flex flex-col justify-between gap-3 group"
      >
        <div class="flex items-center justify-between">
          <span class="material-symbols-outlined text-[22px] text-secondary group-hover:scale-110 transition-transform">
            {{ card.icon }}
          </span>
          <span class="material-symbols-outlined text-[16px] text-outline">arrow_outward</span>
        </div>
        <div>
          <div class="font-display-md text-[30px] leading-tight font-bold tabular-nums" :class="card.accent">
            {{ loading ? '…' : card.value }}
          </div>
          <span class="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">
            {{ card.label }}
          </span>
        </div>
      </RouterLink>
    </section>

    <!-- Recent Messages & Quick Diagnostics -->
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <section class="lg:col-span-8 bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/30 space-y-4">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-headline-sm text-headline-sm text-primary">Derniers messages reçus</h3>
            <p class="font-body-sm text-body-sm text-on-surface-variant">
              Sollicitations enregistrées via les formulaires publics.
            </p>
          </div>
          <RouterLink
            :to="{ name: 'admin-messages' }"
            class="font-label-md text-label-md text-secondary font-semibold hover:underline"
          >
            Tout voir →
          </RouterLink>
        </div>

        <div v-if="recentMessages.length" class="divide-y divide-surface-container">
          <div
            v-for="msg in recentMessages"
            :key="msg.id"
            class="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
          >
            <div class="space-y-0.5 min-w-0">
              <div class="flex items-center gap-2 flex-wrap">
                <span
                  v-if="msg.status === 'new'"
                  class="w-2 h-2 rounded-full bg-error shrink-0"
                  title="Non lu"
                ></span>
                <span class="font-label-lg text-label-lg text-primary font-semibold truncate">
                  {{ msg.sender_name }}
                </span>
                <span v-if="msg.company" class="font-body-sm text-body-sm text-on-surface-variant">
                  · {{ msg.company }}
                </span>
                <span
                  class="px-2 py-0.5 rounded font-code-metric text-[11px]"
                  :class="
                    msg.status === 'new'
                      ? 'bg-error-container text-on-error-container font-semibold'
                      : 'bg-surface-container text-on-surface-variant'
                  "
                >
                  {{ statusLabel[msg.status] || msg.status }}
                </span>
              </div>
              <p class="font-body-sm text-body-sm text-primary font-medium truncate">{{ msg.subject }}</p>
              <p class="font-body-sm text-body-sm text-on-surface-variant line-clamp-1">{{ msg.message }}</p>
            </div>
            <span class="font-code-metric text-[11px] text-outline shrink-0 tabular-nums">
              {{ formatDate(msg.created_at) }}
            </span>
          </div>
        </div>

        <div v-else class="py-10 text-center text-on-surface-variant font-body-sm">
          Aucun message reçu pour le moment.
        </div>
      </section>

      <section class="lg:col-span-4 bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/30 space-y-4">
        <h3 class="font-headline-sm text-headline-sm text-primary">État du Profil &amp; Contenus</h3>
        <div class="space-y-3 text-body-sm font-body-sm">
          <div class="p-3 rounded-xl bg-surface-container-low flex items-center justify-between">
            <span class="text-on-surface-variant">Profil principal</span>
            <span
              class="px-2.5 py-0.5 rounded-full font-code-metric text-[11px] font-semibold"
              :class="profile ? 'bg-secondary-container text-on-secondary-container' : 'bg-error-container text-on-error-container'"
            >
              {{ profile ? (profile.is_published ? 'Publié' : 'Brouillon') : 'Non initialisé' }}
            </span>
          </div>
          <div class="p-3 rounded-xl bg-surface-container-low flex items-center justify-between">
            <span class="text-on-surface-variant">Indicateurs d'accueil</span>
            <span class="font-code-metric font-bold text-primary tabular-nums">
              {{ profile?.home_metrics?.length || 0 }}
            </span>
          </div>
          <div class="p-3 rounded-xl bg-surface-container-low flex items-center justify-between">
            <span class="text-on-surface-variant">Piliers d'expertise</span>
            <span class="font-code-metric font-bold text-primary tabular-nums">
              {{ profile?.core_pillars?.length || 0 }}
            </span>
          </div>
          <div class="p-3 rounded-xl bg-surface-container-low flex items-center justify-between">
            <span class="text-on-surface-variant">CV joint</span>
            <span class="font-code-metric font-semibold text-secondary">
              {{ profile?.cv_image_url ? 'Configuré' : 'Manquant' }}
            </span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
