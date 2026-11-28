<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const tabs = [
  {
    label: 'Accueil',
    icon: 'biotech',
    to: { name: 'a-propos' },
    active: (r) => r.name === 'a-propos'
  },
  {
    label: 'Parcours',
    icon: 'timeline',
    to: { name: 'parcours-experiences' },
    active: (r) => r.name === 'parcours-experiences'
  },
  {
    label: 'Labo',
    icon: 'science',
    to: { name: 'competences-laboratoire' },
    active: (r) => r.name === 'competences-laboratoire'
  },
  {
    label: 'Innovations',
    icon: 'experiment',
    to: { name: 'innovations-projets' },
    active: (r) => r.name === 'innovations-projets' && r.hash !== '#contact-section'
  },
  {
    label: 'Contact',
    icon: 'chat_bubble',
    to: { name: 'innovations-projets', hash: '#contact-section' },
    active: (r) => r.name === 'innovations-projets' && r.hash === '#contact-section'
  }
]
</script>

<template>
  <nav
    class="xl:hidden fixed bottom-0 w-full z-50 pb-safe bg-surface/90 backdrop-blur-xl shadow-[0_-4px_20px_rgba(15,32,66,0.06)] border-t border-outline-variant/30"
    aria-label="Navigation mobile"
  >
    <div class="flex justify-around items-center h-16 px-1">
      <RouterLink
        v-for="tab in tabs"
        :key="tab.label"
        :to="tab.to"
        class="min-h-[44px] min-w-[44px] flex-1 flex flex-col items-center justify-center gap-1 transition-colors"
        :class="tab.active(route) ? 'text-secondary font-semibold' : 'text-on-surface-variant'"
      >
        <span class="material-symbols-outlined text-[22px]">{{ tab.icon }}</span>
        <span class="font-label-sm tracking-tight text-[11px]">{{ tab.label }}</span>
      </RouterLink>
    </div>
  </nav>
</template>
