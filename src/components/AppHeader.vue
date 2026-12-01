<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePortfolioData } from '../composables/usePortfolioData'

defineEmits(['open-cv'])

const route = useRoute()
const { profile, loading } = usePortfolioData()

const navItems = [
  { label: 'À propos', to: { name: 'a-propos' }, activeCheck: (r) => r.name === 'a-propos' },
  {
    label: 'Parcours & Expériences',
    to: { name: 'parcours-experiences' },
    activeCheck: (r) => r.name === 'parcours-experiences'
  },
  {
    label: 'Compétences Laboratoire',
    to: { name: 'competences-laboratoire' },
    activeCheck: (r) => r.name === 'competences-laboratoire'
  },
  {
    label: 'Innovations & Projets',
    to: { name: 'innovations-projets' },
    activeCheck: (r) =>
      r.name === 'innovations-projets' && r.hash !== '#certifications' && r.hash !== '#contact-section'
  },
  {
    label: 'Certifications',
    to: { name: 'innovations-projets', hash: '#certifications' },
    activeCheck: (r) => r.name === 'innovations-projets' && r.hash === '#certifications'
  },
  {
    label: 'Contact',
    to: { name: 'innovations-projets', hash: '#contact-section' },
    activeCheck: (r) => r.name === 'innovations-projets' && r.hash === '#contact-section'
  }
]

const mobilePageTitle = computed(() => route.meta?.mobileTitle || 'Accueil')
</script>

<template>
  <header
    class="fixed top-0 w-full z-50 pt-safe bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(15,32,66,0.04)] border-b border-outline-variant/30"
  >
    <div
      class="h-16 xl:h-20 max-w-7xl mx-auto px-margin-mobile md:px-margin flex items-center justify-between gap-space-md"
    >
      <!-- Brand Logo + Identity -->
      <RouterLink to="/" class="flex items-center gap-space-sm md:gap-space-md shrink-0 min-w-0 group">
        <div
          class="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-primary flex items-center justify-center text-on-primary font-headline-sm text-headline-sm shadow-sm group-hover:bg-primary-container transition-colors"
        >
          <span v-if="profile?.initials">{{ profile.initials }}</span>
          <span v-else class="w-4 h-4 rounded bg-on-primary/30 animate-pulse"></span>
        </div>
        <div class="flex flex-col min-w-0">
          <div class="flex items-center gap-1.5">
            <span class="hidden sm:inline font-headline-sm text-headline-sm text-primary tracking-tight truncate">
              <template v-if="profile?.short_name">{{ profile.short_name }}</template>
              <template v-else-if="loading">Chargement...</template>
              <template v-else>Portfolio</template>
            </span>
            <span class="sm:hidden font-headline-sm text-[17px] text-primary tracking-tight truncate">
              {{ mobilePageTitle }}
            </span>
            <span
              v-if="profile"
              class="material-symbols-outlined text-[16px] text-secondary"
              title="Profil Vérifié"
            >
              verified
            </span>
          </div>
          <span class="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-semibold truncate">
            {{ profile?.subtitle || (loading ? 'Synchronisation...' : 'Profil en attente') }}
          </span>
        </div>
      </RouterLink>

      <!-- Desktop Navigation -->
      <nav
        class="hidden xl:flex items-center gap-1 p-1 bg-surface-container-low/70 rounded-full border border-outline-variant/40"
        aria-label="Navigation principale"
      >
        <RouterLink
          v-for="item in navItems"
          :key="item.label"
          :to="item.to"
          class="px-space-md py-1.5 rounded-full font-label-md text-label-md transition-all"
          :class="
            item.activeCheck(route)
              ? 'bg-surface-container-high text-primary font-semibold'
              : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest'
          "
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <!-- Right Action Cluster -->
      <div class="flex items-center gap-space-sm shrink-0">
        <div
          v-if="profile?.linkedin_url || profile?.email || profile?.whatsapp_url"
          class="hidden sm:flex items-center gap-1.5 pr-2 border-r border-outline-variant/50"
        >
          <a
            v-if="profile?.linkedin_url"
            class="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-surface-container-high transition-colors"
            :href="profile.linkedin_url"
            rel="noopener noreferrer"
            target="_blank"
            title="LinkedIn"
          >
            <span class="material-symbols-outlined text-[18px]">share</span>
          </a>
          <a
            v-if="profile?.email"
            class="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-surface-container-high transition-colors"
            :href="`mailto:${profile.email}`"
            title="Email"
          >
            <span class="material-symbols-outlined text-[18px]">mail</span>
          </a>
          <a
            v-if="profile?.whatsapp_url"
            class="w-8 h-8 rounded-lg flex items-center justify-center text-on-surface-variant hover:text-secondary hover:bg-surface-container-high transition-colors"
            :href="profile.whatsapp_url"
            rel="noopener noreferrer"
            target="_blank"
            title="WhatsApp / Téléphone"
          >
            <span class="material-symbols-outlined text-[18px]">call</span>
          </a>
        </div>

        <button
          type="button"
          class="inline-flex items-center gap-2 px-3 md:px-space-md py-2 bg-primary hover:bg-primary-container text-on-primary rounded-xl font-label-lg text-label-lg transition-all shadow-sm active:scale-95 disabled:opacity-50"
          :disabled="!profile?.cv_image_url"
          @click="$emit('open-cv')"
        >
          <span class="material-symbols-outlined text-[18px]">download</span>
          <span class="hidden md:inline">Télécharger CV</span>
        </button>

        <img
          v-if="profile?.portrait_url"
          :alt="profile.full_name"
          class="w-8 h-8 rounded-full object-cover ring-2 ring-secondary/20"
          :src="profile.portrait_url"
        />
        <div
          v-else
          class="w-8 h-8 rounded-full bg-surface-container-high ring-2 ring-secondary/20 flex items-center justify-center text-primary"
        >
          <span class="material-symbols-outlined text-[18px]">person</span>
        </div>
      </div>
    </div>
  </header>
</template>
