<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAdminAuth } from '../../composables/useAdminAuth'
import { useAdminStore } from '../../composables/useAdminStore'

const route = useRoute()
const router = useRouter()
const { user, signOut } = useAdminAuth()
const { stats, loading, error, loadAllAdminData } = useAdminStore()

const mobileSidebarOpen = ref(false)

const navLinks = computed(() => [
  { name: 'admin-dashboard', label: 'Tableau de bord', icon: 'dashboard' },
  { name: 'admin-profile', label: 'Profil & Indicateurs', icon: 'badge' },
  { name: 'admin-experiences', label: 'Expériences', icon: 'work' },
  { name: 'admin-educations', label: 'Formations', icon: 'school' },
  { name: 'admin-certifications', label: 'Certifications', icon: 'workspace_premium' },
  { name: 'admin-skills', label: 'Compétences & Labo', icon: 'science' },
  { name: 'admin-projects', label: 'Projets', icon: 'rocket_launch' },
  {
    name: 'admin-messages',
    label: 'Messages',
    icon: 'mail',
    badge: stats.value.unreadMessages > 0 ? stats.value.unreadMessages : null
  }
])

const pageTitle = computed(() => route.meta?.adminTitle || 'Administration')

onMounted(() => {
  loadAllAdminData()
})

async function handleSignOut() {
  await signOut()
  router.replace({ name: 'admin-login' })
}
</script>

<template>
  <div class="min-h-screen bg-surface flex">
    <!-- Mobile backdrop -->
    <div
      v-if="mobileSidebarOpen"
      class="fixed inset-0 z-40 bg-primary/50 backdrop-blur-sm lg:hidden"
      @click="mobileSidebarOpen = false"
    ></div>

    <!-- Sidebar -->
    <aside
      class="fixed inset-y-0 left-0 z-50 w-68 bg-primary text-on-primary flex flex-col justify-between transition-transform duration-300 lg:static lg:translate-x-0 shrink-0"
      :class="mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'"
    >
      <div class="p-5 space-y-6">
        <div class="flex items-center justify-between gap-3">
          <RouterLink to="/admin" class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-secondary text-on-secondary flex items-center justify-center font-headline-sm font-bold shadow-sm">
              DM
            </div>
            <div>
              <span class="block font-headline-sm text-[16px] text-on-primary leading-tight">Admin Portfolio</span>
              <span class="font-code-metric text-[11px] text-secondary-fixed">SUPABASE CONSOLE</span>
            </div>
          </RouterLink>
          <button
            type="button"
            class="lg:hidden p-1.5 rounded-lg text-surface-container-high hover:bg-primary-container"
            @click="mobileSidebarOpen = false"
          >
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>

        <nav class="space-y-1" aria-label="Navigation administration">
          <RouterLink
            v-for="item in navLinks"
            :key="item.name"
            :to="{ name: item.name }"
            class="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl font-label-md text-label-md transition-colors"
            :class="
              route.name === item.name
                ? 'bg-secondary text-on-secondary font-semibold shadow-sm'
                : 'text-surface-container-high hover:bg-primary-container hover:text-on-primary'
            "
            @click="mobileSidebarOpen = false"
          >
            <span class="flex items-center gap-3">
              <span class="material-symbols-outlined text-[20px]">{{ item.icon }}</span>
              <span>{{ item.label }}</span>
            </span>
            <span
              v-if="item.badge"
              class="px-2 py-0.5 rounded-full text-[11px] font-code-metric font-bold bg-error text-on-error tabular-nums"
            >
              {{ item.badge }}
            </span>
          </RouterLink>
        </nav>
      </div>

      <div class="p-5 border-t border-on-primary/10 space-y-3">
        <div class="px-3 py-2 rounded-xl bg-primary-container/80 space-y-0.5">
          <span class="block font-code-metric text-[11px] text-secondary-fixed uppercase">Session active</span>
          <span class="block font-body-sm text-[13px] text-on-primary truncate">{{ user?.email }}</span>
        </div>

        <RouterLink
          to="/"
          class="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-on-primary/10 hover:bg-on-primary/20 text-on-primary font-label-md text-label-md transition-colors"
        >
          <span class="material-symbols-outlined text-[18px]">open_in_new</span>
          <span>Voir le portfolio public</span>
        </RouterLink>

        <button
          type="button"
          class="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-error/20 hover:bg-error text-on-primary font-label-md text-label-md transition-colors"
          @click="handleSignOut"
        >
          <span class="material-symbols-outlined text-[18px]">logout</span>
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 flex flex-col min-w-0">
      <header class="sticky top-0 z-30 bg-surface-container-lowest/90 backdrop-blur border-b border-outline-variant/30 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div class="flex items-center gap-3 min-w-0">
          <button
            type="button"
            class="lg:hidden p-2 rounded-lg bg-surface-container-low text-primary hover:bg-surface-container"
            @click="mobileSidebarOpen = true"
          >
            <span class="material-symbols-outlined">menu</span>
          </button>
          <h1 class="font-headline-sm text-headline-sm text-primary truncate">{{ pageTitle }}</h1>
        </div>

        <button
          type="button"
          :disabled="loading"
          class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container-low hover:bg-surface-container text-primary font-label-md text-label-md transition-colors disabled:opacity-60"
          @click="loadAllAdminData"
        >
          <span class="material-symbols-outlined text-[18px]" :class="loading ? 'animate-spin' : ''">refresh</span>
          <span class="hidden sm:inline">{{ loading ? 'Actualisation...' : 'Actualiser' }}</span>
        </button>
      </header>

      <div class="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
        <div
          v-if="error"
          role="alert"
          class="p-4 rounded-xl bg-error-container text-on-error-container border border-error/20 flex items-center justify-between gap-4"
        >
          <div class="flex items-center gap-2.5">
            <span class="material-symbols-outlined">error</span>
            <span class="font-body-sm text-body-sm">{{ error }}</span>
          </div>
          <button
            type="button"
            class="px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-sm text-label-sm"
            @click="loadAllAdminData"
          >
            Réessayer
          </button>
        </div>

        <RouterView />
      </div>
    </div>
  </div>
</template>
